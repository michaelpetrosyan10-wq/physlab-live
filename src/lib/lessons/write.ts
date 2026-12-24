/** Short helpers, so lesson files read mostly as prose. */
import type { ModuleId, Params } from "@/lib/lab/modules";
import type { PlotId } from "./plots";
import type { Lesson, Step, WidgetId } from "./types";

export const lesson = (
  slug: string, title: string, question: string, description: string, minutes: number, steps: Step[], recap: string[],
): Lesson => ({ slug, title, question, description, minutes, steps, recap });

export const read = (title: string, ...body: string[]): Step => ({ kind: "read", title, body });

/** `lines` are [what we do, why, and maybe a question to ask before it is shown]. */
export const work = (title: string, body: string[], lines: [does: string, why: string, ask?: string][], end?: string): Step => ({
  kind: "work", title, body, lines: lines.map(([does, why, first]) => ({ do: does, why, ...(first && { ask: first }) })), ...(end && { end }),
});

export const ask = (question: string, answer: number, options: [text: string, why: string][]): Step => ({
  kind: "ask", question, answer, options: options.map(([text, why]) => ({ text, why })),
});

export const number = (question: string, answer: number, unit: string, hint: string, why: string): Step => ({
  kind: "number", question, answer, unit, hint, why,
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
