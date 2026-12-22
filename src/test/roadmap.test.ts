import { describe, it, expect } from "vitest";
import { roadmapPhases } from "@/data/roadmapData";
import { roadmapPhasesEN } from "@/data/roadmapDataEN";
import { findConcept, getNextConcept, getResumeConcept } from "@/data/roadmap";
import { lessonComponents, hasLesson } from "@/components/lessons/registry";

const allIds = (phases: typeof roadmapPhases) =>
  phases.flatMap((p) => p.subPhases.flatMap((s) => s.concepts.map((c) => c.id)));

describe("roadmap data", () => {
  it("has unique concept ids", () => {
    const ids = allIds(roadmapPhases);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has the same structure and ids in Spanish and English", () => {
    expect(roadmapPhasesEN.map((p) => p.phaseNumber)).toEqual(roadmapPhases.map((p) => p.phaseNumber));
    roadmapPhases.forEach((phase, pi) => {
      const en = roadmapPhasesEN[pi];
      expect(en.subPhases.length).toBe(phase.subPhases.length);
      phase.subPhases.forEach((sub, si) => {
        expect(en.subPhases[si].concepts.map((c) => c.id)).toEqual(sub.concepts.map((c) => c.id));
      });
    });
  });

  it("finds concepts by id", () => {
    const found = findConcept(roadmapPhases, "2-2-2");
    expect(found?.concept.title).toBe("Mixture of Experts (MoE)");
    expect(found?.phase.phaseNumber).toBe(2);
    expect(found?.subIndex).toBe(2);
    expect(findConcept(roadmapPhases, "nope")).toBeNull();
  });
});

describe("moving through the roadmap", () => {
  const ids = allIds(roadmapPhases);
  const resume = (done: string[], last: string | null) =>
    getResumeConcept(roadmapPhases, (id) => done.includes(id), last)?.concept.id ?? null;

  it("visits every lesson once, in order, by following the next one", () => {
    const visited = [ids[0]];
    for (let next = getNextConcept(roadmapPhases, ids[0]); next; next = getNextConcept(roadmapPhases, next.concept.id)) {
      visited.push(next.concept.id);
    }
    expect(visited).toEqual(ids);
    expect(getNextConcept(roadmapPhases, "nope")).toBeNull();
  });

  it("continues with the first pending lesson from the last visited sub-phase", () => {
    expect(resume([], null)).toBe(ids[0]);
    expect(resume(["0-0-0"], null)).toBe("0-0-1");
    expect(resume(["3-1-0"], "3-1")).toBe("3-1-1");
    expect(resume(["3-1-0", "3-1-1"], "3-1")).toBe("3-2-0");
  });

  it("goes back to skipped lessons, and has nothing left once everything is done", () => {
    expect(resume(ids.filter((id) => id !== "1-0-0"), "5-3")).toBe("1-0-0");
    expect(resume(ids, "2-0")).toBeNull();
  });
});

describe("lesson registry", () => {
  it("only registers lessons for concepts that exist", () => {
    const ids = new Set(allIds(roadmapPhases));
    for (const id of Object.keys(lessonComponents)) expect(ids.has(id)).toBe(true);
  });

  it("has a lesson for every concept", () => {
    for (const id of allIds(roadmapPhases)) expect(hasLesson(id)).toBe(true);
  });

  it("does not treat inherited object keys as lessons", () => {
    expect(hasLesson("toString")).toBe(false);
  });
});
