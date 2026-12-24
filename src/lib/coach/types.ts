/** What the coach knows about a lesson: its ideas, the beliefs that lead astray, and how to make new problems. See README.md. */
import type { Demo } from "@/lib/lessons/types";
import type { Question } from "@/lib/study/questions";
import type { Random } from "./random";

/** 1 is a first try, 2 is like the lesson, 3 is a stretch: two ideas together, or a new place to use one. */
export type Level = 1 | 2 | 3;

/** The kind of slip behind a mistake. The same kinds turn up all over physics, so they show a learner what to watch for everywhere. */
export type Habit =
  | "everyday" | "part" | "change" | "names" | "scaling" | "units" | "direction" | "viewpoint" | "adding" | "limits" | "cause" | "picture" | "reading" | "sums";

/** One way of thinking that leads to wrong answers. Written to the learner, kindly, as "you". */
export interface Mistake {
  /** Unique in its lesson, such as "motion-needs-force". */
  id: string;
  habit: Habit;
  /** A few plain words: "Motion needs a push". */
  name: string;
  /** What probably went through their head, and why it is a sensible thing to believe. */
  thinking: string;
  /** What shows that it cannot be so: something they have seen themselves, a small experiment, or a case so simple that they can check it. One to three short paragraphs. */
  why: string[];
  /** How to think instead. */
  fix: string;
  /** One thing to do every time from now on, short enough to remember. */
  always: string;
}

/** The answer of a new problem: a number, or a short word for a statement. */
export type Value = number | string;

/** One wrong answer and how it comes about. */
export interface Miss {
  /** The id of a mistake in the same file. */
  mistake: string;
  /** The wrong work or argument, line by line, ending in this very answer. */
  work?: string[];
}

/** A new problem. Every answer carries its value, so that tests can prove the key and nobody meets two right choices. */
export interface Made {
  question: string;
  /** `text` for a choice. `why` says why it is right, without "Right." */
  right: { text?: string; value: Value; why: string };
  /** Two to four for a choice question, the most telling first. For a typed number: two or more likely wrong numbers, in the same unit. */
  wrong: ({ text?: string; value: Value; why: string } & Miss)[];
  /** Set for an answer that is typed. */
  typed?: { unit: string; hint: string };
  /** The full way to the answer, one idea a line, with the reasons. */
  solution: string[];
  /** Does the answer make sense? Its size next to something known, its units, or an extreme case. */
  sense: string;
  /**
   * The answer once more, found another way: moving in small steps, counting, energy instead of forces. Never the same formula again.
   * An idea without numbers gives an argument in words instead, one that does not repeat `why`.
   */
  proof: (() => Value) | string;
}

/** Something to see: first a guess, then the experiment or graph, then what there was to notice. */
export interface See {
  demo: Demo;
  /** What to set or move, and what to guess before doing it. */
  guess: string;
  saw: string;
}

/** One idea a question can be about. Two questions share an idea when someone who understands one can do the other. */
export interface Idea {
  /** Unique in its lesson, such as "total-force". */
  id: string;
  name: string;
  /** How to recognize this kind of question. */
  spot: string;
  /** The idea taught again from the ground up, another way than in the lesson, in two to four short paragraphs. */
  teach: string[];
  /** Where it can be seen. Left out only when no experiment or graph of the site shows it. */
  see?: See;
  /** What to do or ask yourself, step by step, for every question of this kind. Three to five steps. */
  plan: string[];
  /** Saying it in your own words is the best test of whether you understand it. `ask` is a question a friend might ask, `points` what a good answer has in it, `model` a good answer. */
  say: { ask: string; points: string[]; model: string };
  /** The title of the lesson step that teaches it. */
  step: string;
  /** An earlier lesson to go back to when even this is foggy: its address, and what is there. */
  before?: { lesson: string; what: string };
  /** An idea without calculations. Its problems are situations, so there are fewer of them. */
  concept?: true;
  /** Makes a new problem. Null when the numbers came out badly: it is asked again with new ones. */
  make: (r: Random, level: Level) => Made | null;
}

/** What is known about one question of the lesson. */
export type About = {
  idea: string;
  level: Level;
  /** The full way to the answer, one idea a line. The lesson itself gives only a sentence or two. */
  solution: string[];
  sense?: string;
} & (
  /** For each choice in order: how it comes about, or null for the right one. */
  | { options: (Miss | null)[] }
  /** The likely wrong numbers, in the unit beside the box. */
  | { typed: ({ value: number; why: string } & Miss)[] }
);

export interface LessonCoach {
  lesson: string;
  mistakes: Mistake[];
  ideas: Idea[];
  /** Every question of the lesson by its key (keyOf in src/lib/study/keys.ts). `node design-options/coach.mjs questions <lesson>` prints them. */
  questions: Record<string, About>;
}

/** A made question is an ordinary question that also knows its idea and its mistakes. */
export interface MadeQuestion {
  id: string;
  step: Question;
  about: About;
}
