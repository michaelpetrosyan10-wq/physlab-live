"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type RefObject } from "react";
import { IconButton } from "@/components/ui/controls";
import { findWords, wordAt, type Word } from "@/lib/study/words";
import { MathText } from "./math-text";

/** What the panel shows: one word, or all of the lesson. */
export type Shown = Word | "all" | null;

const name = ({ forms, symbol }: Word) => (symbol ? forms[0] : forms[0].charAt(0).toUpperCase() + forms[0].slice(1));

/** The step a word was looked up from, for the way back. Like the browser's own way back, it is only known until the page is loaded anew. */
export interface Origin {
  slug: string;
  title: string;
  /** The key of the step, or undefined after the last one and before the first. */
  key: string | undefined;
}
const origins = new Map<string, Origin>();
/** The address of the step that explains something. */
export const stepAddress = (slug: string, key?: string) => `/lessons/${slug}${key ? `#at-${key}` : ""}`;
export const lookUpFrom = (address: string, from: Origin) => void origins.set(address, from);
/** Only for the very step that was looked up: whoever comes to a lesson in another way has nowhere to go back to. */
export const lookedUpFrom = (address: string) => origins.get(address);
export const forgetOrigin = (address: string) => void origins.delete(address);

/** The place in the text under a finger or mouse. Browsers have two ways to tell. */
function textAt(x: number, y: number): { node: Text; at: number } | null {
  const place = document.caretPositionFromPoint?.(x, y);
  const range = place ? null : document.caretRangeFromPoint?.(x, y);
  const node = place?.offsetNode ?? range?.startContainer;
  return node instanceof Text ? { node, at: place?.offset ?? range!.startOffset } : null;
}

/** Letters that stand for something lean. Words such as "sin" in a formula stand upright, and a low letter is only a name. */
const isSymbol = ({ parentElement: at }: Text) => at?.tagName === "I" && at.closest(".font-math") !== null && !at.closest("sub");

/** The known word that was touched, if any. Buttons, links and boxes keep their own meaning. */
export function touchedWord(e: MouseEvent, words: readonly Word[]): Word | undefined {
  if (!(e.target instanceof Element) || e.target.closest("button, a, input, label, [data-words], [data-aside]") || getSelection()?.isCollapsed === false) return;
  const found = textAt(e.clientX, e.clientY);
  if (!found || !e.target.contains(found.node)) return;
  return wordAt(found.node.data, found.at, isSymbol(found.node), words);
}

const MARK = "known-word";

/**
 * Puts dots under each known word where it first appears. The text itself is
 * not changed, so browsers that cannot do this simply show no dots.
 */
export function useDottedWords(area: RefObject<HTMLElement | null>, words: readonly Word[], changed: unknown) {
  useEffect(() => {
    if (!area.current || !("highlights" in CSS)) return;
    const seen = new Set<Word>();
    const marks = new Highlight();
    for (const paragraph of area.current.querySelectorAll<HTMLElement>("section:not([hidden]) p")) {
      if (paragraph.closest("[data-words], [data-aside], [aria-live], [role=group]")) continue;
      const texts = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const node = texts.currentNode as Text;
        if (node.parentElement?.closest("a, button, .font-math")) continue;
        for (const { from, to, word } of findWords(node.data, words)) {
          if (seen.has(word)) continue;
          seen.add(word);
          const range = new Range();
          range.setStart(node, from);
          range.setEnd(node, to);
          marks.add(range);
        }
      }
    }
    CSS.highlights.set(MARK, marks);
    return () => void CSS.highlights.delete(MARK);
  }, [area, words, changed]);
}

/** The course's dictionary for the open lesson: one word that was touched, or the whole list. */
export function WordsPanel({ words, shown, here, onClose, onLeave }: {
  words: Word[];
  shown: Exclude<Shown, null>;
  /** The open lesson. A letter that it explains itself needs no way there. */
  here: string;
  onClose: () => void;
  /** Called before the step at this address opens. */
  onLeave: (address: string) => void;
}) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    box.current?.scrollTo(0, 0);
  }, [shown]);
  const all = shown === "all";
  const list = all ? [...words].sort((a, b) => Number(a.symbol) - Number(b.symbol) || name(a).localeCompare(name(b))) : [shown];
  return (
    <aside
      ref={box} tabIndex={-1} aria-label="Words and symbols" data-words
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="sticky bottom-3 z-20 mt-6 max-h-[min(60svh,480px)] overflow-y-auto rounded-[18px] border-2 border-line-strong bg-surface px-4 pb-4 pt-2 outline-none min-[740px]:px-5"
    >
      <div className="sticky -top-2 -mx-1 flex items-center justify-between gap-3 bg-surface px-1 py-1">
        <h2 className="text-[21px] font-bold">{all ? "Words and symbols" : <Name word={shown} />}</h2>
        <IconButton label="Close" onClick={onClose}><X className="size-5" aria-hidden /></IconButton>
      </div>
      {all && <p className="text-base text-muted">Earlier lessons explained these. In the text, tap a word or a symbol to see it here.{words.some(({ symbol }) => symbol) && " A letter can stand for several things. If this lesson gives it a new meaning, that one counts."}</p>}
      <dl className={all ? "mt-1 divide-y divide-line" : ""}>
        {list.map((word) => (
          <div key={`${word.symbol}${word.forms[0]}`} className={all ? "py-2.5" : ""}>
            <dt className={all ? "text-lg font-bold" : "sr-only"}><Name word={word} /></dt>
            {word.meanings.map(({ means, slug, title, at }) => (
              <dd key={slug + means} className="pb-1 text-[17px]">
                <MathText>{means}</MathText>{" "}
                {slug === here ? <span className="text-muted">(this lesson)</span> : (
                  <span className="text-muted">
                    Explained in <Link href={stepAddress(slug, at)} prefetch={false} onClick={() => onLeave(stepAddress(slug, at))} className="font-bold text-accent underline underline-offset-2">{title}</Link>
                  </span>
                )}
              </dd>
            ))}
            {!all && word.symbol && <dd className="pt-1 text-base text-muted">A letter can stand for several things. If this lesson gives it a new meaning, that one counts.</dd>}
          </div>
        ))}
      </dl>
    </aside>
  );
}

const Name = ({ word }: { word: Word }) => (word.symbol ? <span className="font-math text-[1.15em] italic">{name(word)}</span> : name(word));

/** The look of the dots. It cannot be a class, because no element carries it. */
export const WordStyle = () => (
  <style href={MARK} precedence="medium">{`::highlight(${MARK}){text-decoration:underline dotted 2px;text-underline-offset:.22em}`}</style>
);
