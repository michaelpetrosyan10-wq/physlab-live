"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import type { Step } from "@/lib/lessons/types";
import { MathText, Paragraph } from "./math-text";

type StepOf<K extends Step["kind"]> = Extract<Step, { kind: K }>;

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold min-[740px]:text-[29px]">{children}</h2>
);
export const Text = ({ body }: { body: string[] }) => (
  <div className="mt-2.5 space-y-3 text-lg">{body.map((text) => <Paragraph key={text} text={text} />)}</div>
);

/** `children` is the demo itself on narrow screens, or a way back to it on wide ones. */
export function Try({ step, next, children }: { step: StepOf<"try">; next: ReactNode; children: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Heading>{step.title}</Heading>
      <Text body={step.body} />
      {children}
      {shown && <p className="mt-4 rounded-2xl bg-raised px-4 py-3.5 text-lg"><MathText>{step.saw}</MathText></p>}
      <div className="mt-5 flex flex-wrap gap-2.5">
        {!shown && <Button className="btn-large" onClick={() => setShown(true)}>What should I have seen?</Button>}
        {next}
      </div>
    </>
  );
}
