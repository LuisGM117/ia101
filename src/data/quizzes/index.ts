import type { Language } from "../roadmap";

export interface Question {
  ask: string;
  /** The first one is the right answer. Use optionOrder() to show them shuffled. */
  options: [string, string, string];
  /** Shown after answering, whether the answer was right or not. */
  why: string;
}

/** Three questions per lesson, each one in every language. */
export type Quiz = Record<Language, Question>[];

/** One file per phase, downloaded only when a lesson of that phase shows its quiz. */
const phaseFiles: Record<string, () => Promise<{ quizzes: Record<string, Quiz> }>> = {
  "0": () => import("./phase0"),
  "1": () => import("./phase1"),
  "2": () => import("./phase2"),
  "3": () => import("./phase3"),
  "4": () => import("./phase4"),
  "5": () => import("./phase5"),
};

/** The quiz of a lesson, or null if it has none. */
export async function loadQuiz(lessonId: string): Promise<Quiz | null> {
  const load = phaseFiles[lessonId.split("-")[0]];
  return load ? ((await load()).quizzes[lessonId] ?? null) : null;
}

const ORDERS = [
  [0, 1, 2],
  [1, 0, 2],
  [2, 1, 0],
  [0, 2, 1],
  [2, 0, 1],
  [1, 2, 0],
] as const;

/**
 * Order in which to show the options of a question. It is always the same for the same question and
 * attempt, so re-rendering or switching language doesn't move them; a new attempt changes it.
 */
export function optionOrder(lessonId: string, question: number, attempt = 0): readonly number[] {
  let hash = 0;
  for (const char of `${lessonId}/${question}`) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return ORDERS[(hash + attempt) % ORDERS.length];
}
