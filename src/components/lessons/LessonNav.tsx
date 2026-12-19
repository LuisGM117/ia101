import { useLanguage } from "@/hooks/useLanguage";

interface LessonNavProps {
  step: number;
  maxSteps: number;
  setStep: (step: number) => void;
}

/** Previous / step dots / next controls shared by every lesson. */
export function LessonNav({ step, maxSteps, setStep }: LessonNavProps) {
  const { t, lang } = useLanguage();
  const stepLabel = (i: number) => (lang === "en" ? `Go to step ${i + 1} of ${maxSteps}` : `Ir al paso ${i + 1} de ${maxSteps}`);

  return (
    <nav className="flex items-center justify-center gap-3 sm:gap-6" aria-label={lang === "en" ? "Lesson steps" : "Pasos de la lección"}>
      <button
        onClick={() => setStep(Math.max(0, step - 1))}
        disabled={step === 0}
        className="px-4 sm:px-5 py-2.5 rounded-lg bg-secondary/60 text-foreground text-sm sm:text-base font-medium disabled:opacity-30 hover:bg-secondary transition-colors"
      >
        {t("btn.previous")}
      </button>
      <div className="flex gap-2">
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
        onClick={() => setStep(Math.min(maxSteps - 1, step + 1))}
        disabled={step === maxSteps - 1}
        className="px-4 sm:px-5 py-2.5 rounded-lg bg-secondary/60 text-foreground text-sm sm:text-base font-medium disabled:opacity-30 hover:bg-secondary transition-colors"
      >
        {t("btn.next")}
      </button>
    </nav>
  );
}
