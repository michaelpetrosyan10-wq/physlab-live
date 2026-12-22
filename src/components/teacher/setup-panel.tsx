"use client";

import { ModuleTabs } from "@/components/lab/module-tabs";
import { ParamControls } from "@/components/lab/param-controls";
import { Switch } from "@/components/ui/controls";
import { changeParam, cleanParams, defaultParams } from "@/lib/lab/modules";
import type { RoomConfig } from "@/lib/rooms";

interface Props {
  config: RoomConfig;
  onChange: (config: RoomConfig) => void;
}

/** Edits a draft. Nothing reaches students until the teacher sends it. */
export function SetupPanel({ config, onChange }: Props) {
  const { module, params } = config;
  return (
    <div className="space-y-5">
      <ModuleTabs value={module} onChange={(id) => onChange({ ...config, module: id, params: defaultParams(id) })} />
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
      <ParamControls
        module={module}
        params={params}
        locked={false}
        onParam={(key, value) => onChange({ ...config, params: changeParam(module, params, key, value) })}
        onPreset={(preset) => onChange({ ...config, params: cleanParams(module, { ...params, ...preset }) })}
      />
    </div>
  );
}
