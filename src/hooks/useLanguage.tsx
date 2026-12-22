import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

type Language = "es" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
}

// UI translations
const translations: Record<string, Record<Language, string>> = {
  // Hero
  "hero.badge": { es: "Guía Interactiva", en: "Interactive Guide" },
  "hero.title1": { es: "Roadmap de", en: "Artificial" },
  "hero.title2": { es: "Inteligencia Artificial", en: "Intelligence Roadmap" },
  "hero.progress": { es: "Tu progreso", en: "Your Progress" },

  // Roadmap section
  "roadmap.badge": { es: "Roadmap interactivo", en: "Interactive Roadmap" },
  "roadmap.title": { es: "Explora cada fase", en: "Explore Each Phase" },
  "roadmap.subtitle": { es: "Avanza a tu ritmo y marca los conceptos que vayas dominando", en: "Go at your own pace and check off the concepts you master" },

  // Phase labels
  "phase.label": { es: "Fase", en: "Phase" },
  "phase.completed": { es: "Completada", en: "Completed" },
  "phase.subphases": { es: "sub-fases", en: "sub-phases" },
  "phase.concepts": { es: "conceptos", en: "concepts" },
  "phase.conceptsLabel": { es: "Conceptos", en: "Concepts" },

  // Buttons
  "btn.learn": { es: "Aprender", en: "Learn" },
  "btn.previous": { es: "← Anterior", en: "← Previous" },
  "btn.next": { es: "Siguiente →", en: "Next →" },
  "btn.back": { es: "Volver al Roadmap", en: "Back to Roadmap" },
  "btn.markComplete": { es: "Marcar como completado", en: "Mark as Completed" },
  "btn.completed": { es: "Completado", en: "Completed" },
  "btn.return": { es: "Volver", en: "Return" },
  "btn.retry": { es: "Reintentar", en: "Try again" },

  // Learn page
  "learn.notFound": { es: "Lección no encontrada", en: "Lesson not found" },
  "learn.loadError": {
    es: "No se pudo cargar la lección. Revisa tu conexión e inténtalo de nuevo.",
    en: "The lesson could not be loaded. Check your connection and try again.",
  },
  "learn.loading": { es: "Cargando lección…", en: "Loading lesson…" },
  "learn.scrollHint": { es: "Desliza el diagrama hacia los lados para verlo completo →", en: "Swipe the diagram sideways to see all of it →" },

  // Toggles
  "toggle.theme": { es: "Cambiar tema claro/oscuro", en: "Toggle light/dark theme" },
  "toggle.lang": { es: "Switch to English", en: "Cambiar a español" },

  // Scroll button
  "scroll.toPhase": { es: "Ir a la fase activa", en: "Scroll to active phase" },
  "scroll.toTop": { es: "Volver arriba", en: "Scroll to top" },

  // Not found
  "notFound.message": { es: "Ups, esta página no existe", en: "Oops! Page not found" },
  "notFound.home": { es: "Volver al inicio", en: "Return to Home" },

  // Meta
  "meta.title": { es: "Roadmap de Inteligencia Artificial", en: "Artificial Intelligence Roadmap" },

  // Footer
  "footer.tagline": { es: "Creado para entender la IA de forma simple y visual", en: "Built to understand AI in a simple and visual way" },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "es",
  toggleLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => (readStorage("lang") === "en" ? "en" : "es"));

  useEffect(() => {
    document.documentElement.lang = lang;
    writeStorage("lang", lang);
  }, [lang]);

  const toggleLang = useCallback(() => setLang((l) => (l === "es" ? "en" : "es")), []);

  const t = useCallback((key: string) => translations[key]?.[lang] ?? key, [lang]);

  const value = useMemo(() => ({ lang, toggleLang, t }), [lang, toggleLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
