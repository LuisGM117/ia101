import { useLanguage } from "@/hooks/useLanguage";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      aria-label="Toggle language"
      className="fixed top-20 left-6 z-50 group flex items-center justify-center w-10 h-10 rounded-full border border-border/40 bg-card/80 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:scale-110 active:scale-95"
    >
      <span className="text-xs font-bold text-primary transition-all duration-300 group-hover:scale-110">
        {lang === "es" ? "EN" : "ES"}
      </span>
    </button>
  );
}
