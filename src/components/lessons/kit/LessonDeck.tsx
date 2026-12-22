import { useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import { LessonNav } from "../LessonNav";
import { DeckContext, LessonHostContext, type DeckContextValue, type SlideIds } from "./context";
import { EASE_OUT, INK, makeTone, type Tone } from "./theme";

export interface LessonDeckProps {
  title: string;
  subtitle: string;
  /** Accent hue (0-360) and saturation (%) of the lesson. */
  hue: number;
  sat?: number;
  /** One component per slide. They read language/colors with useDeck(). */
  slides: ComponentType[];
}

const SWIPE_MIN_PX = 50;
const SWIPE_MAX_MS = 600;

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 90 : dir < 0 ? -90 : 0, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease: EASE_OUT } },
  // dir 0 = replaying the same slide: it fades in place.
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -90 : dir < 0 ? 90 : 0, scale: 0.98, transition: { duration: 0.3, ease: EASE_OUT } }),
};

/** Shared container for every animated lesson: header, slide stage, transitions and navigation. */
export function LessonDeck({ title, subtitle, hue, sat = 70, slides }: LessonDeckProps) {
  const { lang, t } = useLanguage();
  const { initialStep = 0, onStepChange, finish } = useContext(LessonHostContext);
  const en = lang === "en";
  const reduced = useReducedMotion() ?? false;
  const tone = useMemo(() => makeTone(hue, sat), [hue, sat]);
  const total = slides.length;

  // [current step, direction of the last move] so exit/enter slide the right way.
  const [[step, dir], setState] = useState<[number, number]>(() => [initialStep > 0 && initialStep < total ? initialStep : 0, 0]);
  // Mounting the slide again plays its animations from the start.
  const [replays, setReplays] = useState(0);
  const replay = useCallback(() => {
    setState(([current]) => [current, 0]);
    setReplays((n) => n + 1);
  }, []);
  useEffect(() => onStepChange?.(step, step === total - 1), [onStepChange, step, total]);

  const goTo = useCallback(
    (next: number) =>
      setState(([current]) => {
        const clamped = Math.max(0, Math.min(total - 1, next));
        return clamped === current ? [current, 0] : [clamped, Math.sign(clamped - current)];
      }),
    [total]
  );

  // Keyboard: ← → change slides, R replays. Ignored with modifier keys, in form controls and in
  // parts of the page that keep the keys for themselves (data-own-keys).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (target instanceof Element && target.closest("[data-own-keys]")) return;
      if (e.key === "ArrowRight") setState(([s]) => (s < total - 1 ? [s + 1, 1] : [s, 0]));
      else if (e.key === "ArrowLeft") setState(([s]) => (s > 0 ? [s - 1, -1] : [s, 0]));
      else if (e.key.toLowerCase() === "r" && !e.repeat) replay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total, replay]);

  // Touch swipe. When the canvas is horizontally scrollable (narrow phones), a swipe only
  // changes slide once the canvas is already scrolled to that edge.
  const canvasRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; t: number; scroll: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, t: Date.now(), scroll: canvasRef.current?.scrollLeft ?? 0 };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dy) > Math.abs(dx) * 0.7 || Date.now() - start.t > SWIPE_MAX_MS) return;
    const el = canvasRef.current;
    if (el) {
      const max = el.scrollWidth - el.clientWidth;
      if (max > 2 && ((dx < 0 && start.scroll < max - 2) || (dx > 0 && start.scroll > 2))) return;
    }
    goTo(step + (dx < 0 ? 1 : -1));
  };

  const Slide = slides[step];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
            <p className="text-muted-foreground text-lg md:text-xl">{subtitle}</p>
          </div>

          <div ref={canvasRef} className="lesson-canvas" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="lesson-stage">
              <AnimatePresence custom={dir}>
                <m.svg
                  key={`${step}-${replays}`}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  viewBox="0 0 800 500"
                  className="lesson-slide"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <SlideScope en={en} tone={tone} reduced={reduced}>
                    <Slide />
                  </SlideScope>
                </m.svg>
              </AnimatePresence>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {en ? `Step ${step + 1} of ${total}` : `Paso ${step + 1} de ${total}`}
          </p>
          <LessonNav step={step} maxSteps={total} setStep={goTo} finish={finish} />
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground !mt-4">
            {!reduced && (
              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md hover:text-foreground hover:bg-secondary/60 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> {t("btn.replay")}
              </button>
            )}
            {step === total - 1 && finish?.hint ? (
              <p role="status" className="text-sm text-center">
                {finish.hint}
              </p>
            ) : (
              <span className="hidden md:inline">{t("learn.keysTip")}</span>
            )}
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

/** Provides per-slide ids and draws the shared defs + living backdrop behind each slide. */
function SlideScope({ en, tone, reduced, children }: { en: boolean; tone: Tone; reduced: boolean; children: ReactNode }) {
  const prefix = "s" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids: SlideIds = useMemo(
    () => ({
      glow: `${prefix}-glow`,
      glowLg: `${prefix}-glowlg`,
      grad: `${prefix}-grad`,
      halo: `${prefix}-halo`,
      grid: `${prefix}-grid`,
    }),
    [prefix]
  );
  const value: DeckContextValue = useMemo(() => ({ en, tone, reduced, ids }), [en, tone, reduced, ids]);

  return (
    <DeckContext.Provider value={value}>
      <defs>
        <filter id={ids.glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={ids.glowLg} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={ids.grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone(70)} />
          <stop offset="100%" stopColor={tone(56, 1, 30)} />
        </linearGradient>
        <radialGradient id={ids.halo}>
          <stop offset="0%" stopColor={tone(50, 0.28)} />
          <stop offset="100%" stopColor={tone(50, 0)} />
        </radialGradient>
        <pattern id={ids.grid} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.9" fill="hsla(0,0%,100%,0.07)" />
        </pattern>
      </defs>

      {/* Living backdrop: dark base, dot grid and two slowly drifting halos of the accent color. */}
      <rect width="800" height="500" rx="16" fill={INK.bg} />
      <rect width="800" height="500" rx="16" fill={`url(#${ids.grid})`} />
      <m.circle
        r="260"
        fill={`url(#${ids.halo})`}
        initial={{ cx: 140, cy: 90 }}
        animate={reduced ? undefined : { cx: [140, 220, 140], cy: [90, 140, 90] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.circle
        r="240"
        fill={`url(#${ids.halo})`}
        initial={{ cx: 680, cy: 430 }}
        animate={reduced ? undefined : { cx: [680, 590, 680], cy: [430, 380, 430] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      {children}
    </DeckContext.Provider>
  );
}
