import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useProgress, getLastPosition, setLastPosition } from "@/hooks/useProgress";
import { roadmapPhases } from "@/data/roadmapData";

const STORAGE_KEY = "ai-roadmap-progress";

describe("useProgress", () => {
  beforeEach(() => localStorage.clear());

  it("starts empty and survives corrupted storage", () => {
    localStorage.setItem(STORAGE_KEY, "{not json");
    const { result } = renderHook(() => useProgress());
    expect(result.current.totalProgress(roadmapPhases).completed).toBe(0);
  });

  it("ignores stored values with the wrong shape", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ a: 1 }));
    const { result } = renderHook(() => useProgress());
    expect(result.current.isCompleted("a")).toBe(false);
  });

  it("toggles items, updates totals in both directions and persists", () => {
    const { result } = renderHook(() => useProgress());
    const total = result.current.totalProgress(roadmapPhases).total;

    act(() => result.current.toggleItem("0-0-0"));
    act(() => result.current.toggleItem("0-0-1"));
    expect(result.current.totalProgress(roadmapPhases)).toEqual({
      completed: 2,
      total,
      percentage: Math.round((2 / total) * 100),
    });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")).toEqual(["0-0-0", "0-0-1"]);

    act(() => result.current.toggleItem("0-0-0"));
    expect(result.current.totalProgress(roadmapPhases).completed).toBe(1);
    expect(result.current.isCompleted("0-0-0")).toBe(false);
  });

  it("completing twice keeps the item completed", () => {
    const { result } = renderHook(() => useProgress());
    act(() => result.current.completeItem("0-0-0"));
    act(() => result.current.completeItem("0-0-0"));
    expect(result.current.isCompleted("0-0-0")).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")).toEqual(["0-0-0"]);
  });

  it("two open tabs keep each other's progress", () => {
    const a = renderHook(() => useProgress());
    const b = renderHook(() => useProgress());
    act(() => a.result.current.toggleItem("0-0-0"));
    act(() => b.result.current.toggleItem("0-0-1"));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")).toEqual(["0-0-0", "0-0-1"]);

    // The browser tells the other tab about the change.
    act(() => window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY })));
    expect(a.result.current.isCompleted("0-0-1")).toBe(true);
  });

  it("keeps working in memory when storage is blocked", () => {
    const get = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { result } = renderHook(() => useProgress());
    act(() => result.current.toggleItem("0-0-0"));
    act(() => result.current.toggleItem("0-0-1"));
    expect(result.current.totalProgress(roadmapPhases).completed).toBe(2);
    get.mockRestore();
    set.mockRestore();
  });

  it("reports per-phase progress", () => {
    const { result } = renderHook(() => useProgress());
    act(() => result.current.toggleItem("0-0-0"));
    const phase0 = result.current.getPhaseProgress(roadmapPhases[0]);
    expect(phase0.completed).toBe(1);
    expect(phase0.total).toBe(13);
  });
});

describe("last position", () => {
  beforeEach(() => localStorage.clear());

  it("round-trips and rejects garbage", () => {
    expect(getLastPosition()).toEqual({ phaseNumber: null, subPhaseKey: null });
    setLastPosition(3, "3-1");
    expect(getLastPosition()).toEqual({ phaseNumber: 3, subPhaseKey: "3-1" });
    localStorage.setItem("ai-roadmap-last-phase", "abc");
    expect(getLastPosition().phaseNumber).toBeNull();
  });
});
