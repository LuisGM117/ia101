import { describe, it, expect, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { LanguageProvider } from "@/hooks/useLanguage";
import { TemperatureLab } from "@/components/labs/TemperatureLab";
import { applyTemperature, pick } from "@/components/labs/temperature";

const BASE = [0.35, 0.2, 0.18, 0.12, 0.08, 0.04, 0.02, 0.01];
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("applyTemperature", () => {
  it("always gives probabilities that add up to 1", () => {
    for (let t = 0; t <= 20; t++) expect(sum(applyTemperature(BASE, t / 10))).toBeCloseTo(1, 10);
  });

  it("leaves only the most likely option at T = 0", () => {
    expect(applyTemperature(BASE, 0)).toEqual([1, 0, 0, 0, 0, 0, 0, 0]);
    expect(applyTemperature([0.2, 0.5, 0.3], 0)).toEqual([0, 1, 0]);
  });

  it("changes nothing at T = 1", () => {
    applyTemperature(BASE, 1).forEach((p, i) => expect(p).toBeCloseTo(BASE[i], 10));
  });

  it("matches softmax(logits / T)", () => {
    const logits = [2, 1, 0.5, -1];
    const softmax = (xs: number[]) => xs.map((x) => Math.exp(x) / sum(xs.map(Math.exp)));
    const expected = softmax(logits.map((l) => l / 0.6));
    applyTemperature(softmax(logits), 0.6).forEach((p, i) => expect(p).toBeCloseTo(expected[i], 10));
  });

  it("flattens as the temperature rises", () => {
    const top = [0.2, 0.7, 1, 1.5, 2].map((t) => applyTemperature(BASE, t)[0]);
    expect([...top].sort((a, b) => b - a)).toEqual(top);
  });
});

describe("pick", () => {
  it("chooses the option where the number falls", () => {
    expect(pick([0.5, 0.3, 0.2], 0)).toBe(0);
    expect(pick([0.5, 0.3, 0.2], 0.6)).toBe(1);
    expect(pick([0.5, 0.3, 0.2], 0.99)).toBe(2);
  });

  it("never chooses an option without probability", () => {
    expect(pick([1, 0, 0], 0.999999)).toBe(0);
    expect(pick([1, 0, 0], 1)).toBe(0);
  });
});

describe("TemperatureLab", () => {
  it("draws always the same word at T = 0", () => {
    render(
      <LanguageProvider>
        <TemperatureLab />
      </LanguageProvider>
    );
    const slider = screen.getByRole("slider", { name: "Temperatura" });
    fireEvent.change(slider, { target: { value: "0" } });
    expect(slider.getAttribute("aria-valuetext")).toContain("Siempre la misma palabra");
    fireEvent.click(screen.getByRole("button", { name: "Sortear 8 palabras" }));
    const results = within(screen.getByText("T = 0.0").closest("li")!);
    expect(results.getAllByText("azul")).toHaveLength(8);
  });
});
