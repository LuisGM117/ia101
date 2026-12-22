import { createContext, useContext, type ReactNode } from "react";
import type { Tone } from "./theme";

export interface SlideIds {
  glow: string;
  glowLg: string;
  grad: string;
  halo: string;
  grid: string;
}

export interface DeckContextValue {
  en: boolean;
  /** Accent color helper: tone(lightness, alpha, hueShift). */
  tone: Tone;
  /** True when the user prefers reduced motion: loops and particles are skipped. */
  reduced: boolean;
  /** SVG ids of the current slide's shared <defs> (unique per slide). */
  ids: SlideIds;
}

/** What the page that shows a lesson can plug into its deck. Everything is optional: a deck also works on its own. */
export interface LessonHost {
  /** Slide to open first (0-based). Out-of-range values open the first one. */
  initialStep?: number;
  onStepChange?: (step: number, isLast: boolean) => void;
  /** Turns the "next" button of the last slide into the way out of the lesson. `hint` says what comes next. */
  finish?: { label: string; hint?: ReactNode; onFinish: () => void };
}

export const LessonHostContext = createContext<LessonHost>({});

export const DeckContext = createContext<DeckContextValue | null>(null);

/** Access the lesson deck (language, accent, ids) from inside a slide. */
export function useDeck(): DeckContextValue {
  const value = useContext(DeckContext);
  if (!value) throw new Error("useDeck must be used inside <LessonDeck>");
  return value;
}
