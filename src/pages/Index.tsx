import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RoadmapPhase } from "@/components/RoadmapPhase";
import { RoadmapConnector } from "@/components/RoadmapConnector";
import { FloatingParticles } from "@/components/FloatingParticles";
import BrainVector from "@/components/BrainVector";
import { SettingsToggles } from "@/components/SettingsToggles";
import { getPhases, findConcept, subPhaseKey } from "@/data/roadmap";
import { useProgress, getLastPosition, setLastPosition, type Progress } from "@/hooks/useProgress";
import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";
import { Sparkles, Trophy, Linkedin, Youtube } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/PageTransition";
import { ScrollToggleButton } from "@/components/ScrollToggleButton";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { href: "https://x.com/iaconluis", label: "X", Icon: XIcon },
  { href: "https://www.linkedin.com/in/luisgm117/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.youtube.com/@iaconluis", label: "YouTube", Icon: Youtube },
];

/** setTimeout that is cleared automatically when the component unmounts. */
function useTimeouts() {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const set = timers.current;
    return () => set.forEach(clearTimeout);
  }, []);
  return useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  }, []);
}

/**
 * Parallax for the hero. Writes styles directly to the DOM instead of setting React state,
 * so scrolling never re-renders the page. Elements opt in with data-parallax="<speed>";
 * data-parallax-fade also scales and fades the element out.
 */
function useHeroParallax(containerRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;
    const elements = Array.from(container.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;

    const apply = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.5) return; // hero is off-screen, nothing to update
      for (const el of elements) {
        const speed = Number(el.dataset.parallax) || 0;
        if (el.dataset.parallaxFade !== undefined) {
          el.style.transform = `translateY(${y * speed}px) scale(${Math.max(0.5, 1 - y * 0.0003)})`;
          el.style.opacity = String(Math.max(0, 1 - y * 0.002));
        } else {
          el.style.transform = `translateY(${y * speed}px)`;
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [containerRef]);
}

/** Hero title with a typewriter effect. Isolated so its frequent updates only re-render itself. */
function TypingTitle({ line1, line2 }: { line1: string; line2: string }) {
  const total = line1.length + 1 + line2.length;
  const [chars, setChars] = useState(() => (prefersReducedMotion() ? total : 0));
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setChars(prefersReducedMotion() ? total : 0);
    setDeleting(false);
  }, [line1, line2, total]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      timeout = chars < total ? setTimeout(() => setChars(chars + 1), 60) : setTimeout(() => setDeleting(true), 3000);
    } else {
      timeout = chars > 0 ? setTimeout(() => setChars(chars - 1), 30) : setTimeout(() => setDeleting(false), 500);
    }
    return () => clearTimeout(timeout);
  }, [chars, deleting, total]);

  const line1Chars = Math.min(chars, line1.length);
  const line2Chars = Math.max(0, chars - line1.length - 1); // -1 for the line break
  const caret = <span className="inline-block w-[3px] h-[1em] bg-primary align-middle animate-pulse ml-0.5" />;

  return (
    // Screen readers and search engines get the full title, not the animated fragments.
    <h1
      aria-label={`${line1} ${line2}`}
      className="text-4xl md:text-6xl font-bold text-foreground leading-tight animate-fade-in-up opacity-0 [animation-delay:0.2s]"
    >
      <span aria-hidden="true">
        {line1.slice(0, line1Chars)}
        {chars <= line1.length && caret}
        <br />
        <span className="text-primary dark:drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
          {line2.slice(0, line2Chars)}
          {chars > line1.length && caret}
        </span>
      </span>
    </h1>
  );
}

