"use client";

import { useEffect, type CSSProperties } from "react";
import { Art, artUrl } from "@/components/ui/art";
import type { ModuleId } from "@/lib/lab/types";
import { LOOKS } from "@/lib/worlds/looks";
import { GROUND_STRIP, type Palette } from "@/lib/worlds/types";

interface Props {
  module: ModuleId;
  variant: string;
  palette: Palette;
  /** The question lies over the sky, so keep the sky plain there. */
  titled: boolean;
}

/**
 * The still picture behind an experiment, with a strip of ground under it.
 * The picture's bottom edge is the ground line that `makeStage` gives scenes.
 */
export function Scenery({ module, variant, palette, titled }: Props) {
  const { scenes, strip = GROUND_STRIP } = LOOKS[module];

  // Fetch the other places early, so switching to Mars does not flash.
  useEffect(() => {
    const others = Object.keys(scenes);
    if (others.length < 2) return;
    const timer = setTimeout(() => others.forEach((other) => (new Image().src = artUrl(`scene-${module}-${other}`))), 1500);
    return () => clearTimeout(timer);
  }, [module, scenes]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: palette.ground }}>
      <div className="sky-frame absolute inset-x-0 top-0" style={{ bottom: strip, background: palette.sky }}>
        <Art key={variant} name={`scene-${module}-${variant}`} first />
        {titled && <div className="sky-shade" style={{ "--sky": palette.sky } as CSSProperties} />}
      </div>
      {strip > 0 && <div className="absolute inset-x-0 h-1.5" style={{ bottom: strip - 5, background: palette.edge }} />}
    </div>
  );
}
