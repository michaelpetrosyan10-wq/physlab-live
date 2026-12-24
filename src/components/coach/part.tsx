"use client";

import { Button } from "@/components/ui/controls";
import type { Talk } from "@/lib/study/coach-memory";
import type { Known } from "./load";

/** What every part of a review gets, and what it can do. */
export interface Room {
  known: Known;
  talk: Talk;
  /** How much of this part is shown. It is kept, so that nobody has to go through it twice. */
  shown: number;
  show: (count: number) => void;
  keep: (change: Partial<Talk>) => void;
  /** To the next part. */
  onward: () => void;
  /** To the part before, or undefined at the first one. */
  before?: () => void;
}

export const Before = ({ before }: Pick<Room, "before">) => before && <Button variant="quiet" className="btn-large" onClick={before}>Back one step</Button>;
