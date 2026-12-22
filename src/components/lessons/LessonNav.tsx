import { useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import type { LessonHost } from "./kit/context";

interface LessonNavProps {
  step: number;
  maxSteps: number;
  setStep: (step: number) => void;
  /** Way out of the lesson, offered by the "next" button on the last slide. */
  finish?: LessonHost["finish"];
}

/** Clicks this soon after reaching the last slide belong to someone skipping through, not to someone finishing. */
const FINISH_GUARD_MS = 700;

/** Previous / step dots / next controls shared by every lesson. */
export function LessonNav({ step, maxSteps, setStep, finish }: LessonNavProps) {
  const { t, lang } = useLanguage();
  const stepLabel = (i: number) => (lang === "en" ? `Go to step ${i + 1} of ${maxSteps}` : `Ir al paso ${i + 1} de ${maxSteps}`);
  const isLast = step === maxSteps - 1;
  const finishing = isLast && finish !== undefined;

  const arrivedAt = useRef(0);
  useEffect(() => {
    arrivedAt.current = performance.now();
  }, [step]);

  const handleNext = () => {
    if (!isLast) setStep(step + 1);
    else if (finish && performance.now() - arrivedAt.current > FINISH_GUARD_MS) finish.onFinish();
  };

  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 sm:gap-6"
      aria-label={lang === "en" ? "Lesson steps" : "Pasos de la lección"}
    >
      <button
        onClick={() => setStep(Math.max(0, step - 1))}
        disabled={step === 0}
        className="px-4 sm:px-5 py-2.5 rounded-lg bg-secondary/60 text-foreground text-sm sm:text-base font-medium disabled:opacity-30 hover:bg-secondary transition-colors"
      >
        {t("btn.previous")}
      </button>
      {/* On phones the dots get their own row above the buttons. */}
      <div className="flex gap-2 order-first w-full justify-center sm:order-none sm:w-auto">
        {Array.from({ length: maxSteps }).map((_, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            aria-label={stepLabel(i)}
            aria-current={i === step ? "step" : undefined}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
          />
        ))}
      </div>
      <button
        onClick={handleNext}
        disabled={isLast && !finishing}
        className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm sm:text-base disabled:opacity-30 transition-colors ${
          finishing
            ? "bg-primary text-primary-foreground font-bold hover:bg-primary/90"
            : "bg-secondary/60 text-foreground font-medium hover:bg-secondary"
        }`}
      >
        {finishing ? finish.label : t("btn.next")}
      </button>
    </nav>
  );
}
