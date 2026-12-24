/** Short helpers, so lesson files read mostly as prose. */
import type { ModuleId, Params } from "@/lib/lab/modules";
import type { PlotId } from "./plots";
import type { Point, Sketch } from "./sketch";
import type { Lesson, Step, WidgetId } from "./types";

export const lesson = (
  slug: string, title: string, question: string, description: string, minutes: number, steps: Step[], recap: string[],
): Lesson => ({ slug, title, question, description, minutes, steps, recap });

/** Paragraphs, with a sketch between any two of them. It stands there on a phone, and on the stage beside the text on wide screens. */
type Body = (string | Sketch)[];
const split = (body: Body): { body: string[]; sketch?: Sketch } => {
  const at = body.findIndex((part) => typeof part !== "string");
  const texts = body.filter((part) => typeof part === "string");
  if (at < 0) return { body: texts };
  if (texts.length < body.length - 1) throw new Error("a step has room for one sketch: split the step, or put both into a pair");
  return { body: texts, sketch: { after: at, ...(body[at] as Sketch) } };
};

export const read = (title: string, ...body: Body): Step => ({ kind: "read", title, ...split(body) });

/**
 * The teacher's finger: put behind the texts of a line, it lights up these parts
 * of the sketch. With a plus in front, as in point("push", "+sum"), a part is
 * drawn only now and was not there before. SKETCHES.md tells the names.
 */
export const point = (...names: string[]): Point => ({ point: names });

type Line = [does: string, why: string, ask?: string | Point, point?: Point];
/** `lines` are [what we do, why, and maybe a question to ask before it is shown], and maybe `point(...)` last. */
export const work = (title: string, body: Body, lines: Line[], end?: string): Step => ({
  kind: "work", title, ...split(body), lines: lines.map(([does, why, ...rest]) => {
    const [first] = rest.filter((part) => typeof part === "string");
    const [finger] = rest.filter((part) => typeof part === "object");
    return { do: does, why, ...(first && { ask: first }), ...finger };
  }), ...(end && { end }),
});

export const ask = (question: string, answer: number, options: [text: string, why: string][]): Step => ({
  kind: "ask", question, answer, options: options.map(([text, why]) => ({ text, why })),
});

/** `within` is how far off a reply may be, as a share of the answer: 3 percent if nothing is said. */
export const number = (question: string, answer: number, unit: string, hint: string, why: string, within?: number): Step => ({
  kind: "number", question, answer, unit, hint, why, ...(within !== undefined && { within }),
});

export const graph = (title: string, body: string, plot: PlotId, saw: string): Step => ({
  kind: "try", title, body: [body], demo: { plot }, saw,
});

export const play = (title: string, body: string, widget: WidgetId, saw: string): Step => ({
  kind: "try", title, body: [body], demo: { widget }, saw,
});

export const lab = (title: string, body: string, module: ModuleId, params: Params, sliders: string[], saw: string): Step => ({
  kind: "try", title, body: [body], demo: { module, params, sliders }, saw,
});
