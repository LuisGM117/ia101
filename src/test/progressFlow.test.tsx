import { lazy } from "react";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "@/App";
import { lessonComponents } from "@/components/lessons/registry";
import { loadQuiz } from "@/data/quizzes";
import { roadmapPhases } from "@/data/roadmapData";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const STORAGE_KEY = "ai-roadmap-progress";
const stored = () => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
const scrollIntoView = vi.fn();
const scrollBy = vi.fn();

function open(path: string) {
  window.history.pushState({}, "", path);
  render(<App />);
}

beforeEach(() => {
  localStorage.clear();
  scrollIntoView.mockClear();
  scrollBy.mockClear();
  // Browser APIs that jsdom doesn't implement.
  Element.prototype.scrollIntoView = scrollIntoView;
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.scrollBy = scrollBy as unknown as typeof window.scrollBy;
  (SVGElement.prototype as unknown as { getTotalLength: () => number }).getTotalLength = () => 100;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    }
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("completing a lesson", () => {
  it("saves the progress at the moment of the click, then animates the roadmap bar", async () => {
    open("/learn/0-0-0");
    fireEvent.click(screen.getByRole("button", { name: "Marcar como completado" }));
    expect(stored()).toEqual(["0-0-0"]);

    // The bar starts at the old value and grows once the celebration begins.
    const bar = await screen.findByRole("progressbar", { name: "Tu progreso" });
    expect(bar.getAttribute("aria-valuenow")).toBe("0");
    await waitFor(() => expect(bar.getAttribute("aria-valuenow")).toBe("2"), { timeout: 3000 });
    expect(stored()).toEqual(["0-0-0"]);
  });

  it("does not move the page when concepts are checked in the list without finishing a sub-phase", async () => {
    open("/");
    fireEvent.click(document.getElementById("0-0-0")!);
    fireEvent.click(document.getElementById("0-1-0")!);
    fireEvent.click(document.getElementById("0-2-0")!);
    expect(stored()).toEqual(["0-0-0", "0-1-0", "0-2-0"]);
    await act(() => new Promise((r) => setTimeout(r, 1500)));
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollBy).not.toHaveBeenCalled();
  });
});

describe("finishing a sub-phase", () => {
  const isOpen = (key: string) => document.querySelector(`[data-subphase="${key}"]`)?.getAttribute("data-expanded") === "true";
  const isPhaseOpen = (n: number) => document.querySelector(`#phase-${n} button`)?.getAttribute("aria-expanded") === "true";
  const complete = (...ids: string[]) => localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  const check = (id: string) => fireEvent.click(document.getElementById(id)!);

  it("opens the next one and scrolls to it only when its last concept is checked", async () => {
    open("/");
    check("0-0-0");
    await act(() => new Promise((r) => setTimeout(r, 1300)));
    expect(isOpen("0-1")).toBe(false);
    expect(scrollBy).not.toHaveBeenCalled();
    check("0-0-1");
    await waitFor(() => expect(isOpen("0-1")).toBe(true), { timeout: 2000 });
    expect(isOpen("0-0")).toBe(true);
    await waitFor(() => expect(scrollBy).toHaveBeenCalled());
  });

  it("moves on to the next phase, past the sub-phases already completed", async () => {
    const phase0 = roadmapPhases[0].subPhases.flatMap((s) => s.concepts.map((c) => c.id));
    complete(...phase0.slice(0, -1), "1-0-0", "1-0-1");
    open("/");
    check(phase0[phase0.length - 1]);
    await waitFor(() => expect(isPhaseOpen(1)).toBe(true), { timeout: 3000 });
    expect(isPhaseOpen(0)).toBe(false);
    expect(isOpen("1-0")).toBe(false);
    expect(isOpen("1-1")).toBe(true);
  });

  it("opens it again if the user had closed it", async () => {
    complete("0-0-0");
    localStorage.setItem("ai-roadmap-last-subphase", "0-1");
    open("/");
    expect(isOpen("0-1")).toBe(true);
    fireEvent.click(document.querySelector('[data-subphase="0-1"] button')!);
    expect(isOpen("0-1")).toBe(false);
    check("0-0-1");
    await waitFor(() => expect(isOpen("0-1")).toBe(true), { timeout: 2000 });
  });

  it("also opens it when coming back from the lesson that finished it", async () => {
    complete("0-0-0");
    open("/learn/0-0-1");
    fireEvent.click(screen.getByRole("button", { name: "Marcar como completado" }));
    await waitFor(() => expect(isOpen("0-0")).toBe(true));
    expect(isOpen("0-1")).toBe(false);
    await waitFor(() => expect(isOpen("0-1")).toBe(true), { timeout: 7000 });
  }, 10000);
});

