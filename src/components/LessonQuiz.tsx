import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ListChecks, RotateCcw, X } from "lucide-react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { loadQuiz, optionOrder, type Quiz } from "@/data/quizzes";
import { CONFETTI_COLORS } from "@/lib/confetti";
import { cn } from "@/lib/utils";

interface LessonQuizProps {
  lessonId: string;
  /** Way out of the lesson, offered next to the result. */
  finishLabel: string;
  onFinish: () => void;
}

const RIGHT = 0;

/** Optional check at the end of a lesson: one question at a time, with the explanation right after answering. */
export function LessonQuiz({ lessonId, finishLabel, onFinish }: LessonQuizProps) {
  const { lang, t } = useLanguage();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempt, setAttempt] = useState(0);
  // -1 before starting; quiz.length once finished.
  const [current, setCurrent] = useState(-1);
  // Chosen option of each question, as its index in the data (0 = right).
  const [answers, setAnswers] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let active = true;
    // The quiz is an extra: if it can't be downloaded, the lesson goes on without it.
    loadQuiz(lessonId).then(
      (loaded) => active && setQuiz(loaded),
      () => {}
    );
    return () => {
      active = false;
    };
  }, [lessonId]);

  // Keyboard and screen reader users land on the new question (or on the result).
  useEffect(() => {
    if (current >= 0) headingRef.current?.focus({ preventScroll: true });
  }, [current, attempt]);

  // The card grows as it advances: keep all of it on screen.
  useEffect(() => {
    if (current >= 0) sectionRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [current, answers.length]);

  if (!quiz) return null;

  const total = quiz.length;
  const score = answers.filter((a) => a === RIGHT).length;
  const finished = current >= total;
  const chosen: number | undefined = answers[current];
  const answered = chosen !== undefined;

  const answer = (option: number) => {
    if (!answered) setAnswers([...answers, option]);
  };
  const next = () => {
    if (current === total - 1 && score === total) {
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.8 }, colors: CONFETTI_COLORS, disableForReducedMotion: true });
    }
    setCurrent(current + 1);
  };
  const restart = () => {
    setAnswers([]);
    setAttempt(attempt + 1);
    setCurrent(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-label={t("quiz.title")}
      data-own-keys
      className="max-w-2xl mx-auto mt-10 scroll-mt-20 scroll-mb-6 rounded-2xl border border-border bg-card p-5 sm:p-6 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
    >
      {current < 0 ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="shrink-0 w-11 h-11 rounded-full bg-primary/15 text-primary flex items-center justify-center">
            <ListChecks className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="grow">
            <h3 className="font-bold text-foreground">{t("quiz.title")}</h3>
            <p className="text-sm text-muted-foreground">{t("quiz.intro")}</p>
          </div>
          <Button onClick={() => setCurrent(0)} className="w-full sm:w-auto">
            {t("quiz.start")}
          </Button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 mb-4">
            <p className="text-xs text-muted-foreground shrink-0">
              {finished ? t("quiz.result") : `${t("quiz.question")} ${current + 1}/${total}`}
            </p>
            <div className="flex gap-1.5 grow" aria-hidden="true">
              {quiz.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 grow rounded-full transition-colors duration-300",
                    answers[i] === undefined ? (i === current ? "bg-primary" : "bg-muted") : answers[i] === RIGHT ? "bg-success" : "bg-destructive"
                  )}
                />
              ))}
            </div>
          </div>

          {finished ? (
            <div className="text-center space-y-4">
              <h3 ref={headingRef} tabIndex={-1} className="outline-none space-y-1">
                <span className="block text-4xl font-bold text-foreground">
                  {score}/{total}
                </span>
                <span className="block text-base font-medium text-muted-foreground">
                  {t(score === total ? "quiz.perfect" : score === total - 1 ? "quiz.almost" : "quiz.retryHint")}
                </span>
              </h3>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button variant="outline" onClick={restart}>
                  <RotateCcw aria-hidden="true" /> {t("quiz.again")}
                </Button>
                <Button onClick={onFinish}>{finishLabel}</Button>
              </div>
            </div>
          ) : (
            <QuestionView
              key={`${attempt}-${current}`}
              question={quiz[current][lang]}
              order={optionOrder(lessonId, current, attempt)}
              chosen={chosen}
              onAnswer={answer}
              headingRef={headingRef}
            />
          )}

          {!finished && answered && (
            <div className="mt-4 flex justify-end">
              <Button onClick={next} className="w-full sm:w-auto">
                {t(current === total - 1 ? "quiz.seeResult" : "quiz.next")} <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

interface QuestionViewProps {
  question: Quiz[number]["es"];
  order: readonly number[];
  chosen: number | undefined;
  onAnswer: (option: number) => void;
  headingRef: React.RefObject<HTMLHeadingElement>;
}

function QuestionView({ question, order, chosen, onAnswer, headingRef }: QuestionViewProps) {
  const { t } = useLanguage();
  const answered = chosen !== undefined;

  return (
    <div>
      <h3 ref={headingRef} tabIndex={-1} className="text-base sm:text-lg font-bold text-foreground outline-none">
        {question.ask}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {order.map((option) => {
          const right = option === RIGHT;
          const picked = option === chosen;
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => onAnswer(option)}
                // Not "disabled": the button must keep the focus after answering.
                aria-disabled={answered}
                className={cn(
                  "w-full flex items-center justify-between gap-3 text-left text-sm rounded-lg border px-4 py-3 text-foreground transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  !answered && "border-border bg-background hover:border-primary/60 hover:bg-primary/5",
                  answered && right && "border-success bg-success/10",
                  answered && picked && !right && "border-destructive bg-destructive/10",
                  answered && !picked && !right && "border-border opacity-60"
                )}
              >
                <span>{question.options[option]}</span>
                {answered && right && (
                  <>
                    <Check className="w-4 h-4 shrink-0 text-success" aria-hidden="true" />
                    <span className="sr-only">{t("quiz.rightOption")}</span>
                  </>
                )}
                {answered && picked && !right && (
                  <>
                    <X className="w-4 h-4 shrink-0 text-destructive" aria-hidden="true" />
                    <span className="sr-only">{t("quiz.yourOption")}</span>
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {/* Always present, so screen readers announce the text when it appears. */}
      <div role="status" className="text-sm leading-relaxed text-muted-foreground">
        {answered && (
          <p className="mt-4">
            <span className="font-bold text-foreground">{t(chosen === RIGHT ? "quiz.right" : "quiz.wrong")}</span> {question.why}
          </p>
        )}
      </div>
    </div>
  );
}
