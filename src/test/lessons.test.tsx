import { Suspense } from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { LanguageProvider } from "@/hooks/useLanguage";
import { lessonComponents } from "@/components/lessons/registry";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

async function renderLesson(id: string, lang: "es" | "en") {
  localStorage.setItem("lang", lang);
  const Lesson = lessonComponents[id];
  render(
    <LanguageProvider>
      <Suspense fallback={null}>
        <Lesson />
      </Suspense>
    </LanguageProvider>
  );
  await screen.findByRole("navigation", {}, { timeout: 5000 });
  // Let the lesson attach its listeners before the test uses it.
  await act(async () => {});
}

const stepDots = () => screen.getAllByRole("button", { name: /^(Ir al paso|Go to step) \d+ (de|of) \d+$/ });
const currentStep = () => stepDots().findIndex((b) => b.getAttribute("aria-current") === "step");

describe("every lesson renders and can be stepped through", () => {
  for (const id of Object.keys(lessonComponents)) {
    for (const lang of ["es", "en"] as const) {
      it(`${id} (${lang})`, async () => {
        await renderLesson(id, lang);
        const total = stepDots().length;
        expect(total).toBeGreaterThan(1);
        const next = screen.getByRole("button", { name: lang === "en" ? "Next →" : "Siguiente →" });
        for (let i = 1; i < total; i++) {
          await act(async () => {
            fireEvent.click(next);
          });
          expect(currentStep()).toBe(i);
        }
        expect((next as HTMLButtonElement).disabled).toBe(true);
      });
    }
  }
});

describe("animated lessons respond to the keyboard", () => {
  it("2-0-0 moves with ← →", async () => {
    await renderLesson("2-0-0", "es");
    expect(currentStep()).toBe(0);
    await act(async () => {
      fireEvent.keyDown(window, { key: "ArrowRight" });
    });
    expect(currentStep()).toBe(1);
    await act(async () => {
      fireEvent.keyDown(window, { key: "ArrowLeft" });
      fireEvent.keyDown(window, { key: "ArrowLeft" });
    });
    expect(currentStep()).toBe(0);
  });

  it("R replays the current slide", async () => {
    await renderLesson("2-0-0", "es");
    const before = document.querySelector("svg.lesson-slide");
    await act(async () => {
      fireEvent.keyDown(window, { key: "r" });
    });
    const slides = document.querySelectorAll("svg.lesson-slide");
    expect(slides[slides.length - 1]).not.toBe(before);
    expect(currentStep()).toBe(0);
  });
});