describe("moving between lessons", () => {
  const slide = () => screen.getAllByRole("button", { name: /^Ir al paso/ }).findIndex((b) => b.getAttribute("aria-current") === "step");
  const lessonReady = () => screen.findByRole("navigation", {}, { timeout: 5000 });
  const press = (key: string) => act(async () => void fireEvent.keyDown(window, { key }));

  it("keeps the slide in the URL without adding history entries", async () => {
    open("/learn/0-0-0?slide=3");
    await lessonReady();
    expect(slide()).toBe(2);
    const entries = window.history.length;
    await press("ArrowRight");
    expect(slide()).toBe(3);
    expect(window.location.search).toBe("?slide=4");
    for (let i = 0; i < 3; i++) await press("ArrowLeft");
    expect(window.location.search).toBe("");
    expect(window.history.length).toBe(entries);
  });

  it.each(["0", "99", "abc", "-1", "2.5", ""])("opens the first slide when the URL says slide=%s", async (value) => {
    open(`/learn/0-0-0?slide=${value}`);
    await lessonReady();
    expect(slide()).toBe(0);
    expect(window.location.search).toBe("");
  });

  it("completes the lesson from its last slide and opens the next one", async () => {
    open("/learn/0-0-1?slide=7");
    await lessonReady();
    const finish = screen.getByRole("button", { name: "Completar y seguir →" });
    expect(screen.getByRole("status").textContent).toContain("Padres fundadores");

    // A click right after arriving is someone skipping through the slides.
    fireEvent.click(finish);
    expect(stored()).toEqual([]);

    await act(() => new Promise((r) => setTimeout(r, 750)));
    fireEvent.click(finish);
    expect(stored()).toEqual(["0-0-1"]);
    expect(window.location.pathname).toBe("/learn/0-1-0");
    await lessonReady();
    expect(slide()).toBe(0);
  });

  it("offers the lesson to continue with on the home page", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(["0-0-0"]));
    open("/");
    expect(screen.getByRole("link", { name: "Continuar" }).getAttribute("href")).toBe("/learn/0-0-1");
  });
});

describe("the quiz at the end of a lesson", () => {
  const quizBox = async () => within(await screen.findByRole("region", { name: "Ponte a prueba" }, { timeout: 5000 }));
  const click = (box: ReturnType<typeof within>, name: string | RegExp) => fireEvent.click(box.getByRole("button", { name }));

  it("only shows up on the last slide, and stays when going back", async () => {
    open("/learn/0-0-0?slide=6");
    await screen.findByRole("navigation", {}, { timeout: 5000 });
    expect(screen.queryByRole("region", { name: "Ponte a prueba" })).toBeNull();
    await act(async () => void fireEvent.keyDown(window, { key: "ArrowRight" }));
    await quizBox();
    await act(async () => void fireEvent.keyDown(window, { key: "ArrowLeft" }));
    expect(window.location.search).toBe("?slide=6");
    await quizBox();
  });

  it("explains every answer, counts the right ones and can be retaken", async () => {
    const quiz = (await loadQuiz("0-0-0"))!;
    open("/learn/0-0-0?slide=7");
    const box = await quizBox();
    click(box, "Empezar quiz");

    for (const [i, question] of quiz.entries()) {
      const { ask, options, why } = question.es;
      expect(document.activeElement?.textContent).toBe(ask);
      expect(box.queryByText(why, { exact: false })).toBeNull();
      // The second question is answered wrong on purpose.
      const right = i !== 1;
      click(box, options[right ? 0 : 1]);
      expect(box.getByRole("status").textContent).toBe(`${right ? "¡Correcto!" : "No es esa."} ${why}`);
      // The first answer is the one that counts.
      click(box, new RegExp(`^${options[2].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
      expect(box.getByRole("status").textContent).toContain(right ? "¡Correcto!" : "No es esa.");
      click(box, i < 2 ? "Siguiente pregunta" : "Ver resultado");
    }

    expect(box.getByText("2/3")).toBeTruthy();
    // The quiz is optional: it doesn't complete the lesson by itself.
    expect(stored()).toEqual([]);
    click(box, "Repetir quiz");
    expect(box.getByText("Pregunta 1/3")).toBeTruthy();
    expect(box.getByRole("status").textContent).toBe("");
  });

  it("keeps the arrow keys away from the slides while answering", async () => {
    open("/learn/0-0-0?slide=7");
    const box = await quizBox();
    click(box, "Empezar quiz");
    await act(async () => void fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft" }));
    expect(window.location.search).toBe("?slide=7");
  });

  it("offers the way to the next lesson with the result", async () => {
    const quiz = (await loadQuiz("0-0-1"))!;
    open("/learn/0-0-1?slide=7");
    const box = await quizBox();
    click(box, "Empezar quiz");
    quiz.forEach((question, i) => {
      click(box, question.es.options[0]);
      click(box, i < 2 ? "Siguiente pregunta" : "Ver resultado");
    });
    expect(box.getByText("3/3")).toBeTruthy();
    click(box, "Completar y seguir →");
    expect(stored()).toEqual(["0-0-1"]);
    expect(window.location.pathname).toBe("/learn/0-1-0");
  });
});

describe("a lesson that fails to download", () => {
  const original = lessonComponents["0-0-0"];
  afterEach(() => {
    lessonComponents["0-0-0"] = original;
    vi.restoreAllMocks();
  });

  it("shows a message with a retry button and keeps the page usable", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    lessonComponents["0-0-0"] = lazy(() => Promise.reject(new Error("offline")));
    open("/learn/0-0-0");
    expect((await screen.findByRole("alert")).textContent).toContain("No se pudo cargar la lección");
    expect(screen.getByRole("button", { name: "Reintentar" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Volver al Roadmap/ })).toBeTruthy();
  });
});
