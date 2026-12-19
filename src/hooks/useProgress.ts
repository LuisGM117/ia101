import { useState, useEffect, useCallback } from "react";
import type { Phase } from "@/data/roadmapData";
import { readJSON, readStorage, writeStorage } from "@/lib/storage";

const STORAGE_KEY = "ai-roadmap-progress";
const LAST_PHASE_KEY = "ai-roadmap-last-phase";
const LAST_SUBPHASE_KEY = "ai-roadmap-last-subphase";

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => typeof v === "string");

export interface Progress {
  completed: number;
  total: number;
  percentage: number;
}

const toProgress = (completed: number, total: number): Progress => ({
  completed,
  total,
  percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
});

export function useProgress() {
  const [completedItems, setCompletedItems] = useState<Set<string>>(
    () => new Set(readJSON(STORAGE_KEY, isStringArray, []))
  );

  useEffect(() => {
    writeStorage(STORAGE_KEY, JSON.stringify([...completedItems]));
  }, [completedItems]);

  const toggleItem = useCallback((id: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isCompleted = useCallback((id: string) => completedItems.has(id), [completedItems]);

  const getPhaseProgress = useCallback(
    (phase: Phase): Progress => {
      let completed = 0;
      let total = 0;
      for (const sub of phase.subPhases) {
        for (const concept of sub.concepts) {
          total++;
          if (completedItems.has(concept.id)) completed++;
        }
      }
      return toProgress(completed, total);
    },
    [completedItems]
  );

  const totalProgress = useCallback(
    (phases: Phase[]): Progress => {
      let completed = 0;
      let total = 0;
      for (const phase of phases) {
        const p = getPhaseProgress(phase);
        completed += p.completed;
        total += p.total;
      }
      return toProgress(completed, total);
    },
    [getPhaseProgress]
  );

  return { toggleItem, isCompleted, getPhaseProgress, totalProgress };
}

/** Where the user last made progress, so the roadmap can reopen there. */
export function getLastPosition(): { phaseNumber: number | null; subPhaseKey: string | null } {
  const rawPhase = readStorage(LAST_PHASE_KEY);
  const phaseNumber = rawPhase !== null && /^\d+$/.test(rawPhase) ? Number(rawPhase) : null;
  return { phaseNumber, subPhaseKey: readStorage(LAST_SUBPHASE_KEY) };
}

export function setLastPosition(phaseNumber: number, subPhaseKey: string): void {
  writeStorage(LAST_PHASE_KEY, String(phaseNumber));
  writeStorage(LAST_SUBPHASE_KEY, subPhaseKey);
}
