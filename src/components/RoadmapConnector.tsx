import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface RoadmapConnectorProps {
  isCompleted: boolean;
  isNextActive: boolean;
  phaseNumber: number;
}

export function RoadmapConnector({ isCompleted, isNextActive }: RoadmapConnectorProps) {
  return (
    <div className="flex justify-center py-2">
      <div className={cn(
        "transition-all duration-500",
        isCompleted
          ? "text-primary drop-shadow-[0_0_6px_hsl(var(--primary)/0.5)]"
          : isNextActive
            ? "text-primary/40 animate-pulse"
            : "text-border/60"
      )}>
        <ChevronDown className="w-5 h-5" />
      </div>
    </div>
  );
}
