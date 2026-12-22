import { Suspense, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setLastPosition, useProgress } from "@/hooks/useProgress";
import { useLanguage } from "@/hooks/useLanguage";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { PageTransition } from "@/components/PageTransition";
import { SettingsToggles } from "@/components/SettingsToggles";
import { lessonComponents, hasLesson } from "@/components/lessons/registry";
import { findConcept, getPhases, subPhaseKey } from "@/data/roadmap";

const Learn = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { completeItem, isCompleted } = useProgress();
  const { lang, t } = useLanguage();

  const valid = !!id && hasLesson(id);
  const found = valid ? findConcept(getPhases(lang), id) : null;
  const title = found?.concept.title ?? "";

  useEffect(() => {
    document.title = title ? `${title} · ${t("meta.title")}` : t("meta.title");
    return () => {
      document.title = t("meta.title");
    };
  }, [title, t]);

  if (!valid) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <SettingsToggles />
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">{t("learn.notFound")}</p>
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" /> {t("btn.return")}
          </Button>
        </div>
      </div>
    );
  }

  const LessonComponent = lessonComponents[id];
  const completed = isCompleted(id);

  const handleComplete = () => {
    if (completed) {
      navigate("/");
      return;
    }
    // Saved here, before leaving: the roadmap only plays the celebration.
    completeItem(id);
    if (found) setLastPosition(found.phase.phaseNumber, subPhaseKey(found.phase.phaseNumber, found.subIndex));
    navigate("/", { state: { celebrateId: id } });
  };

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
              <LessonComponent />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </PageTransition>
  );
};

export default Learn;
