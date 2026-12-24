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
    <ol className="mb-3 flex gap-5 text-[15px]" aria-label="Progress">
      {STEPS.map((step, i) => (
        <li
          key={step}
          aria-current={i === current ? "step" : undefined}
          className={`flex items-center gap-2 ${i === current ? "font-bold" : "text-muted"}`}
        >
          <span
            aria-hidden
            className={`grid size-6 place-items-center rounded-full text-[13px] font-bold ${i <= current ? "bg-ink text-inverse" : "border-[1.5px] border-line-strong"}`}
          >
            {i < current ? <Check className="size-4" strokeWidth={3} /> : i + 1}
          </span>
          {step}
          {i < current && <span className="sr-only">done</span>}
        </li>
      ))}
    </ol>
  );
}

const Figure = ({ label, value, big = false }: { label: string; value: string; big?: boolean }) => (
  <div>
    <dt className="text-[15px] text-muted">{label}</dt>
    <dd className={`font-display font-bold leading-tight tabular-nums ${big ? "text-[34px]" : "text-xl md:text-2xl"}`}>{value}</dd>
  </div>
);

interface Props {
  module: ModuleId;
  prediction: Prediction | null;
  finished: boolean;
  /** The simulated answer, or null when the quantity does not exist. */
  actual: number | null;
  onLock: (prediction: Prediction) => void;
  onAgain?: () => void;
}

/** The student's guess, on the world's own ground: first a short form, then the guess, then how close it came. */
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
        <div className="grid items-start gap-x-8 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]">
          <div>
            <label htmlFor={`${id}-value`} className="block text-balance font-display text-xl font-bold leading-tight">{ask.question}</label>
            <div className="mt-2 flex items-center gap-2.5">
              <input
                id={`${id}-value`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                aria-invalid={valueError !== null}
                aria-describedby={valueError ? `${id}-value-error` : undefined}
                className="field h-13 w-32 text-xl font-bold tabular-nums"
              />
              <span>{ask.unit}</span>
            </div>
            {valueError && <p id={`${id}-value-error`} className="mt-1 text-base font-semibold text-danger">{valueError}</p>}
          </div>
          <div>
            <label htmlFor={`${id}-why`} className="block font-bold leading-tight">Why do you think so?</label>
            <textarea
              id={`${id}-why`}
              rows={2}
              maxLength={HYPOTHESIS_MAX}
              placeholder="One sentence is enough"
              value={hypothesis}
              onChange={(e) => setHypothesis(e.target.value)}
              aria-invalid={textError !== null}
              aria-describedby={textError ? `${id}-why-error` : undefined}
              className="field mt-2 block w-full resize-none py-2 leading-snug"
            />
            {textError && <p id={`${id}-why-error`} className="mt-1 text-base font-semibold text-danger">{textError}</p>}
          </div>
          <Button type="submit" variant="primary" className="btn-large md:mt-[30px]">Lock in prediction</Button>
        </div>
      </form>
    );
  }

  const error = actual === null ? null : percentError(prediction.value, actual);
  const show = (n: number) => withUnit(fixed(n), ask.unit);

  return (
    <div>
      <Steps current={finished ? 2 : 1} />
      <div className="flex flex-wrap items-start gap-x-10 gap-y-3">
        {finished ? (
          <div aria-live="polite">
            <dl className="flex flex-wrap items-end gap-x-5 gap-y-2 md:gap-x-9">
              <Figure big label="Percent error" value={error === null ? "Not defined" : percent(error)} />
              <Figure label="You predicted" value={show(prediction.value)} />
              <Figure label="Simulated" value={actual === null ? "None" : show(actual)} />
            </dl>
            {actual === null && <p className="mt-1 text-base">{MODULES[module].prediction.undefinedReason}</p>}
            {actual !== null && error === null && (
              <p className="mt-1 text-base">The true value is 0, so a percentage cannot be worked out.</p>
            )}
          </div>
        ) : (
          <div>
            <dl><Figure big label={`${ask.label} locked in at`} value={show(prediction.value)} /></dl>
            <p className="text-base">Press Run to test it.</p>
          </div>
        )}
        <figure className="min-w-0 max-w-lg flex-1 basis-56">
          <figcaption className="text-[15px] text-muted">Your reason</figcaption>
          <blockquote className="mt-0.5 break-words leading-snug">{prediction.hypothesis}</blockquote>
        </figure>
        {finished && onAgain && <Button className="md:ml-auto" onClick={onAgain}>Make another prediction</Button>}
      </div>
    </div>
  );
}
