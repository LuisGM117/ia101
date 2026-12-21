import { createContext, useContext } from "react";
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

export const DeckContext = createContext<DeckContextValue | null>(null);

/** Access the lesson deck (language, accent, ids) from inside a slide. */
export function useDeck(): DeckContextValue {
  const value = useContext(DeckContext);
  if (!value) throw new Error("useDeck must be used inside <LessonDeck>");
  return value;
}
