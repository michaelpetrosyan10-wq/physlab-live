import type { ButtonHTMLAttributes } from "react";

/**
 * primary: the one main action, in orange. secondary: outlined. quiet: no box.
 * dark and white: solid buttons for colored bands and art.
 */
type Variant = "primary" | "secondary" | "quiet" | "dark" | "white";

export const buttonClass = (variant: Variant = "secondary", extra = "") => `btn btn-${variant} ${extra}`;

export function Button({
  variant = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}

export function IconButton({
  label,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={buttonClass("quiet", `size-11 shrink-0 !px-0 disabled:opacity-40 ${className}`)}
      {...props}
    />
  );
}

export function Switch({
  label, hint, checked, onChange, disabled,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className={`flex min-h-11 items-center justify-between gap-4 ${disabled ? "opacity-60" : "cursor-pointer"}`}>
      <span>
        <span className="block text-base font-semibold">{label}</span>
        {hint && <span className="block text-[15px] leading-snug text-muted">{hint}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className="relative h-7 w-12 shrink-0 rounded-full bg-line-strong transition-colors after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-inverse after:transition-transform peer-checked:bg-accent peer-checked:after:translate-x-5 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[var(--focus)]"
      />
    </label>
  );
}

/** A math symbol in textbook style. "v_0" sets 0 as a subscript. */
export function MathSymbol({ text }: { text: string }) {
  const [base, sub] = text.split("_");
  return (
    <span className="font-math text-[1.1em] italic">
      {base}
      {sub && <sub className="text-[0.7em] not-italic">{sub}</sub>}
    </span>
  );
}
