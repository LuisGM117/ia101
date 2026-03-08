import { useState, useEffect, useCallback, useMemo } from "react";
import type { Phase } from "@/data/roadmapData";

const STORAGE_KEY = "ai-roadmap-progress";
const LAST_PHASE_KEY = "ai-roadmap-last-phase";
const LAST_SUBPHASE_KEY = "ai-roadmap-last-subphase";

export function useProgress() {
  const [completedItems, setCompletedItems] = useState<Set<string>>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedItems]));
  }, [completedItems]);

  const toggleItem = (id: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        const parts = id.split("-");
        const phaseNumber = parseInt(parts[0]);
        if (!isNaN(phaseNumber)) {
          localStorage.setItem(LAST_PHASE_KEY, String(phaseNumber));
          localStorage.setItem(LAST_SUBPHASE_KEY, `${parts[0]}-${parts[1]}`);
        }
      }
      return next;
    });
  };

  const isCompleted = useCallback((id: string) => completedItems.has(id), [completedItems]);

  // Count total checkable items in a phase (all concepts across all subPhases)
  const getPhaseProgress = useCallback((phase: Phase) => {
    let completed = 0;
    let total = 0;
    phase.subPhases.forEach((sub, si) => {
      sub.concepts.forEach((_, ci) => {
        total++;
        if (completedItems.has(`${phase.phaseNumber}-${si}-${ci}`)) {
          completed++;
        }
      });
    });
    return { completed, total };
  }, [completedItems]);

  const totalProgress = useCallback((phases: Phase[]) => {
    let completed = 0;
    let total = 0;
    phases.forEach((phase) => {
      const p = getPhaseProgress(phase);
      completed += p.completed;
      total += p.total;
    });
    return { completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [getPhaseProgress]);

  const getLastCompletedPhase = (): number | null => {
    const stored = localStorage.getItem(LAST_PHASE_KEY);
    return stored ? parseInt(stored) : null;
  };

  const getLastCompletedSubPhase = (): string | null => {
    return localStorage.getItem(LAST_SUBPHASE_KEY);
  };

  return { toggleItem, isCompleted, getPhaseProgress, totalProgress, getLastCompletedPhase, getLastCompletedSubPhase };
}
