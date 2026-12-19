import { describe, it, expect } from "vitest";
import { roadmapPhases } from "@/data/roadmapData";
import { roadmapPhasesEN } from "@/data/roadmapDataEN";
import { findConcept } from "@/data/roadmap";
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
