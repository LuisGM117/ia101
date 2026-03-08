import { useRef, useEffect, useState } from "react";
import { ChevronDown, Check, PartyPopper, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { SubPhaseCard } from "@/components/SubPhaseCard";
import { useLanguage } from "@/hooks/useLanguage";
import type { SubPhase } from "@/data/roadmapData";

interface RoadmapPhaseProps {
  phaseNumber: number;
  title: string;
  subtitle: string;
  progress: { completed: number; total: number };
  icon: string;
  subPhases: SubPhase[];
  isExpanded: boolean;
  onToggle: () => void;
  accentClass: string;
  isCompleted: (id: string) => boolean;
  toggleItem: (id: string) => void;
  lastSubPhase: string | null;
}

export function RoadmapPhase({
  phaseNumber,
  title,
  subtitle,
  icon,
  subPhases,
  isExpanded,
  onToggle,
  accentClass,
  progress,
  isCompleted,
  toggleItem,
  lastSubPhase,
}: RoadmapPhaseProps) {
  const { t } = useLanguage();
  const allCompleted = progress.completed === progress.total;
  const isInProgress = progress.completed > 0 && !allCompleted;
  const progressPercent = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
  const ref = useRef<HTMLDivElement>(null);
  const neonRef = useRef<SVGRectElement>(null);
  const [perimeter, setPerimeter] = useState(0);

  // Measure perimeter for neon animation
  useEffect(() => {
    if (!isInProgress || !neonRef.current) return;
    const measure = () => {
      const len = neonRef.current?.getTotalLength();
      if (len) setPerimeter(len);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [isInProgress]);

  const initialRender = useRef(true);
  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    if (isExpanded && ref.current) {
      setTimeout(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const offset = 20;
        const targetY = window.scrollY + rect.top - offset;
        const startY = window.scrollY;
        const distance = targetY - startY;
        const duration = Math.min(1500, Math.max(800, Math.abs(distance) * 0.8));
        const startTime = performance.now();
        const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          window.scrollTo(0, startY + distance * easeInOutCubic(progress));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 400);
    }
  }, [isExpanded]);

  const inViewRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = inViewRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={(node) => { (ref as any).current = node; (inViewRef as any).current = node; }}
      id={`phase-${phaseNumber}`}
      className={cn(
        "relative transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: isVisible ? `${phaseNumber * 0.08}s` : '0s' }}
    >
      <div
        className={cn(
          "relative rounded-2xl border overflow-hidden group/phase",
          "backdrop-blur-md bg-card/70",
          "transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          "hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)]",
          allCompleted
            ? "border-primary/50 bg-gradient-to-br from-card/80 via-card/70 to-primary/5"
            : "border-border/60 hover:border-primary/30",
          isExpanded && !allCompleted && "border-primary/40 shadow-xl shadow-primary/8",
          !isExpanded && !allCompleted && "hover:shadow-lg hover:shadow-primary/5"
        )}
      >
        {/* Top accent bar */}
        <div className={cn(
          "absolute top-0 left-0 right-0 h-1 transition-all duration-500",
          allCompleted
            ? "bg-primary"
            : "bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover/phase:opacity-100"
        )} />

        {/* Traveling neon bar for in-progress phase */}
        {isInProgress && (
          <div className="absolute inset-0 rounded-2xl pointer-events-none z-10">
            <svg className="absolute inset-0 w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
              {perimeter > 0 && (
                <style>{`
                  @keyframes dashTravel-${phaseNumber} {
                    0% { stroke-dashoffset: 0; }
                    100% { stroke-dashoffset: -${perimeter}; }
                  }
                `}</style>
              )}
              <rect
                ref={neonRef}
                x="1" y="1"
                width="100%" height="100%"
                rx="16" ry="16"
                fill="none"
                stroke="hsl(25, 100%, 55%)"
                strokeWidth="2.5"
                filter={`url(#neonGlow-${phaseNumber})`}
                strokeDasharray={perimeter > 0 ? `80 ${perimeter - 80}` : '80 2000'}
                strokeLinecap="round"
                style={{
                  animation: perimeter > 0 ? `dashTravel-${phaseNumber} 3.5s linear infinite` : 'none',
                }}
              />
              {/* Duplicate for extra brightness */}
              <rect
                x="1" y="1"
                width="100%" height="100%"
                rx="16" ry="16"
                fill="none"
                stroke="hsl(30, 100%, 70%)"
                strokeWidth="1.5"
                strokeDasharray={perimeter > 0 ? `80 ${perimeter - 80}` : '80 2000'}
                strokeLinecap="round"
                style={{
                  animation: perimeter > 0 ? `dashTravel-${phaseNumber} 3.5s linear infinite` : 'none',
                }}
              />
              <defs>
                <filter id={`neonGlow-${phaseNumber}`} x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
            </svg>
          </div>
        )}

        {/* Completed glow overlay */}
        {allCompleted && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/8 pointer-events-none animate-fade-in" />
        )}

        {/* Header */}
        <button onClick={onToggle} className="w-full p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left relative">
          {/* Phase number + icon */}
          <div className="relative">
            <div
              className={cn(
                "relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-2xl md:text-3xl transition-all duration-500 border",
                allCompleted
                  ? "bg-primary/15 border-primary/40 shadow-lg shadow-primary/20"
                  : "bg-secondary/80 border-border/40",
                isExpanded && !allCompleted && "scale-105 shadow-lg shadow-primary/10 border-primary/30",
                isInProgress && "border-primary/30"
              )}
            >

              {/* Pulse ring for completed */}
              {allCompleted && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/40" style={{ animation: 'iconPulseRing 2s ease-out infinite' }} />
                </div>
              )}

              <span
                className={cn(
                  "relative z-10 transition-transform duration-300 group-hover/phase:scale-110",
                  isInProgress && "animate-bounce [animation-duration:2s]",
                  allCompleted && "[animation:iconCelebrate_1.5s_ease-in-out_infinite]"
                )}
                style={allCompleted ? { animation: 'iconCelebrate 1.5s ease-in-out infinite' } : undefined}
              >
                {icon}
              </span>

              {allCompleted && (
                <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50 animate-scale-in ring-2 ring-card">
                  <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />
                </div>
              )}
            </div>
            {/* Phase number badge */}
            <div className={cn(
              "absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ring-2 ring-card z-20 transition-all duration-500",
              allCompleted
                ? "bg-primary text-primary-foreground"
                : isInProgress
                  ? "bg-primary/80 text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
            )}>
              {phaseNumber}
            </div>
          </div>

          {/* Text content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={cn(
                "text-xs font-mono uppercase tracking-wider",
                allCompleted ? "text-primary" : "text-muted-foreground"
              )}>
                {t("phase.label")} {phaseNumber}
              </span>
              {allCompleted ? (
                <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-primary text-primary-foreground shadow-md shadow-primary/30 flex items-center gap-1">
                  <Check className="w-3 h-3" strokeWidth={3} /> {t("phase.completed")}
                </span>
              ) : progress.completed > 0 ? (
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-primary/15 text-primary border border-primary/20">
                  {progress.completed}/{progress.total}
                </span>
              ) : null}
            </div>
            <h2 className={cn(
              "text-xl md:text-2xl font-bold transition-colors duration-300",
              allCompleted ? "text-primary" : "text-foreground"
            )}>
              {title}
            </h2>
            <p className="text-base text-muted-foreground mt-1">{subtitle}</p>

            {/* Mini progress bar */}
            <div className="mt-3 h-1.5 bg-secondary/80 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700 ease-out",
                  allCompleted ? "bg-primary" : "bg-primary/70"
                )}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Right side indicators */}
          <div className="flex items-center gap-2 shrink-0">
            {allCompleted && <PartyPopper className="w-5 h-5 text-primary animate-float" />}
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border",
              isExpanded
                ? "bg-primary/15 border-primary/30"
                : "bg-secondary/50 border-border/30 group-hover/phase:border-primary/20"
            )}>
              <ChevronDown className={cn(
                "w-4 h-4 transition-all duration-300",
                isExpanded ? "rotate-180 text-primary" : "text-muted-foreground"
              )} />
            </div>
          </div>
        </button>

        {/* Content */}
        <div className={cn(
          "grid transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}>
          <div className="overflow-hidden">
            <div className="px-5 md:px-6 pb-6 pt-2">
              {/* Section divider */}
              <div className="flex items-center gap-3 mb-5">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {subPhases.length} {t("phase.subphases")} · {progress.total} {t("phase.concepts")}
                </span>
                <div className="flex-1 h-px bg-border/50" />
              </div>
              <div className="space-y-3">
                {subPhases.map((sub, si) => (
                  <SubPhaseCard
                    key={si}
                    subPhase={sub}
                    phaseNumber={phaseNumber}
                    subIndex={si}
                    isCompleted={isCompleted}
                    toggleItem={toggleItem}
                    defaultExpanded={lastSubPhase === `${phaseNumber}-${si}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