/** Animates a number towards `target` (counting up only; drops are instant). */
function useCountUp(target: number, duration = 1100) {
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);
  useEffect(() => {
    const from = valueRef.current;
    if (from === target) return;
    if (target < from || prefersReducedMotion()) {
      valueRef.current = target;
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (target - from) * eased);
      valueRef.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

const MILESTONES = [0, 25, 50, 75, 100];
const SPARK_COLORS = ["hsl(25, 100%, 55%)", "hsl(35, 100%, 60%)", "hsl(45, 100%, 65%)", "hsl(15, 100%, 50%)"];

interface ProgressBurst {
  id: number;
  delta: number;
  crossed: number[];
}

function HeroProgress({
  progress,
  pulse,
  label,
  barRef,
}: {
  progress: Progress;
  pulse: boolean;
  label: string;
  barRef: React.RefObject<HTMLDivElement>;
}) {
  const shownCompleted = useCountUp(progress.completed);
  const shownPercentage = useCountUp(progress.percentage);
  const trackRef = useRef<HTMLDivElement>(null);

  // Detect each increase: how much it went up and which milestones it crossed.
  const [burst, setBurst] = useState<ProgressBurst | null>(null);
  const prevRef = useRef(progress);
  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = progress;
    if (progress.completed <= prev.completed) return;
    setBurst({
      id: Date.now(),
      delta: progress.completed - prev.completed,
      crossed: MILESTONES.filter((m) => m > 0 && prev.percentage < m && progress.percentage >= m),
    });
  }, [progress]);

  // Sparks from the tip of the bar once it has grown; a bigger burst on milestones.
  useEffect(() => {
    if (!burst) return;
    const sparks = setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;
      const r = track.getBoundingClientRect();
      const origin = {
        x: (r.left + (r.width * progress.percentage) / 100) / window.innerWidth,
        y: (r.top + r.height / 2) / window.innerHeight,
      };
      const big = burst.crossed.length > 0;
      confetti({
        particleCount: big ? 160 : 70,
        spread: big ? 140 : 75,
        startVelocity: big ? 45 : 32,
        scalar: big ? 1 : 0.75,
        ticks: 140,
        origin,
        colors: SPARK_COLORS,
        disableForReducedMotion: true,
      });
    }, 800);
    const clear = setTimeout(() => setBurst(null), 2000);
    return () => {
      clearTimeout(sparks);
      clearTimeout(clear);
    };
  }, [burst]); // eslint-disable-line react-hooks/exhaustive-deps

  const celebrating = burst !== null;

  return (
    <div ref={barRef} className="max-w-3xl mx-auto mt-12 animate-scale-in opacity-0 [animation-delay:0.6s]">
      {/* Inner wrapper: the entrance animation above owns `transform`, so the pulse scale lives here. */}
      <div className={cn("transition-transform duration-500", pulse && "scale-105")}>
        <div className="flex items-center justify-between mb-5">
          <span className="text-xl font-bold text-foreground">{label}</span>
          <div className="relative flex items-center gap-3">
            {progress.percentage === 100 && <Trophy className="w-7 h-7 text-primary animate-pulse" />}
            <span
              className={cn(
                "text-2xl font-mono font-bold text-primary transition-all duration-700 tabular-nums",
                pulse && "scale-125 text-chart-2 drop-shadow-[0_0_12px_hsl(var(--primary)/0.8)]"
              )}
            >
              {shownCompleted}/{progress.total}
            </span>
            {/* Floating "+1" */}
            {burst && (
              <span
                key={burst.id}
                aria-hidden="true"
                className="absolute -top-7 right-0 text-2xl font-black text-primary pointer-events-none drop-shadow-[0_0_10px_hsl(var(--primary)/0.9)]"
                style={{ animation: "progressFloatUp 1.6s ease-out forwards" }}
              >
                +{burst.delta}
              </span>
            )}
          </div>
        </div>

        <div
          className="relative"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.percentage}
          aria-label={label}
        >
          {/* Glow effect behind */}
          <div
            className={cn(
              "absolute inset-0 rounded-2xl blur-2xl transition-all duration-700",
              pulse ? "opacity-100 scale-y-[2.2]" : "opacity-60 scale-y-150"
            )}
            style={{
              background: `linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--chart-2)) ${shownPercentage}%, transparent ${shownPercentage}%)`,
            }}
          />

          {/* Ripples expanding around the bar */}
          {burst && (
            <div key={burst.id} aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div
                className="absolute inset-0 rounded-2xl border-2 border-primary"
                style={{ animation: "progressRipple 1s ease-out 0.2s both" }}
              />
              <div
                className="absolute inset-0 rounded-2xl border-2 border-chart-2"
                style={{ animation: "progressRipple 1s ease-out 0.55s both" }}
              />
            </div>
          )}

          {/* Main progress bar */}
          <div
            ref={trackRef}
            className={cn(
              "relative bg-secondary/60 rounded-2xl h-10 border-2 overflow-hidden backdrop-blur-sm shadow-lg transition-all duration-500",
              pulse ? "border-primary shadow-2xl shadow-primary/50" : "border-primary/20"
            )}
          >
            <div
              className="h-full rounded-2xl relative overflow-hidden"
              style={{
                width: `${progress.percentage}%`,
                // Grows with a springy overshoot while celebrating.
                transition: celebrating
                  ? "width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.5s"
                  : "width 0.7s ease-out, box-shadow 0.5s",
                boxShadow: pulse ? "0 0 24px hsl(var(--primary)), inset 0 0 12px rgba(255,255,255,0.35)" : "none",
                background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--chart-2)), hsl(var(--primary)))",
                backgroundSize: "200% 100%",
                animation: "gradientShift 3s ease infinite",
              }}
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                style={{ animation: "shimmer 2s infinite" }}
              />
              {/* Bright flash sweeping along the bar */}
              {burst && (
                <div
                  key={burst.id}
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                  style={{ animation: "progressFlash 0.9s ease-out 0.35s both" }}
                />
              )}
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={cn(
                "text-base font-black text-foreground drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] tracking-wide transition-all duration-700 tabular-nums",
                pulse && "text-xl"
              )}
            >
              {shownPercentage}%
            </span>
          </div>
        </div>

        {/* Milestone markers */}
        <div className="flex justify-between mt-2 px-1" aria-hidden="true">
          {MILESTONES.map((milestone) => {
            const justReached = burst?.crossed.includes(milestone);
            return (
              <div
                key={milestone}
                className={cn(
                  "text-xs font-mono transition-colors",
                  shownPercentage >= milestone ? "text-primary" : "text-muted-foreground",
                  justReached && "font-bold text-chart-2"
                )}
                style={justReached ? { animation: "progressMilestone 1s ease-out 0.8s both" } : undefined}
              >
                {milestone}%
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const Index = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleItem, isCompleted, getPhaseProgress, totalProgress } = useProgress();
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const phases = getPhases(lang);
  const schedule = useTimeouts();
  const heroRef = useRef<HTMLElement>(null);
  useHeroParallax(heroRef);

  useEffect(() => {
    document.title = t("meta.title");
  }, [t]);

  // Where the user left off: read once on mount.
  const [initialPosition] = useState(getLastPosition);
  const [forcedSubPhase, setForcedSubPhase] = useState<string | null>(null);
  const lastSubPhase = forcedSubPhase ?? initialPosition.subPhaseKey;
  // Expanded phase, identified by its phaseNumber. Defaults to the first phase.
  const [expandedPhase, setExpandedPhase] = useState<number | null>(
    initialPosition.phaseNumber ?? phases[0]?.phaseNumber ?? null
  );

  const autoCompleteId = (location.state as { autoCompleteId?: string } | null)?.autoCompleteId;

  // On mount, scroll to where the user left off (unless we're returning from a lesson,
  // which has its own flow below).
  useEffect(() => {
    if (autoCompleteId || initialPosition.phaseNumber === null) return;
    const phaseNumber = initialPosition.phaseNumber;
    schedule(() => {
      document.getElementById(`phase-${phaseNumber}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1200);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const overallProgress = useMemo(() => totalProgress(phases), [totalProgress, phases]);

  // While the completion animation runs, the hero bar keeps showing the old value
  // (heldProgress) until the page has scrolled up to it, then it animates to the new one.
  const [heldProgress, setHeldProgress] = useState<Progress | null>(null);
  const displayedProgress = heldProgress ?? overallProgress;
  const [progressPulse, setProgressPulse] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Celebrate reaching 100%.
  const prevPercentage = useRef(displayedProgress.percentage);
  useEffect(() => {
    if (displayedProgress.percentage === 100 && prevPercentage.current !== 100) {
      const end = Date.now() + 3000;
      const frame = () => {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, disableForReducedMotion: true });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, disableForReducedMotion: true });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
    prevPercentage.current = displayedProgress.percentage;
  }, [displayedProgress.percentage]);

  const fireSubPhaseConfetti = useCallback((key: string) => {
    const el = document.querySelector(`[data-subphase="${key}"]`);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    confetti({
      particleCount: 80,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ["hsl(25, 100%, 50%)", "hsl(35, 100%, 55%)", "hsl(15, 100%, 45%)"],
      disableForReducedMotion: true,
    });
  }, []);

  const handleToggleItem = useCallback(
    (id: string) => {
      const found = findConcept(phases, id);
      if (!found) return;
      const wasCompleted = isCompleted(id);
      if (wasCompleted) {
        // Unchecking: update right away, no animation.
        toggleItem(id);
        return;
      }

      const { phase, subPhase, subIndex } = found;
      const key = subPhaseKey(phase.phaseNumber, subIndex);
      setLastPosition(phase.phaseNumber, key);

      // State hasn't updated yet, so count the item being checked as done.
      const done = (conceptId: string) => conceptId === id || isCompleted(conceptId);
      const subPhaseComplete = subPhase.concepts.every((c) => done(c.id));
      const phaseComplete = phase.subPhases.every((sp) => sp.concepts.every((c) => done(c.id)));

      // Freeze the hero bar at the old value, then record the completion.
      setHeldProgress(overallProgress);
      toggleItem(id);

      // 1. Scroll up to the progress bar under the brain.
      schedule(() => progressBarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 400);

      // 2. Once there, let the bar grow to the new value with a pulse.
      schedule(() => {
        setHeldProgress(null);
        setProgressPulse(true);
      }, 1400);

      // 3. Go back to where the user was in the roadmap.
      schedule(() => {
        setProgressPulse(false);
        const target =
          document.querySelector(`[data-subphase="${key}"]`) ?? document.getElementById(`phase-${phase.phaseNumber}`);
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 3200);

      // 4. Celebrate a finished sub-phase, then open the next phase if this one is done.
      if (subPhaseComplete) schedule(() => fireSubPhaseConfetti(key), 4200);
      if (phaseComplete) {
        const next = phases[phases.findIndex((p) => p.phaseNumber === phase.phaseNumber) + 1];
        if (next) schedule(() => setExpandedPhase(next.phaseNumber), 5200);
      }
    },
    [phases, isCompleted, toggleItem, schedule, fireSubPhaseConfetti, overallProgress]
  );

  // Auto-complete the concept when returning from its lesson ("Mark as completed").
  useEffect(() => {
    if (!autoCompleteId) return;
    const id = autoCompleteId;
    // Clear the state so it doesn't re-trigger on refresh / back navigation.
    navigate("/", { replace: true, state: {} });

    const found = findConcept(phases, id);
    if (!found) return;
    const key = subPhaseKey(found.phase.phaseNumber, found.subIndex);
    setExpandedPhase(found.phase.phaseNumber);
    setForcedSubPhase(key);

    // Wait for the phase and sub-phase to expand before scrolling and checking.
    let attempts = 0;
    const tryFind = () => {
      attempts++;
      const subEl = document.querySelector(`[data-subphase="${key}"]`);
      if (subEl?.getAttribute("data-expanded") === "true") {
        subEl.scrollIntoView({ behavior: "smooth", block: "center" });
        schedule(() => {
          if (!isCompleted(id)) handleToggleItem(id);
          setForcedSubPhase(null);
        }, 900);
      } else if (attempts < 24) {
        schedule(tryFind, 200);
      } else {
        setForcedSubPhase(null);
      }
    };
    schedule(tryFind, 600);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const activePhaseNumber = useMemo(() => {
    for (const phase of phases) {
      const p = getPhaseProgress(phase);
      if (p.completed > 0 && p.completed < p.total) return phase.phaseNumber;
    }
    return expandedPhase;
  }, [phases, getPhaseProgress, expandedPhase]);

  return (
    <>
      <ScrollToggleButton activePhaseNumber={activePhaseNumber} />
      <SettingsToggles />
      <PageTransition>
        <div className="min-h-screen bg-background">
          {/* Hero Section */}
          <header ref={heroRef} className="relative overflow-hidden">
            {/* Social Links - Top */}
            <div className="absolute top-6 right-6 z-10 flex items-center gap-4">
              {socialLinks.map(({ href, label, Icon }, i) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-primary hover:text-primary/70 transition-colors animate-float"
                  style={{ animationDelay: `${i}s` }}
                >
                  <Icon className="w-8 h-8" />
                </a>
              ))}
            </div>
            <div data-parallax="0.15" className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-2/10" />
            <div data-parallax="0.1" className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.1),transparent_50%)]" />
            <FloatingParticles count={25} />

            <div className="relative container mx-auto px-4 py-16 md:py-24">
              <div className="text-center max-w-5xl mx-auto">
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent border border-accent-foreground/20 mb-6 opacity-0"
                  style={{ animation: "fade-in 0.6s ease-out 0.1s forwards, spinPause 6s ease-in-out 1s infinite" }}
                >
                  <Sparkles className="w-4 h-4 text-accent-foreground" />
                  <span className="text-sm font-medium text-accent-foreground">{t("hero.badge")}</span>
                </div>

                <div data-parallax="0.08" className="h-[5.5rem] md:h-[9rem] mb-6">
                  <TypingTitle line1={t("hero.title1")} line2={t("hero.title2")} />
                </div>

                {/* Outer layer: parallax/fade on scroll. Inner layer: entrance animation.
                    They must be separate elements or the animation overrides the scroll styles. */}
                <div data-parallax="0.2" data-parallax-fade className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[26rem] xl:h-[26rem] mx-auto mb-8">
                  <div className="w-full h-full animate-fade-in opacity-0 [animation-delay:0.4s]">
                    {/* Glows and swells while the progress bar celebrates. */}
                    <div
                      className={cn(
                        "w-full h-full transition-all duration-700",
                        progressPulse
                          ? "scale-110 drop-shadow-[0_0_90px_hsl(var(--primary)/0.95)]"
                          : "drop-shadow-[0_0_40px_hsl(var(--primary)/0.6)]"
                      )}
                    >
                      <BrainVector className="w-full h-full" />
                    </div>
                  </div>
                </div>

                <HeroProgress progress={displayedProgress} pulse={progressPulse} label={t("hero.progress")} barRef={progressBarRef} />
              </div>
            </div>
          </header>

          {/* Roadmap Section */}
          <main className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-5xl mx-auto">
              <div className="mb-14 text-center">
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary mb-3">
                  {t("roadmap.badge")}
                </span>
                <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-3">{t("roadmap.title")}</h2>
                <p className="text-muted-foreground md:text-lg max-w-xl mx-auto">{t("roadmap.subtitle")}</p>
              </div>

              <div className="relative">
                {phases.map((phase, idx) => {
                  const phaseProgress = getPhaseProgress(phase);
                  const phaseCompleted = phaseProgress.completed === phaseProgress.total;
                  const isLast = idx === phases.length - 1;
                  const nextPhaseHasProgress = !isLast && getPhaseProgress(phases[idx + 1]).completed > 0;
                  const isEven = idx % 2 === 0;

                  return (
                    <div key={phase.phaseNumber}>
                      {/* Phase card — alternating alignment on desktop */}
                      <div className={cn("md:w-[85%] transition-all duration-500", isEven ? "md:mr-auto" : "md:ml-auto")}>
                        <RoadmapPhase
                          {...phase}
                          progress={phaseProgress}
                          isCompleted={isCompleted}
                          toggleItem={handleToggleItem}
                          lastSubPhase={lastSubPhase}
                          isExpanded={expandedPhase === phase.phaseNumber}
                          onToggle={() =>
                            setExpandedPhase((current) => (current === phase.phaseNumber ? null : phase.phaseNumber))
                          }
                        />
                      </div>
                      {!isLast && (
                        <RoadmapConnector
                          isCompleted={phaseCompleted}
                          isNextActive={phaseCompleted || nextPhaseHasProgress}
                          direction={isEven ? "left-to-right" : "right-to-left"}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer
            className={cn(
              "relative border-t overflow-hidden backdrop-blur-md",
              isLight ? "bg-[hsl(0,0%,2%)] border-[hsl(0,0%,10%)]" : "border-border/30 bg-card/50"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

            <div className="relative container mx-auto px-4 py-10">
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center gap-4">
                  {socialLinks.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={cn(
                        "group/social relative w-12 h-12 rounded-lg flex items-center justify-center",
                        "transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]",
                        "hover:text-primary hover:border-primary/40 hover:bg-primary/10 hover:scale-110",
                        "hover:shadow-[0_0_20px_hsl(var(--primary)/0.2)]",
                        isLight
                          ? "border border-[hsl(0,0%,22%)] bg-[hsl(0,0%,10%)] text-[hsl(0,0%,90%)]"
                          : "border border-border/40 bg-secondary/40 text-muted-foreground"
                      )}
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 max-w-[200px] mx-auto">
                  <div className={cn("flex-1 h-px bg-gradient-to-r from-transparent", isLight ? "to-[hsl(0,0%,25%)]" : "to-border/50")} />
                  <div className={cn("w-1 h-1 rounded-full", isLight ? "bg-[hsl(0,0%,35%)]" : "bg-border/60")} />
                  <div className={cn("flex-1 h-px bg-gradient-to-l from-transparent", isLight ? "to-[hsl(0,0%,25%)]" : "to-border/50")} />
                </div>

                <p className={cn("text-sm tracking-wide", isLight ? "text-[hsl(0,0%,75%)]" : "text-muted-foreground/60")}>
                  {t("footer.tagline")}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </PageTransition>
    </>
  );
};

export default Index;
