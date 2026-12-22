import { useState, useEffect, useCallback, useRef } from "react";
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

const loadCompleted = () => new Set(readJSON(STORAGE_KEY, isStringArray, []));

export function useProgress() {
  const [completedItems, setCompletedItems] = useState<Set<string>>(loadCompleted);
  const latest = useRef(completedItems);

  const show = useCallback((items: Set<string>) => {
    latest.current = items;
    setCompletedItems(items);
  }, []);

  // Another tab changed the progress.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) show(loadCompleted());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [show]);

  /** Saves right away, on top of what is stored now, so two open tabs never erase each other's progress. */
  const setCompleted = useCallback(
    (id: string, completed: boolean) => {
      // Nothing stored: first use, or storage is blocked and the progress only lives in memory.
      const next = readStorage(STORAGE_KEY) === null ? new Set(latest.current) : loadCompleted();
      if (completed) next.add(id);
      else next.delete(id);
      writeStorage(STORAGE_KEY, JSON.stringify([...next]));
      show(next);
    },
    [show]
  );

  const completeItem = useCallback((id: string) => setCompleted(id, true), [setCompleted]);
  const toggleItem = useCallback((id: string) => setCompleted(id, !latest.current.has(id)), [setCompleted]);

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

  return { completeItem, toggleItem, isCompleted, getPhaseProgress, totalProgress };
}

/** Where the user last made progress, so the roadmap can reopen there. */
export function getLastPosition(): { phaseNumber: number | null; subPhaseKey: string | null } {
  const rawPhase = readStorage(LAST_PHASE_KEY);
  const phaseNumber = rawPhase !== null && /^\d+$/.test(rawPhase) ? Number(rawPhase) : null;
  return { phaseNumber, subPhaseKey: readStorage(LAST_SUBPHASE_KEY) };
}

// Set while a lesson is open, so the roadmap knows the user is coming back from it (also with the browser's Back).
let lessonVisited = false;
export const markLessonVisited = (visited: boolean): void => {
  lessonVisited = visited;
};
export const wasLessonVisited = (): boolean => lessonVisited;

export function setLastPosition(phaseNumber: number, subPhaseKey: string): void {
  writeStorage(LAST_PHASE_KEY, String(phaseNumber));
  writeStorage(LAST_SUBPHASE_KEY, subPhaseKey);
}
