"use client";

import { Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/controls";
import { fixed, percent, withUnit } from "@/lib/lab/format";
import { MODULES, type ModuleId } from "@/lib/lab/modules";
import { percentError } from "@/lib/physics";
import { HYPOTHESIS_MAX } from "@/lib/rooms";

export interface Prediction {
  value: number;
  hypothesis: string;
}

/** Accepts "42", "42.5", "42,5" and ".5". Rejects anything with other text. */
export function parsePrediction(text: string): number | null {
  const normal = text.trim().replace(",", ".");
  if (!/^\d*\.?\d+$|^\d+\.$/.test(normal)) return null;
  const value = Number(normal);
  return value <= 1e6 ? value : null;
}

const STEPS = ["Predict", "Run", "Analyze"];

function Steps({ current }: { current: number }) {
  return (
    <ol className="mb-4 flex items-center gap-2 text-[13px]" aria-label="Progress">
      {STEPS.map((step, i) => (
        <li
          key={step}
          aria-current={i === current ? "step" : undefined}
          className={`flex flex-1 items-center gap-1.5 border-t-2 pt-1.5 ${i <= current ? "border-accent font-medium" : "border-line text-muted"}`}
        >
          {step}
          {i < current && <Check className="size-3.5 text-accent" aria-label="done" />}
        </li>
      ))}
    </ol>
  );
}

interface Props {
  module: ModuleId;
  prediction: Prediction | null;
  finished: boolean;
  /** The simulated answer, or null when the quantity does not exist. */
  actual: number | null;
  onLock: (prediction: Prediction) => void;
  onAgain?: () => void;
}

export function PredictPanel({ module, prediction, finished, actual, onLock, onAgain }: Props) {
  const { prediction: ask } = MODULES[module];
  const [value, setValue] = useState("");
  const [hypothesis, setHypothesis] = useState("");
  const [tried, setTried] = useState(false);
  const id = useId();

  const parsed = parsePrediction(value);
  const valueError = tried && parsed === null ? "Enter a number, such as 12.5." : null;
  const textError = tried && hypothesis.trim().length < 3 ? "Write one sentence explaining your reasoning." : null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (parsed === null || hypothesis.trim().length < 3) setTried(true);
    else onLock({ value: parsed, hypothesis: hypothesis.trim() });
  };

  if (!prediction) {
    return (
      <form onSubmit={submit} noValidate>
        <Steps current={0} />
        <label htmlFor={`${id}-value`} className="block font-medium">{ask.question}</label>
        <div className="mt-2 flex items-center gap-2">
          <input
            id={`${id}-value`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={valueError !== null}
            aria-describedby={valueError ? `${id}-value-error` : undefined}
            className="h-11 w-32 rounded-md border border-line-strong bg-surface px-3 text-lg tabular-nums aria-invalid:border-danger"
          />
          <span className="text-muted">{ask.unit}</span>
        </div>
        {valueError && <p id={`${id}-value-error`} className="mt-1 text-sm text-danger">{valueError}</p>}
        <label htmlFor={`${id}-why`} className="mt-4 block text-sm font-medium">Why do you think so?</label>
        <textarea
          id={`${id}-why`}
          rows={2}
          maxLength={HYPOTHESIS_MAX}
          placeholder="One sentence is enough"
          value={hypothesis}
          onChange={(e) => setHypothesis(e.target.value)}
          aria-invalid={textError !== null}
          aria-describedby={textError ? `${id}-why-error` : undefined}
          className="mt-1 w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 placeholder:text-muted aria-invalid:border-danger"
        />
        {textError && <p id={`${id}-why-error`} className="text-sm text-danger">{textError}</p>}
        <Button type="submit" variant="primary" className="mt-3 w-full">Lock in prediction</Button>
      </form>
    );
  }

  const error = actual === null ? null : percentError(prediction.value, actual);
  const show = (n: number) => withUnit(fixed(n), ask.unit);

  return (
    <div>
      <Steps current={finished ? 2 : 1} />
      {finished ? (
        <div aria-live="polite">
          <p className="text-sm text-muted">Percent error</p>
          <p className="text-3xl font-semibold tabular-nums">{error === null ? "Not defined" : percent(error)}</p>
          {actual === null && <p className="mt-1 text-sm">{MODULES[module].prediction.undefinedReason}</p>}
          {actual !== null && error === null && (
            <p className="mt-1 text-sm">The true value is 0, so a percentage cannot be worked out.</p>
          )}
          <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
            <div>
              <dt className="text-muted">You predicted</dt>
              <dd className="text-lg font-medium tabular-nums">{show(prediction.value)}</dd>
            </div>
            <div>
              <dt className="text-muted">Simulated</dt>
              <dd className="text-lg font-medium tabular-nums">{actual === null ? "None" : show(actual)}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">{ask.label} locked in at</p>
          <p className="text-2xl font-semibold tabular-nums">{show(prediction.value)}</p>
          <p className="mt-1 text-sm">Press Run to test it.</p>
        </>
      )}
      <blockquote className="mt-3 break-words border-l-2 border-line-strong pl-3 text-sm text-muted">
        {prediction.hypothesis}
      </blockquote>
      {finished && onAgain && (
        <Button className="mt-4 w-full" onClick={onAgain}>Make another prediction</Button>
      )}
    </div>
  );
}
