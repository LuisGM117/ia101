import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";

interface RoadmapConnectorProps {
  isCompleted: boolean;
  isNextActive: boolean;
  phaseNumber: number;
}

export function RoadmapConnector({ isCompleted, isNextActive, phaseNumber }: RoadmapConnectorProps) {
  return (
    <div className="flex justify-center py-1">
      <div className="flex flex-col items-center gap-0">
        {/* Dotted/solid line */}
        <div className="relative h-8 w-px flex flex-col items-center justify-evenly">
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all duration-700",
                isCompleted
                  ? "bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.6)]"
                  : isNextActive
                    ? "bg-primary/40 animate-pulse"
                    : "bg-border/50"
              )}
              style={{ animationDelay: `${dot * 150}ms` }}
            />
          ))}
        </div>

        {/* Center node */}
        <div className={cn(
          "relative w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500",
          isCompleted
            ? "bg-primary/20 border-2 border-primary shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
            : isNextActive
              ? "bg-primary/10 border-2 border-primary/40 animate-pulse"
              : "bg-secondary/60 border-2 border-border/40"
        )}>
          {isCompleted ? (
            <Zap className="w-3.5 h-3.5 text-primary" />
          ) : (
            <div className={cn(
              "w-2 h-2 rounded-full",
              isNextActive ? "bg-primary/50" : "bg-muted-foreground/30"
            )} />
          )}
        </div>

        {/* Dotted/solid line */}
        <div className="relative h-8 w-px flex flex-col items-center justify-evenly">
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all duration-700",
                isCompleted
                  ? "bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.6)]"
                  : isNextActive
                    ? "bg-primary/40 animate-pulse"
                    : "bg-border/50"
              )}
              style={{ animationDelay: `${(dot + 4) * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
