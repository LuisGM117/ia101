import { roadmapPhases, type Phase, type SubPhase, type ConceptItem } from "./roadmapData";
import { roadmapPhasesEN } from "./roadmapDataEN";

export type Language = "es" | "en";

export function getPhases(lang: Language): Phase[] {
  return lang === "en" ? roadmapPhasesEN : roadmapPhases;
}

export interface ConceptLocation {
  phase: Phase;
  subPhase: SubPhase;
  subIndex: number;
  concept: ConceptItem;
}

/** Key used to identify a sub-phase in the UI (expansion state, scroll targets). */
export const subPhaseKey = (phaseNumber: number, subIndex: number) => `${phaseNumber}-${subIndex}`;

/** Every concept in learning order. */
export function listConcepts(phases: Phase[]): ConceptLocation[] {
  return phases.flatMap((phase) =>
    phase.subPhases.flatMap((subPhase, subIndex) =>
      subPhase.concepts.map((concept) => ({ phase, subPhase, subIndex, concept }))
    )
  );
}

/** Finds a concept by its stable id. */
export function findConcept(phases: Phase[], id: string): ConceptLocation | null {
  return listConcepts(phases).find((c) => c.concept.id === id) ?? null;
}

/** The concept that follows `id` in learning order; null after the last one. */
export function getNextConcept(phases: Phase[], id: string): ConceptLocation | null {
  const all = listConcepts(phases);
  const index = all.findIndex((c) => c.concept.id === id);
  return index === -1 ? null : all[index + 1] ?? null;
}

/**
 * Where to continue: the first pending concept from the last visited sub-phase onwards,
 * then any earlier one that was skipped. Null when everything is completed.
 */
export function getResumeConcept(
  phases: Phase[],
  isCompleted: (id: string) => boolean,
  lastSubPhaseKey: string | null
): ConceptLocation | null {
  const all = listConcepts(phases);
  const start = Math.max(0, all.findIndex((c) => subPhaseKey(c.phase.phaseNumber, c.subIndex) === lastSubPhaseKey));
  return [...all.slice(start), ...all.slice(0, start)].find((c) => !isCompleted(c.concept.id)) ?? null;
}
