import { cn } from "@/lib/utils";

interface RoadmapConnectorProps {
  isCompleted: boolean;
  isNextActive: boolean;
  phaseNumber: number;
  direction: "left-to-right" | "right-to-left";
}

export function RoadmapConnector({ isCompleted, isNextActive, direction }: RoadmapConnectorProps) {
  const isLTR = direction === "left-to-right";

  return (
    <div className="relative h-16 md:h-20 w-full overflow-hidden">
      <svg
        viewBox="0 0 400 80"
        className="w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-${isLTR ? "ltr" : "rtl"}-${isCompleted ? "done" : isNextActive ? "active" : "idle"}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor={isCompleted ? "hsl(25, 100%, 50%)" : isNextActive ? "hsl(25, 100%, 50%)" : "hsl(0, 0%, 30%)"}
              stopOpacity={isCompleted ? 0.8 : isNextActive ? 0.4 : 0.2}
            />
            <stop
              offset="100%"
              stopColor={isCompleted ? "hsl(25, 100%, 50%)" : isNextActive ? "hsl(25, 100%, 50%)" : "hsl(0, 0%, 30%)"}
              stopOpacity={isCompleted ? 0.8 : isNextActive ? 0.4 : 0.2}
            />
          </linearGradient>
        </defs>
        <path
          d={isLTR
            ? "M 200 0 C 200 30, 320 30, 320 40 C 320 50, 200 50, 200 80"
            : "M 200 0 C 200 30, 80 30, 80 40 C 80 50, 200 50, 200 80"
          }
          fill="none"
          stroke={`url(#grad-${isLTR ? "ltr" : "rtl"}-${isCompleted ? "done" : isNextActive ? "active" : "idle"})`}
          strokeWidth="2"
          strokeDasharray={isCompleted ? "none" : "6 4"}
          className={cn(
            "transition-all duration-700",
            isNextActive && !isCompleted && "animate-pulse"
          )}
        />
        {/* Glow effect for completed */}
        {isCompleted && (
          <path
            d={isLTR
              ? "M 200 0 C 200 30, 320 30, 320 40 C 320 50, 200 50, 200 80"
              : "M 200 0 C 200 30, 80 30, 80 40 C 80 50, 200 50, 200 80"
            }
            fill="none"
            stroke="hsl(25, 100%, 50%)"
            strokeWidth="4"
            strokeOpacity="0.15"
            filter="blur(4px)"
          />
        )}
      </svg>
    </div>
  );
}
