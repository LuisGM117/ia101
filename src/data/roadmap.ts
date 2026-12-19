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

/** Finds a concept by its stable id. */
export function findConcept(phases: Phase[], id: string): ConceptLocation | null {
  for (const phase of phases) {
    for (let subIndex = 0; subIndex < phase.subPhases.length; subIndex++) {
      const subPhase = phase.subPhases[subIndex];
      const concept = subPhase.concepts.find((c) => c.id === id);
      if (concept) return { phase, subPhase, subIndex, concept };
    }
  }
  return null;
}

/** Key used to identify a sub-phase in the UI (expansion state, scroll targets). */
export const subPhaseKey = (phaseNumber: number, subIndex: number) => `${phaseNumber}-${subIndex}`;
