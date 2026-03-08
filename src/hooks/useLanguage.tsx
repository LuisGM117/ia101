import { createContext, useContext, useState, type ReactNode } from "react";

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

  // Learn page
  "learn.notFound": { es: "Lección no encontrada", en: "Lesson not found" },

  // Footer
  "footer.tagline": { es: "Creado para entender la IA de forma simple y visual 🧠", en: "Built to understand AI in a simple and visual way 🧠" },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "es",
  toggleLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("lang") as Language) || "es";
    }
    return "es";
  });

  const toggleLang = () => {
    setLang((l) => {
      const next = l === "es" ? "en" : "es";
      localStorage.setItem("lang", next);
      return next;
    });
  };

  const t = (key: string) => translations[key]?.[lang] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
