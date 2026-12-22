import type { ReactNode } from "react";

/**
 * A few helpers for writing MathML in JSX. Every current browser renders MathML
 * natively, so equations need no library and screen readers can read them.
 */
export const V = ({ children }: { children: ReactNode }) => <mi>{children}</mi>;
export const N = ({ children }: { children: ReactNode }) => <mn>{children}</mn>;
export const O = ({ children }: { children: ReactNode }) => <mo>{children}</mo>;
export const T = ({ children }: { children: ReactNode }) => <mtext>{children}</mtext>;
export const Sub = ({ of, sub }: { of: string; sub: string }) => (
  <msub><mi>{of}</mi><mi mathvariant="normal">{sub}</mi></msub>
);
export const Frac = ({ top, bottom }: { top: ReactNode; bottom: ReactNode }) => (
  <mfrac><mrow>{top}</mrow><mrow>{bottom}</mrow></mfrac>
);
export const Pow = ({ of, to }: { of: ReactNode; to: string }) => (
  <msup><mrow>{of}</mrow><mn>{to}</mn></msup>
);
/** d(top)/dt */
export const Rate = ({ of }: { of: ReactNode }) => (
  <Frac top={<><mi>d</mi>{of}</>} bottom={<><mi>d</mi><mi>t</mi></>} />
);

export const Equation = ({ children }: { children: ReactNode }) => (
  <math display="block" className="my-2 !text-left">{children}</math>
);
