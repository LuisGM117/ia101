import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import { toggleButtonClass } from "@/components/ThemeToggle";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <button onClick={toggleLang} aria-label={t("toggle.lang")} className={cn(toggleButtonClass, className)}>
      <span className="text-xs font-bold text-primary transition-all duration-300 group-hover:scale-110" aria-hidden="true">
        {lang === "es" ? "EN" : "ES"}
      </span>
    </button>
  );
}
