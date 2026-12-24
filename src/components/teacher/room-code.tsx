"use client";

import { Copy } from "lucide-react";
import { useState } from "react";
import { spaced } from "@/components/room/code";
import { Button } from "@/components/ui/controls";

/** The code on the board, as large as the screen allows, so the back row can read it. */
export function RoomCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const url = `${window.location.origin}/lab/${code}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <div className="px-4 pb-5 pt-2.5 [container-type:inline-size] sm:px-7">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-sans text-base leading-tight sm:text-2xl">
          Join at <span className="font-bold">{window.location.host}</span> with code
        </h1>
        <Button variant="quiet" className="-mr-3 text-ink" onClick={copy}>
          <Copy className="size-5" aria-hidden /> <span className="max-sm:sr-only">{copied ? "Copied" : "Copy link"}</span>
        </Button>
      </div>
      <p
        className="pl-[0.04em] text-center font-display text-[min(23.4cqi,29svh)] font-extrabold leading-[0.95] tracking-[0.04em]"
        aria-label={code.split("").join(" ")}
      >
        {spaced(code)}
      </p>
    </div>
  );
}
