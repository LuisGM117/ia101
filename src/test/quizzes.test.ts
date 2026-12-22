import { describe, it, expect } from "vitest";
import { lessonComponents } from "@/components/lessons/registry";
import { loadQuiz, optionOrder } from "@/data/quizzes";

const ids = Object.keys(lessonComponents);

describe("lesson quizzes", () => {
  it.each(ids)("%s has 3 complete questions in both languages", async (id) => {
    const quiz = await loadQuiz(id);
    expect(quiz).toHaveLength(3);
    for (const question of quiz!) {
      for (const lang of ["es", "en"] as const) {
        const { ask, options, why } = question[lang];
        expect(ask.trim()).not.toBe("");
        expect(why.trim()).not.toBe("");
        expect(options).toHaveLength(3);
        expect(new Set(options.map((o) => o.trim().toLowerCase())).size).toBe(3);
        expect(options.every((o) => o.trim() !== "")).toBe(true);
      }
    }
  });

  it("has no quiz for an unknown lesson", async () => {
    expect(await loadQuiz("9-0-0")).toBeNull();
    expect(await loadQuiz("0-9-9")).toBeNull();
  });
});

describe("optionOrder", () => {
  it("always shows the three options, in the same order for the same attempt", () => {
    for (const id of ids) {
      const order = optionOrder(id, 0);
      expect([...order].sort()).toEqual([0, 1, 2]);
      expect(optionOrder(id, 0)).toEqual(order);
    }
  });

  it("spreads the right answer over the three positions", () => {
    const seen = [0, 0, 0];
    for (const id of ids) for (let q = 0; q < 3; q++) seen[optionOrder(id, q).indexOf(0)]++;
    for (const times of seen) expect(times / (ids.length * 3)).toBeGreaterThan(0.25);
  });

  it("moves the right answer on the next attempt", () => {
    expect(optionOrder("0-0-0", 0, 1).indexOf(0)).not.toBe(optionOrder("0-0-0", 0, 0).indexOf(0));
  });
});
