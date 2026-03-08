import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/hooks/useLanguage";
import confetti from "canvas-confetti";
import type { SubPhase } from "@/data/roadmapData";
import type { SubPhase } from "@/data/roadmapData";

interface SubPhaseCardProps {
  subPhase: SubPhase;
  phaseNumber: number;
  subIndex: number;
  isCompleted: (id: string) => boolean;
  toggleItem: (id: string) => void;
  defaultExpanded?: boolean;
}

// Lessons available for specific concept IDs
const availableLessons = new Set(["0-0-0", "0-0-1", "0-1-0", "0-1-1", "0-2-0", "0-2-1", "0-3-0", "0-3-1", "0-4-0", "0-4-1", "1-0-0", "1-0-1", "1-1-0", "1-1-1", "1-1-2", "1-2-0", "1-2-1", "1-3-0", "1-3-1", "2-0-0", "2-0-1", "2-1-0", "2-1-1", "2-2-0", "2-2-1", "2-2-2", "2-2-3", "3-0-0", "3-0-1", "3-1-0", "3-1-1", "3-2-0", "3-2-1", "3-2-2", "4-0-0", "4-0-1", "4-0-2", "4-0-3", "4-1-0", "4-1-1", "4-1-2", "4-2-0", "4-2-1", "5-0-0", "5-0-1", "5-1-0", "5-1-1", "5-1-2", "5-2-0", "5-2-1", "5-3-0", "5-3-1"]);

export function SubPhaseCard({ subPhase, phaseNumber, subIndex, isCompleted, toggleItem, defaultExpanded = false }: SubPhaseCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [animatingItems, setAnimatingItems] = useState<Set<string>>(new Set());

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

      // Check if this completes the sub-phase
      const willComplete = subPhase.concepts.every((_, ci) => {
        const cid = `${phaseNumber}-${subIndex}-${ci}`;
        return cid === itemId || isCompleted(cid);
      });

      if (willComplete) {
        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['hsl(25, 100%, 50%)', 'hsl(35, 100%, 55%)', 'hsl(15, 100%, 45%)'],
          });
        }, 400);
      }
    }

    toggleItem(itemId);
  };

  const completedCount = subPhase.concepts.filter((_, ci) =>
    isCompleted(`${phaseNumber}-${subIndex}-${ci}`)
  ).length;
  const allDone = completedCount === subPhase.concepts.length;
  const progressPercent = subPhase.concepts.length > 0 ? Math.round((completedCount / subPhase.concepts.length) * 100) : 0;

  return (
    <div className={cn(
      "rounded-xl border overflow-hidden transition-all duration-300",
      allDone
        ? "border-primary/30 bg-primary/5"
        : "border-border/40 bg-secondary/20 hover:border-border/60",
      expanded && !allDone && "shadow-md border-primary/20 bg-secondary/30"
    )}>
      {/* SubPhase header */}
      <button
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
        "grid transition-all duration-300 ease-out",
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
            {subPhase.concepts.map((concept, ci) => {
              const itemId = `${phaseNumber}-${subIndex}-${ci}`;
              const checked = isCompleted(itemId);
              const hasLesson = availableLessons.has(itemId);
              return (
                <div key={ci} className="flex items-center gap-2">
                  <label
                    htmlFor={itemId}
                    className={cn(
                      "flex-1 flex items-start gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 border ml-2 border-l-2",
                      checked
                        ? "bg-primary/8 border-primary/15 border-l-primary/40"
                        : "border-border/30 border-l-border/40 hover:bg-secondary/40 hover:border-primary/20 hover:border-l-primary/30"
                    )}
                  >
                    <div className={cn(
                      "transition-transform duration-300",
                      animatingItems.has(itemId) && "scale-125"
                    )}>
                      <Checkbox
                        id={itemId}
                        checked={checked}
                        onCheckedChange={() => handleToggle(itemId)}
                        className="mt-0.5 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-200 data-[state=checked]:scale-110"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={cn(
                        "font-medium text-base transition-all duration-300",
                        checked ? "text-primary/70 line-through" : "text-foreground"
                      )}>
                        {concept.title}
                      </span>
                      {concept.description && (
                        <p className={cn(
                          "text-sm mt-1 transition-colors",
                          checked ? "text-muted-foreground/50" : "text-muted-foreground"
                        )}>
                          {concept.description}
                        </p>
                      )}
                    </div>
                  </label>
                  {hasLesson && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/learn/${itemId}`);
                      }}
                      className={cn(
                        "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border",
                        checked
                          ? "bg-green-500/15 text-green-500 border-green-500/30 line-through"
                          : "bg-primary/15 text-primary border-primary/30 hover:bg-primary/25 hover:scale-105"
                      )}
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      {checked ? "✓ " : ""}{t("btn.learn")}
                    </button>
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
