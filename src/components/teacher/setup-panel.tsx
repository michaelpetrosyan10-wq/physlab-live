"use client";

import { ParamFields } from "@/components/lab/param-controls";
import { Button, Switch } from "@/components/ui/controls";
import { changeParam, cleanParams, defaultParams, MODULES, type ModuleId } from "@/lib/lab/modules";
import type { RoomConfig } from "@/lib/rooms";
import { SIMULATIONS } from "@/lib/simulations";

interface Props {
  config: RoomConfig;
  onChange: (config: RoomConfig) => void;
}

const TOPICS = [...new Set(SIMULATIONS.map(({ module }) => MODULES[module].topic))];

/** Edits a draft. Nothing reaches students until the teacher sends it. */
export function SetupPanel({ config, onChange }: Props) {
  const { module, params } = config;
  const def = MODULES[module];
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="experiment" className="text-sm font-medium">Experiment</label>
        <select
          id="experiment"
          value={module}
          onChange={(e) => {
            const id = e.target.value as ModuleId;
            onChange({ ...config, module: id, params: defaultParams(id) });
          }}
          className="mt-1 h-11 w-full rounded-md border border-line-strong bg-surface px-3"
        >
          {TOPICS.map((topic) => (
            <optgroup key={topic} label={topic}>
              {SIMULATIONS.filter((page) => MODULES[page.module].topic === topic).map((page) => (
                <option key={page.module} value={page.module}>{MODULES[page.module].title}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <p className="mt-2 text-sm text-muted">Students are asked: {def.prediction.question}</p>
      </div>
      <div className="space-y-2">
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
      <div>
        <p className="text-sm font-medium">Ready-made setups</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {def.presets.map((preset) => (
            <Button
              key={preset.label}
              title={preset.notice}
              onClick={() => onChange({ ...config, params: cleanParams(module, { ...defaultParams(module), ...preset.params }) })}
            >
              {preset.label}
            </Button>
          ))}
        </div>
      </div>
      <ParamFields
        module={module}
        params={params}
        disabled={false}
        show="all"
        className="space-y-3"
        onParam={(key, value) => onChange({ ...config, params: changeParam(module, params, key, value) })}
      />
    </div>
  );
}
