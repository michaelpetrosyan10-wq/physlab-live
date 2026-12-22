import type { HTMLAttributes } from "react";

/** React renders MathML but does not ship types for its elements. */
interface MathMLAttributes extends HTMLAttributes<Element> {
  display?: "block" | "inline";
  mathvariant?: "normal";
}

type MathMLTag =
  | "math" | "mi" | "mn" | "mo" | "mtext" | "mrow" | "mfrac" | "msub" | "msup";

declare module "react" {
  // JSX typing can only be extended through this namespace.
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends Record<MathMLTag, MathMLAttributes> {}
  }
}
