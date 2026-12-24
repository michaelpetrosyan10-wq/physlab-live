"use client";

import { Send } from "lucide-react";
import { useRef, useState, type RefObject } from "react";
import { ParamFields } from "@/components/lab/param-controls";
import { Button, buttonClass, Switch } from "@/components/ui/controls";
import { changeParam, cleanParams, defaultParams, MODULES, type ModuleId, type Params, type Preset } from "@/lib/lab/modules";
import type { RoomConfig } from "@/lib/rooms";
import { LOOKS, paletteOf } from "@/lib/worlds/looks";
import { ExperimentPicker } from "./experiment-picker";
import { WorldPicture } from "./world-picture";

interface Props {
  config: RoomConfig;
  onChange: (config: RoomConfig) => void;
  /** Left out until there is a class to send to. */
  sending?: {
    /** The draft differs from what students have. */
    pending: boolean;
    disabled: boolean;
    error: string | null;
    onSend: () => void;
  };
}

const presetParams = (module: ModuleId, preset: Preset): Params => cleanParams(module, { ...defaultParams(module), ...preset.params });

/** Edits a draft. Nothing reaches students until the teacher sends it. */
export function SetupPanel({ config, onChange, sending }: Props) {
  const [picking, setPicking] = useState(false);
  const change = useRef<HTMLButtonElement>(null);
  const { module } = config;

  const closePicker = () => {
    setPicking(false);
    // The button comes back with the setup, so wait for it.
    requestAnimationFrame(() => change.current?.focus());
  };

  return (
    <section
      id="setup"
      aria-labelledby="setup-heading"
      className="on-scene flex flex-col lg:sticky lg:top-0 lg:h-dvh"
      style={{ background: picking ? "#0c2a30" : paletteOf(module).ground }}
    >
      {picking ? (
        <ExperimentPicker
          current={module}
          onPick={(id) => {
            if (id !== module) onChange({ ...config, module: id, params: defaultParams(id) });
            closePicker();
          }}
          onClose={closePicker}
        />
      ) : (
        <Setup config={config} onChange={onChange} onPickExperiment={() => setPicking(true)} changeRef={change} />
      )}
      {sending && (
        <div className="sticky bottom-0 z-10 border-t border-line px-5 pb-4 pt-3.5" style={{ background: "inherit" }}>
          {sending.error && <p role="alert" className="mb-2.5 rounded-xl bg-plate px-4 max-lg:hidden py-2.5 leading-snug">{sending.error}</p>}
          <Button
            variant={sending.pending ? "primary" : "secondary"}
            className="btn-large w-full"
            onClick={sending.onSend}
            disabled={sending.disabled}
          >
            <Send className="size-5" aria-hidden /> {sending.pending ? "Send to class" : "Send again to restart"}
          </Button>
          <p className="mt-2 min-h-[42px] text-[15px] leading-snug">
            {sending.pending
              ? "Students still have the previous setup."
              : "Students have this setup. Sending again clears their predictions."}
          </p>
        </div>
      )}
    </section>
  );
}

interface SetupProps {
  config: RoomConfig;
  onChange: (config: RoomConfig) => void;
  onPickExperiment: () => void;
  changeRef: RefObject<HTMLButtonElement | null>;
}

function Setup({ config, onChange, onPickExperiment, changeRef }: SetupProps) {
  const { module, params } = config;
  const def = MODULES[module];
  const { thumbs = {} } = LOOKS[module];
  return (
    <div className="min-h-0 flex-1 lg:overflow-y-auto">
      <WorldPicture module={module} first className="h-[clamp(150px,27svh,250px)] sm:max-lg:h-[300px]" />
      <div className="relative px-5 pb-6 pt-1.5">
        <h2 id="setup-heading" className="font-sans text-base font-semibold">Student setup</h2>
        <div className="mt-0.5 flex items-start justify-between gap-3">
          <p className="text-balance font-display text-[26px] font-extrabold leading-[1.1]">{def.title}</p>
          <button ref={changeRef} type="button" aria-label="Change the experiment" className={buttonClass("secondary", "shrink-0")} onClick={onPickExperiment}>
            Change
          </button>
        </div>
        <p className="mt-2 leading-snug">Students are asked: {def.prediction.question}</p>

        <div className="mt-4 space-y-2.5 border-t border-line pt-3">
          <Switch
            label="Predict first"
            hint="Students commit to a number before they can run"
            checked={config.predictMode}
            onChange={(predictMode) => onChange({ ...config, predictMode })}
          />
          <Switch
            label="Lock sliders"
            hint="Everyone runs the same experiment"
            checked={config.locked}
            onChange={(locked) => onChange({ ...config, locked })}
          />
        </div>

        <h3 className="mt-5 text-lg font-bold">Ready-made setups</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {def.presets.map((preset) => {
            const own = presetParams(module, preset);
            const picked = def.params.every(({ key }) => own[key] === params[key]);
            return (
              <button
                key={preset.label}
                type="button"
                title={preset.notice}
                aria-pressed={picked}
                onClick={() => onChange({ ...config, params: own })}
                className={`flex min-h-11 items-center gap-2 rounded-full border-2 font-display font-bold hover:border-line-strong ${
                  thumbs[preset.label] ? "py-0.5 pl-1 pr-3.5" : "px-4"
                } ${picked ? "border-ink bg-ink text-inverse" : "border-transparent bg-raised"}`}
              >
                {thumbs[preset.label] && (
                  <svg viewBox="0 0 56 56" className="size-8 shrink-0" aria-hidden dangerouslySetInnerHTML={{ __html: thumbs[preset.label] }} />
                )}
                {preset.label}
              </button>
            );
          })}
        </div>

        <ParamFields
          module={module}
          params={params}
          disabled={false}
          show="all"
          className="mt-4 grid gap-x-8 gap-y-1.5 sm:max-lg:grid-cols-2"
          onParam={(key, value) => onChange({ ...config, params: changeParam(module, params, key, value) })}
        />
      </div>
    </div>
  );
}
