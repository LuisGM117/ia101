import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/hooks/useLanguage";
import type { SubPhase } from "@/data/roadmapData";
import { hasLesson } from "@/components/lessons/registry";
import { subPhaseKey } from "@/data/roadmap";

/** Asks the sub-phase with that key to open. */
export interface OpenSubPhaseRequest {
  key: string | null;
}

interface SubPhaseCardProps {
  subPhase: SubPhase;
  phaseNumber: number;
  subIndex: number;
  isCompleted: (id: string) => boolean;
  toggleItem: (id: string) => void;
  /** Opens the card each time a new request arrives; the user can still close it. */
  openRequest?: OpenSubPhaseRequest | null;
}


export function SubPhaseCard({ subPhase, phaseNumber, subIndex, isCompleted, toggleItem, openRequest = null }: SubPhaseCardProps) {
  const [expanded, setExpanded] = useState(openRequest !== null);
  const { t } = useLanguage();
  const [animatingItems, setAnimatingItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (openRequest) {
      setExpanded(true);
    }
  }, [openRequest]);

  const handleToggle = (itemId: string) => {
    const wasCompleted = isCompleted(itemId);
    
    if (!wasCompleted) {
      // Add bounce animation
      setAnimatingItems(prev => new Set(prev).add(itemId));
      setTimeout(() => {
        setAnimatingItems(prev => {
          const next = new Set(prev);
          next.delete(itemId);
          return next;
        });
      }, 600);

      // Check if this completes the sub-phase — no confetti here, handled by parent after scroll-back
    }

    toggleItem(itemId);
  };

  const completedCount = subPhase.concepts.filter((c) => isCompleted(c.id)).length;
  const allDone = completedCount === subPhase.concepts.length;
  const progressPercent = subPhase.concepts.length > 0 ? Math.round((completedCount / subPhase.concepts.length) * 100) : 0;

  return (
    <div
      data-subphase={subPhaseKey(phaseNumber, subIndex)}
      data-expanded={expanded ? "true" : "false"}
      className={cn(
      "rounded-xl border overflow-hidden group/card",
      "backdrop-blur-md bg-card/60",
      "transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]",
      "hover:shadow-[0_0_20px_hsl(var(--primary)/0.12)]",
      allDone
        ? "border-primary/30 bg-primary/5"
        : "border-border/40 hover:border-primary/30",
      expanded && !allDone && "shadow-lg shadow-primary/8 border-primary/25 bg-card/70"
    )}>
      {/* SubPhase header */}
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-4 transition-colors text-left group/sub"
      >
        {/* Icon */}
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 border-2",
          allDone
            ? "bg-primary/20 border-primary/40 shadow-md shadow-primary/10"
            : "bg-secondary/60 border-border/40 group-hover/sub:border-primary/30 group-hover/sub:bg-secondary/80"
        )}>
          {allDone ? (
            <CheckCircle2 className="w-5 h-5 text-primary" />
          ) : (
            <BookOpen className="w-5 h-5 text-muted-foreground group-hover/sub:text-primary/70 transition-colors" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={cn(
              "font-bold text-lg transition-colors duration-300",
              allDone ? "text-primary" : "text-foreground"
            )}>
              {subPhase.title}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{subPhase.definition}</p>
          {/* Micro progress bar */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1 bg-secondary/80 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  allDone ? "bg-primary" : "bg-primary/60"
                )}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className={cn(
              "text-[10px] font-mono shrink-0 tabular-nums",
              allDone ? "text-primary" : "text-muted-foreground"
            )}>
              {completedCount}/{subPhase.concepts.length}
            </span>
          </div>
        </div>

        <ChevronDown className={cn(
          "w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0",
          expanded && "rotate-180"
        )} />
      </button>

      {/* Concepts list */}
      <div className={cn(
        "grid transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)]",
        expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4">
            {/* Separator between header and items */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 h-px bg-border/40" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground/60">{t("phase.conceptsLabel")}</span>
              <div className="flex-1 h-px bg-border/40" />
            </div>
            <div className="space-y-1.5">
            {subPhase.concepts.map((concept) => {
              const itemId = concept.id;
              const checked = isCompleted(itemId);
              const text = (
                // On phones the text takes the whole row and the button goes below.
                <span className="grow basis-full sm:basis-0 min-w-0">
                  <span className={cn(
                    "block font-medium text-base transition-all duration-300",
                    checked ? "text-primary line-through decoration-primary/50" : "text-foreground"
                  )}>
                    {concept.title}
                  </span>
                  {concept.description && (
                    <span className={cn(
                      "block text-sm mt-1 transition-colors",
                      checked ? "text-muted-foreground/80" : "text-muted-foreground"
                    )}>
                      {concept.description}
                    </span>
                  )}
                </span>
              );
              return (
                <div
                  key={itemId}
                  className={cn(
                    "flex items-stretch rounded-lg transition-all duration-200 border ml-2 border-l-2",
                    checked
                      ? "bg-primary/8 border-primary/15 border-l-primary/40"
                      : "border-border/30 border-l-border/40 hover:bg-secondary/40 hover:border-primary/20 hover:border-l-primary/30"
                  )}
                >
                  {/* The padding belongs to the label, so the whole left strip checks the concept. */}
                  <label htmlFor={itemId} className="shrink-0 pl-3 pr-3 py-2.5 cursor-pointer">
                    <span className={cn(
                      "block transition-transform duration-300",
                      animatingItems.has(itemId) && "scale-125"
                    )}>
                      <Checkbox
                        id={itemId}
                        checked={checked}
                        onCheckedChange={() => handleToggle(itemId)}
                        aria-label={`${t("btn.markComplete")}: ${concept.title}`}
                        className="mt-1 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-200 data-[state=checked]:scale-110"
                      />
                    </span>
                  </label>
                  {hasLesson(itemId) ? (
                    <Link
                      to={`/learn/${itemId}`}
                      aria-label={`${t("btn.learn")}: ${concept.title}`}
                      className="group/lesson flex-1 min-w-0 flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2 py-2.5 pr-3 rounded-r-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {text}
                      <span
                        className={cn(
                          "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border",
                          checked
                            ? "bg-green-500/15 text-green-800 dark:text-green-500 border-green-500/30"
                            : "bg-primary/15 text-primary border-primary/30 group-hover/lesson:bg-primary/25 group-hover/lesson:scale-105"
                        )}
                      >
                        <GraduationCap className="w-3.5 h-3.5" />
                        {checked ? "✓ " : ""}{t("btn.learn")}
                      </span>
                    </Link>
                  ) : (
                    <div className="flex-1 min-w-0 flex py-2.5 pr-3">{text}</div>
                  )}
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
