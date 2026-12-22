import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, FlaskConical, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { markLessonVisited, setLastPosition, useProgress } from "@/hooks/useProgress";
import { useLanguage } from "@/hooks/useLanguage";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { LessonQuiz } from "@/components/LessonQuiz";
import { PageTransition } from "@/components/PageTransition";
import { SettingsToggles } from "@/components/SettingsToggles";
import { lessonLabs } from "@/components/labs/registry";
import { lessonComponents, hasLesson } from "@/components/lessons/registry";
import { LessonHostContext, type LessonHost } from "@/components/lessons/kit/context";
import { findConcept, getNextConcept, getPhases, subPhaseKey, type ConceptLocation } from "@/data/roadmap";
import { CONFETTI_COLORS } from "@/lib/confetti";
import confetti from "canvas-confetti";

/** 0-based slide from "?slide=4"; anything that isn't a plain number opens the first slide. */
const slideFromUrl = (search: string): number => {
  const value = new URLSearchParams(search).get("slide") ?? "";
  return /^\d{1,3}$/.test(value) ? Number(value) - 1 : 0;
};

const Learn = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const found = id && hasLesson(id) ? findConcept(getPhases(lang), id) : null;

  // The key gives every lesson a fresh page when moving from one to the next.
  if (found) return <LessonPage key={found.concept.id} lesson={found} />;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <SettingsToggles />
      <div className="text-center space-y-4">
        <p className="text-muted-foreground text-lg">{t("learn.notFound")}</p>
        <Button variant="outline" asChild>
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" /> {t("btn.return")}
          </Link>
        </Button>
      </div>
    </div>
  );
};

function LessonPage({ lesson }: { lesson: ConceptLocation }) {
  const { id, title } = lesson.concept;
  const { phase, subPhase, subIndex } = lesson;
  const navigate = useNavigate();
  const { search } = useLocation();
  const { completeItem, isCompleted } = useProgress();
  const { lang, t } = useLanguage();
  const completed = isCompleted(id);
  const next = getNextConcept(getPhases(lang), id);

  useEffect(() => {
    document.title = `${title} · ${t("meta.title")}`;
    return () => {
      document.title = t("meta.title");
    };
  }, [title, t]);

  // Opening a lesson already counts as "where I left off".
  useEffect(() => {
    markLessonVisited(true);
    setLastPosition(phase.phaseNumber, subPhaseKey(phase.phaseNumber, subIndex));
  }, [phase.phaseNumber, subIndex]);

  // Keep the current slide in the URL. It replaces the history entry, so Back still leaves the lesson.
  const [initialStep] = useState(() => slideFromUrl(search));
  const [step, setStep] = useState<number | null>(null);
  // Once the end is reached, the quiz stays: going back to check a slide doesn't lose the answers.
  const [reachedEnd, setReachedEnd] = useState(false);
  const handleStepChange = useCallback((current: number, isLast: boolean) => {
    setStep(current);
    if (isLast) setReachedEnd(true);
  }, []);
  const slideSearch = step === null ? search : step > 0 ? `?slide=${step + 1}` : "";
  useEffect(() => {
    if (slideSearch !== search) navigate({ search: slideSearch }, { replace: true });
  }, [slideSearch, search, navigate]);

  const handleComplete = () => {
    if (completed) {
      navigate("/");
      return;
    }
    // Saved here, before leaving: the roadmap only plays the celebration.
    completeItem(id);
    navigate("/", { state: { celebrateId: id } });
  };

  const handleFinish = () => {
    if (!next) {
      handleComplete();
      return;
    }
    if (!completed) {
      completeItem(id);
      if (subPhase.concepts.every((c) => c.id === id || isCompleted(c.id))) {
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.8 }, colors: CONFETTI_COLORS, disableForReducedMotion: true });
      }
    }
    navigate(`/learn/${next.concept.id}`);
  };

  const finishLabel = completed
    ? t(next ? "btn.nextLesson" : "btn.back")
    : t(next ? "btn.completeAndNext" : "btn.completeAndFinish");
  const quizRef = useRef<HTMLDivElement>(null);
  const finishHint = (
    <>
      {next && (
        <>
          {t("learn.nextLesson")} <span className="font-semibold text-foreground">{next.concept.title}</span>
          {next.phase.phaseNumber !== phase.phaseNumber && ` · ${t("phase.label")} ${next.phase.phaseNumber}, ${next.phase.title}`}
          {" · "}
        </>
      )}
      <button
        type="button"
        onClick={() => quizRef.current?.scrollIntoView({ block: "center" })}
        className="font-semibold text-primary underline-offset-4 hover:underline"
      >
        {t("quiz.title")} ↓
      </button>
    </>
  );
  const host: LessonHost = {
    initialStep,
    onStepChange: handleStepChange,
    finish: { label: finishLabel, hint: finishHint, onFinish: handleFinish },
  };
  const LessonComponent = lessonComponents[id];
  const Lab = lessonLabs[id];
  const labRef = useRef<HTMLDivElement>(null);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">{t("btn.back")}</span>
              <span className="sr-only sm:hidden">{t("btn.back")}</span>
            </button>
            <h1 className="text-sm font-bold text-foreground hidden md:block truncate">{title}</h1>
            <div className="flex items-center gap-2 shrink-0">
              <SettingsToggles variant="inline" />
              <Button
                size="sm"
                onClick={handleComplete}
                className={
                  completed
                    ? "bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30"
                    : "hover:scale-105 hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all duration-300"
                }
              >
                {completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-1" /> {t("btn.completed")}
                  </>
                ) : (
                  t("btn.markComplete")
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Lesson content */}
        <main className="max-w-6xl mx-auto px-4 md:px-6 py-8">
          {Lab && (
            <div className="flex justify-center mb-5">
              <Button variant="outline" size="sm" className="rounded-full" onClick={() => labRef.current?.scrollIntoView({ block: "start" })}>
                <FlaskConical aria-hidden="true" /> {t("learn.goToLab")}
              </Button>
            </div>
          )}
          <p className="sm:hidden text-xs text-muted-foreground text-center mb-4">{t("learn.scrollHint")}</p>
          <ErrorBoundary
            key={id}
            fallback={
              <div className="text-center py-24 space-y-4" role="alert">
                <p className="text-muted-foreground">{t("learn.loadError")}</p>
                {/* A full reload: React remembers the failed download, so rendering again would fail too. */}
                <Button variant="outline" onClick={() => window.location.reload()}>
                  <RefreshCw className="w-4 h-4 mr-2" /> {t("btn.retry")}
                </Button>
              </div>
            }
          >
            <Suspense
              fallback={
                <p className="text-center text-muted-foreground py-24" role="status">
                  {t("learn.loading")}
                </p>
              }
            >
              <LessonHostContext.Provider value={host}>
                <LessonComponent />
              </LessonHostContext.Provider>
            </Suspense>
          </ErrorBoundary>
          {reachedEnd && (
            <div ref={quizRef}>
              <LessonQuiz lessonId={id} finishLabel={finishLabel} onFinish={handleFinish} />
            </div>
          )}
          {/* The lab waits for the lesson, so it doesn't jump down when the slides appear. */}
          {Lab && step !== null && (
            <div ref={labRef} className="scroll-mt-16">
              <ErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <Lab />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}
        </main>
      </div>
    </PageTransition>
  );
}

export default Learn;
