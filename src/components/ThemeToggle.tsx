import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export const toggleButtonClass =
  "group flex items-center justify-center w-10 h-10 rounded-full border border-border/40 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:scale-110 active:scale-95";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button onClick={toggleTheme} aria-label={t("toggle.theme")} className={cn(toggleButtonClass, className)}>
      <div className="relative w-5 h-5">
        <Sun
          className={`absolute inset-0 w-5 h-5 text-primary transition-all duration-500 ${
            theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"
          }`}
        />
        <Moon
          className={`absolute inset-0 w-5 h-5 text-primary transition-all duration-500 ${
            theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
          }`}
        />
      </div>
    </button>
  );
}
