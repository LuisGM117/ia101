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
  "hero.tagline": {
    es: "Entiende la IA desde cero, paso a paso, con lecciones animadas: de Turing a los agentes.",
    en: "Understand AI from scratch, step by step, with animated lessons: from Turing to agents.",
  },
  "hero.lessons": { es: "lecciones", en: "lessons" },
  "hero.phases": { es: "fases", en: "phases" },
  "hero.free": { es: "gratis y sin registro", en: "free, no sign-up" },
  "hero.start": { es: "Empezar", en: "Start" },
  "hero.continue": { es: "Continuar", en: "Continue" },
  "hero.review": { es: "Repasar desde el inicio", en: "Review from the start" },
  "hero.nextUp": { es: "Te toca:", en: "Up next:" },
  "hero.allDone": { es: "¡Completaste todo el roadmap!", en: "You completed the whole roadmap!" },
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
  "btn.completeAndNext": { es: "Completar y seguir →", en: "Complete & continue →" },
  "btn.nextLesson": { es: "Siguiente lección →", en: "Next lesson →" },
  "btn.completeAndFinish": { es: "Completar y terminar", en: "Complete & finish" },
  "btn.replay": { es: "Repetir animación", en: "Replay animation" },
  "btn.return": { es: "Volver", en: "Return" },
  "btn.retry": { es: "Reintentar", en: "Try again" },

  // Learn page
  "learn.notFound": { es: "Lección no encontrada", en: "Lesson not found" },
  "learn.nextLesson": { es: "Siguiente lección:", en: "Next lesson:" },
  "learn.keysTip": { es: "Teclas: ← → cambiar · R repetir", en: "Keys: ← → move · R replay" },
  "learn.loadError": {
    es: "No se pudo cargar la lección. Revisa tu conexión e inténtalo de nuevo.",
    en: "The lesson could not be loaded. Check your connection and try again.",
  },
  "learn.loading": { es: "Cargando lección…", en: "Loading lesson…" },
  "learn.scrollHint": { es: "Desliza el diagrama hacia los lados para verlo completo →", en: "Swipe the diagram sideways to see all of it →" },

  "learn.goToLab": { es: "Laboratorio: pruébalo tú ↓", en: "Lab: try it yourself ↓" },

  // Quiz
  "quiz.title": { es: "Ponte a prueba", en: "Test yourself" },
  "quiz.intro": { es: "3 preguntas rápidas sobre la lección. Es opcional.", en: "3 quick questions about the lesson. It is optional." },
  "quiz.start": { es: "Empezar quiz", en: "Start quiz" },
  "quiz.question": { es: "Pregunta", en: "Question" },
  "quiz.result": { es: "Resultado", en: "Result" },
  "quiz.right": { es: "¡Correcto!", en: "Correct!" },
  "quiz.wrong": { es: "No es esa.", en: "Not that one." },
  "quiz.rightOption": { es: "(respuesta correcta)", en: "(right answer)" },
  "quiz.yourOption": { es: "(tu respuesta, incorrecta)", en: "(your answer, wrong)" },
  "quiz.next": { es: "Siguiente pregunta", en: "Next question" },
  "quiz.seeResult": { es: "Ver resultado", en: "See result" },
  "quiz.perfect": { es: "¡Perfecto! Lo tienes dominado.", en: "Perfect! You have mastered it." },
  "quiz.almost": { es: "¡Muy bien! Solo se te escapó una.", en: "Well done! You only missed one." },
  "quiz.retryHint": { es: "Buen intento. Repasa la lección y prueba otra vez.", en: "Good try. Review the lesson and have another go." },
  "quiz.again": { es: "Repetir quiz", en: "Retake quiz" },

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
