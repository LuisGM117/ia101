import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RoadmapPhase } from "@/components/RoadmapPhase";
import { RoadmapConnector } from "@/components/RoadmapConnector";
import { FloatingParticles } from "@/components/FloatingParticles";
import BrainVector from "@/components/BrainVector";
import { roadmapPhases } from "@/data/roadmapData";
import { roadmapPhasesEN } from "@/data/roadmapDataEN";
import { useProgress } from "@/hooks/useProgress";
import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";
import { Sparkles, Trophy, Linkedin, Youtube } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/PageTransition";
import { ScrollToggleButton } from "@/components/ScrollToggleButton";

const Index = () => {
  const location = useLocation();
  const navNavigate = useNavigate();
  const { toggleItem, isCompleted, getPhaseProgress, totalProgress, getLastCompletedPhase, getLastCompletedSubPhase } = useProgress();
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const phases = lang === "en" ? roadmapPhasesEN : roadmapPhases;
  const scrollYRef = useRef(0);
  const [, forceScrollUpdate] = useState(0);

  // Throttled scroll — update ref always, but re-render max ~15fps for parallax
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          forceScrollUpdate(scrollYRef.current);
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollY = scrollYRef.current;

  // Typing effect for hero title
  const title1 = t("hero.title1");
  const title2 = t("hero.title2");
  const fullText = `${title1}\n${title2}`;
  const [displayedChars, setDisplayedChars] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setDisplayedChars(0);
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const total = fullText.length;
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting) {
      if (displayedChars < total) {
        timeout = setTimeout(() => setDisplayedChars(displayedChars + 1), 60);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 3000);
      }
    } else {
      if (displayedChars > 0) {
        timeout = setTimeout(() => setDisplayedChars(displayedChars - 1), 30);
      } else {
        timeout = setTimeout(() => setIsDeleting(false), 500);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayedChars, isDeleting, fullText]);

  const line1Chars = Math.min(displayedChars, title1.length);
  const line2Chars = Math.max(0, displayedChars - title1.length - 1); // -1 for \n

  // Removed duplicate scroll listener — now handled above
  const lastSubPhase = getLastCompletedSubPhase();
  const lastPhase = getLastCompletedPhase();
  // expandedPhase uses phaseNumber - 1 as its key
  const targetExpandedPhase = lastPhase !== null ? lastPhase - 1 : null;
  const [expandedPhase, setExpandedPhase] = useState<number | null>(targetExpandedPhase ?? 0);

  // On mount, delay scroll to active phase so user sees the transition
  useEffect(() => {
    const state = location.state as { autoCompleteId?: string } | null;
    // Skip auto-scroll if we're about to auto-complete (that effect handles its own scroll)
    if (state?.autoCompleteId) return;

    if (lastPhase !== null && lastPhase > 0) {
      const timer = setTimeout(() => {
        setExpandedPhase(lastPhase - 1);
        // After phase expands, scroll to it
        setTimeout(() => {
          const phaseEl = document.getElementById(`phase-${lastPhase}`);
          if (phaseEl) {
            phaseEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 500);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const overallProgress = useMemo(() => totalProgress(phases), [totalProgress, phases]);
  const prevPercentage = useRef(overallProgress.percentage);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [progressPulse, setProgressPulse] = useState(false);
  const scrollBackTargetRef = useRef<string | null>(null);

  // Displayed progress lags behind actual progress for animation
  const [displayedProgress, setDisplayedProgress] = useState(overallProgress);
  const animatingRef = useRef(false);

  // Sync displayed progress on mount / when not animating
  useEffect(() => {
    if (!animatingRef.current) {
      setDisplayedProgress(overallProgress);
    }
  }, []); // only on mount

  const fireSubPhaseConfetti = useCallback((phaseNum: number, subIdx: number) => {
    const el = document.querySelector(`[data-subphase="${phaseNum}-${subIdx}"]`);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x, y },
      colors: ['hsl(25, 100%, 50%)', 'hsl(35, 100%, 55%)', 'hsl(15, 100%, 45%)'],
    });
  }, []);

  const handleToggleItem = useCallback((id: string) => {
    const wasCompleted = isCompleted(id);
    
    if (wasCompleted) {
      // Unchecking — update immediately, no animation
      toggleItem(id);
      // Sync displayed progress after state update
      setTimeout(() => {
        const newProgress = totalProgress(phases);
        setDisplayedProgress(newProgress);
      }, 50);
      return;
    }

    // Freeze displayed progress before toggling
    const frozenProgress = { ...displayedProgress };
    setDisplayedProgress(frozenProgress);
    animatingRef.current = true;

    // Toggle the item (actual progress updates)
    toggleItem(id);

    // Parse id for phase info
    const [phaseNumStr, subIdxStr] = id.split('-');
    const phaseNum = parseInt(phaseNumStr);
    const subIdx = parseInt(subIdxStr);
    scrollBackTargetRef.current = `phase-${phaseNum}`;

    // Check if sub-phase will be complete
    const phase = phases.find(p => p.phaseNumber === phaseNum);
    let subPhaseWillComplete = false;
    let phaseWillComplete = false;

    if (phase) {
      const subPhase = phase.subPhases[subIdx];
      if (subPhase) {
        subPhaseWillComplete = subPhase.concepts.every((_, ci) => {
          const cid = `${phaseNum}-${subIdx}-${ci}`;
          return cid === id || isCompleted(cid);
        });
      }
      phaseWillComplete = phase.subPhases.every((sub, si) =>
        sub.concepts.every((_, ci) => {
          const cid = `${phaseNum}-${si}-${ci}`;
          return cid === id || isCompleted(cid);
        })
      );
    }

    // Step 1: Scroll to progress bar
    setTimeout(() => {
      progressBarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);

    // Compute new progress manually (state hasn't updated yet)
    const newCompleted = frozenProgress.completed + 1;
    const newPercentage = frozenProgress.total > 0 ? Math.round((newCompleted / frozenProgress.total) * 100) : 0;
    const newProgress = { completed: newCompleted, total: frozenProgress.total, percentage: newPercentage };

    // Step 2: After arriving, animate the progress increase
    setTimeout(() => {
      setProgressPulse(true);
      setDisplayedProgress(newProgress);
    }, 900);

    // Step 3: Remove pulse, scroll back
    setTimeout(() => {
      setProgressPulse(false);
      animatingRef.current = false;

      if (phaseWillComplete) {
        const currentIdx = phases.findIndex(p => p.phaseNumber === phaseNum);
        const nextPhaseIdx = currentIdx + 1;
        if (nextPhaseIdx < phases.length) {
          setExpandedPhase(phases[nextPhaseIdx].phaseNumber - 1);
          // Fire confetti from sub-phase card after scroll
          if (subPhaseWillComplete) {
            setTimeout(() => fireSubPhaseConfetti(phaseNum, subIdx), 800);
          }
          return;
        }
      }

      // Scroll back to phase
      const target = document.getElementById(scrollBackTargetRef.current || '');
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Fire confetti from sub-phase card after scroll-back completes
      if (subPhaseWillComplete) {
        setTimeout(() => fireSubPhaseConfetti(phaseNum, subIdx), 800);
      }
    }, 2200);
  }, [isCompleted, toggleItem, displayedProgress, totalProgress, phases]);

  // Auto-complete item when returning from a lesson
  useEffect(() => {
    const state = location.state as { autoCompleteId?: string } | null;
    if (state?.autoCompleteId) {
      const id = state.autoCompleteId;
      // Clear the state so it doesn't re-trigger
      navNavigate("/", { replace: true, state: {} });

      // Parse phase/sub to expand the correct phase first
      const [phaseNumStr, subIdxStr] = id.split('-');
      const phaseNum = parseInt(phaseNumStr);
      // expandedPhase uses phaseNumber - 1 as key
      setExpandedPhase(phaseNum - 1);

      // Wait for phase to expand and render
      const expandAndScroll = () => {
        const maxAttempts = 20;
        let attempts = 0;
        const tryFind = () => {
          attempts++;
          const subEl = document.querySelector(`[data-subphase="${phaseNumStr}-${subIdxStr}"]`);
          if (subEl) {
            // Check if SubPhaseCard is collapsed by checking content overflow area height
            const overflowDiv = subEl.querySelector('.overflow-hidden');
            const isExpanded = overflowDiv && overflowDiv.scrollHeight > 10;
            if (!isExpanded) {
              const headerBtn = subEl.querySelector('button');
              if (headerBtn) {
                headerBtn.click();
              }
            }
            // Wait for subphase to expand, then scroll and toggle
            setTimeout(() => {
              subEl.scrollIntoView({ behavior: "smooth", block: "center" });
              setTimeout(() => {
                handleToggleItem(id);
              }, 800);
            }, 500);
          } else if (attempts < maxAttempts) {
            setTimeout(tryFind, 200);
          }
        };
        tryFind();
      };

      setTimeout(expandAndScroll, 600);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (overallProgress.percentage === 100 && prevPercentage.current !== 100) {
      const duration = 3000;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 } });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
    prevPercentage.current = overallProgress.percentage;
  }, [overallProgress.percentage]);

  // Use displayedProgress for rendering
  const shownProgress = displayedProgress;

  return (
    <>
    <ScrollToggleButton activePhaseNumber={
      (() => {
        for (const phase of phases) {
          const p = getPhaseProgress(phase);
          if (p.completed > 0 && p.completed < p.total) return phase.phaseNumber;
        }
        return expandedPhase !== null ? expandedPhase + 1 : null;
      })()
    } />
    <PageTransition>
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Social Links - Top */}
        <div className="absolute top-6 right-6 z-10 flex items-center gap-4">
          <a href="https://x.com/iaconluis" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 transition-colors animate-float">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/luisgm117/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 transition-colors animate-float [animation-delay:1s]">
            <Linkedin className="w-8 h-8" />
          </a>
          <a href="https://www.youtube.com/@iaconluis" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/70 transition-colors animate-float [animation-delay:2s]">
            <Youtube className="w-8 h-8" />
          </a>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-2/10" style={{ transform: `translateY(${scrollY * 0.15}px)` }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.1),transparent_50%)]" style={{ transform: `translateY(${scrollY * 0.1}px)` }} />
        <FloatingParticles count={25} />
        
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent border border-accent-foreground/20 mb-6 animate-fade-in opacity-0 [animation-delay:0.1s]"
              style={{ animation: 'fade-in 0.6s ease-out forwards, spinPause 6s ease-in-out 1s infinite' }}
            >
              <Sparkles className="w-4 h-4 text-accent-foreground" />
              <span className="text-sm font-medium text-accent-foreground">
                {t("hero.badge")}
              </span>
            </div>
            
            <div className="h-[5.5rem] md:h-[9rem] mb-6" style={{ transform: `translateY(${scrollY * 0.08}px)` }}>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight animate-fade-in-up opacity-0 [animation-delay:0.2s]">
                {title1.slice(0, line1Chars)}
                {displayedChars <= title1.length && <span className="inline-block w-[3px] h-[1em] bg-primary align-middle animate-pulse ml-0.5" />}
                <br />
                <span className="text-primary dark:drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                  {title2.slice(0, line2Chars)}
                  {displayedChars > title1.length && <span className="inline-block w-[3px] h-[1em] bg-primary align-middle animate-pulse ml-0.5" />}
                </span>
              </h1>
            </div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto mb-8 animate-fade-in opacity-0 [animation-delay:0.4s]" style={{ transform: `translateY(${scrollY * 0.2}px) scale(${1 - scrollY * 0.0003})`, opacity: Math.max(0, 1 - scrollY * 0.002) }}>
              <BrainVector className="w-full h-full drop-shadow-[0_0_40px_hsl(var(--primary)/0.6)]" />
            </div>

            {/* Enhanced Progress Bar */}
            <div 
              ref={progressBarRef}
              className={cn(
                "max-w-2xl mx-auto mt-12 animate-scale-in opacity-0 [animation-delay:0.6s] transition-all duration-500",
                progressPulse && "scale-105"
              )}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xl font-bold text-foreground">{t("hero.progress")}</span>
                <div className="flex items-center gap-3">
                  {shownProgress.percentage === 100 && (
                    <Trophy className="w-7 h-7 text-primary animate-pulse" />
                  )}
                  <span className={cn(
                    "text-2xl font-mono font-bold text-primary transition-all duration-700",
                    progressPulse && "scale-125 text-chart-2"
                  )}>
                    {shownProgress.completed}/{shownProgress.total}
                  </span>
                </div>
              </div>
              
              {/* Progress bar container with glow effect */}
              <div className="relative">
                {/* Glow effect behind */}
                <div 
                  className={cn(
                    "absolute inset-0 rounded-2xl blur-2xl transition-all duration-700 scale-y-150",
                    progressPulse ? "opacity-100" : "opacity-60"
                  )}
                  style={{
                    background: `linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--chart-2)) ${shownProgress.percentage}%, transparent ${shownProgress.percentage}%)`,
                  }}
                />
                
                {/* Main progress bar */}
                <div className={cn(
                  "relative bg-secondary/60 rounded-2xl h-10 border-2 overflow-hidden backdrop-blur-sm shadow-lg transition-all duration-500",
                  progressPulse 
                    ? "border-primary/60 shadow-xl shadow-primary/30" 
                    : "border-primary/20"
                )}>
                  <div 
                    className="h-full rounded-2xl transition-all duration-700 ease-out relative overflow-hidden"
                    style={{ 
                      width: `${shownProgress.percentage}%`,
                      background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--chart-2)), hsl(var(--primary)))',
                      backgroundSize: '200% 100%',
                      animation: 'gradientShift 3s ease infinite',
                    }}
                  >
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent" 
                      style={{ animation: 'shimmer 2s infinite' }}
                    />
                  </div>
                </div>
                
                {/* Percentage text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={cn(
                    "text-base font-black text-foreground drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] tracking-wide transition-all duration-700",
                    progressPulse && "text-lg"
                  )}>
                    {shownProgress.percentage}%
                  </span>
                </div>
              </div>
              
              {/* Milestone markers */}
              <div className="flex justify-between mt-2 px-1">
                {[0, 25, 50, 75, 100].map((milestone) => (
                  <div 
                    key={milestone} 
                    className={`text-xs font-mono transition-colors ${
                      shownProgress.percentage >= milestone 
                        ? 'text-primary' 
                        : 'text-muted-foreground'
                    }`}
                  >
                    {milestone}%
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Roadmap Section */}
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-14 text-center">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary mb-3">
              {t("roadmap.badge")}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-3">
              {t("roadmap.title")}
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              {t("roadmap.subtitle")}
            </p>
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
                  <div className={cn(
                    "md:w-[85%] transition-all duration-500",
                    isEven ? "md:mr-auto" : "md:ml-auto"
                  )}>
                    <RoadmapPhase
                      {...phase}
                      progress={phaseProgress}
                      isCompleted={isCompleted}
                      toggleItem={handleToggleItem}
                      lastSubPhase={lastSubPhase}
                      isExpanded={expandedPhase === phase.phaseNumber - 1}
                      onToggle={() =>
                        setExpandedPhase(
                          expandedPhase === phase.phaseNumber - 1
                            ? null
                            : phase.phaseNumber - 1
                        )
                      }
                    />
                  </div>
                  {!isLast && (
                    <RoadmapConnector
                      phaseNumber={phase.phaseNumber}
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
      <footer className={cn(
        "relative border-t overflow-hidden backdrop-blur-md",
        isLight
          ? "bg-[hsl(0,0%,2%)] border-[hsl(0,0%,10%)]"
          : "border-border/30 bg-card/50"
      )}>
        {/* Subtle gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

        <div className="relative container mx-auto px-4 py-10">
          <div className="text-center space-y-6">
            {/* Social icons with glow hover */}
            <div className="flex items-center justify-center gap-4">
              {[
                { href: "https://x.com/iaconluis", label: "X", icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                { href: "https://www.linkedin.com/in/luisgm117/", label: "LinkedIn", icon: <Linkedin className="w-6 h-6" /> },
                { href: "https://www.youtube.com/@iaconluis", label: "YouTube", icon: <Youtube className="w-6 h-6" /> },
              ].map((social, i) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                   className={cn(
                    "group/social relative w-12 h-12 rounded-lg flex items-center justify-center",
                    "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                    "hover:text-primary hover:border-primary/40 hover:bg-primary/10 hover:scale-110",
                    "hover:shadow-[0_0_20px_hsl(var(--primary)/0.2)]",
                    isLight
                      ? "border border-[hsl(0,0%,22%)] bg-[hsl(0,0%,10%)] text-[hsl(0,0%,90%)]"
                      : "border border-border/40 bg-secondary/40 text-muted-foreground"
                  )}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center gap-3 max-w-[200px] mx-auto">
              <div className={cn("flex-1 h-px bg-gradient-to-r from-transparent", isLight ? "to-[hsl(0,0%,25%)]" : "to-border/50")} />
              <div className={cn("w-1 h-1 rounded-full", isLight ? "bg-[hsl(0,0%,35%)]" : "bg-border/60")} />
              <div className={cn("flex-1 h-px bg-gradient-to-l from-transparent", isLight ? "to-[hsl(0,0%,25%)]" : "to-border/50")} />
            </div>

            {/* Tagline */}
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
