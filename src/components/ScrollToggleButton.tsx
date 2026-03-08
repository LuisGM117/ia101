import { useState, useEffect } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScrollToggleButtonProps {
  activePhaseNumber: number | null;
}

export function ScrollToggleButton({ activePhaseNumber }: ScrollToggleButtonProps) {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (isAtTop && activePhaseNumber !== null) {
      const el = document.getElementById(`phase-${activePhaseNumber}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Don't show if at top and nowhere to go
  const showButton = !isAtTop || activePhaseNumber !== null;
  if (!showButton) return null;

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full",
        "flex items-center justify-center",
        "bg-primary text-primary-foreground shadow-lg",
        "hover:scale-110 active:scale-95",
        "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
        "hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]",
        "animate-fade-in"
      )}
      aria-label={isAtTop ? "Scroll to active phase" : "Scroll to top"}
    >
      {isAtTop ? (
        <ArrowDown className="w-5 h-5" />
      ) : (
        <ArrowUp className="w-5 h-5" />
      )}
    </button>
  );
}
