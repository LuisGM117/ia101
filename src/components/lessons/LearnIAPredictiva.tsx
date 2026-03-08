import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIAPredictiva() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Predictive AI" : "IA Predictiva"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Analyzing the past to predict the future" : "Analizar el pasado para adivinar el futuro"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr6" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "What Is Predictive AI?" : "¿Qué es la IA Predictiva?"}</text>
              <rect x="80" y="170" width="180" height="120" rx="14" fill="hsl(200, 40%, 12%)" stroke="hsl(200, 40%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="170" y="210" textAnchor="middle" fontSize="30">📊</text>
              <text x="170" y="240" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14" fontWeight="600">{en ? "Past Data" : "Datos del Pasado"}</text>
              <text x="170" y="265" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{en ? "Sales, weather, clicks..." : "Ventas, climas, clics..."}</text>
              <line x1="270" y1="230" x2="310" y2="230" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr6)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <rect x="320" y="170" width="160" height="120" rx="14" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="400" y="210" textAnchor="middle" fontSize="30">🧠</text>
              <text x="400" y="240" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14" fontWeight="600">{en ? "Model" : "Modelo"}</text>
              <text x="400" y="265" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{en ? "Finds patterns" : "Encuentra patrones"}</text>
              <line x1="490" y1="230" x2="530" y2="230" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr6)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="540" y="170" width="180" height="120" rx="14" fill="hsl(120, 40%, 12%)" stroke="hsl(120, 40%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="630" y="210" textAnchor="middle" fontSize="30">🔮</text>
              <text x="630" y="240" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14" fontWeight="600">{en ? "Prediction" : "Predicción"}</text>
              <text x="630" y="265" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{en ? "What will happen tomorrow?" : "¿Qué pasará mañana?"}</text>
              <text x="400" y="370" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="15" fontWeight="600">{en ? "Past → Pattern → Future" : "Pasado → Patrón → Futuro"}</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="14">{en ? "It doesn't create anything new — it only guesses what will happen" : "No crea nada nuevo — solo adivina qué pasará"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Industry Examples" : "Ejemplos en la Industria"}</text>
              {(en ? [
                { x: 200, y: 180, icon: "💳", title: "Fraud Detection", desc: "Is this transaction suspicious?" },
                { x: 600, y: 180, icon: "📈", title: "Sales Forecasting", desc: "How much will we sell in December?" },
                { x: 200, y: 340, icon: "🏥", title: "Disease Risk", desc: "Is this patient at risk?" },
                { x: 600, y: 340, icon: "👤", title: "Churn Prediction", desc: "Will this customer leave?" },
              ] : [
                { x: 200, y: 180, icon: "💳", title: "Detección de Fraude", desc: "¿Esta transacción es sospechosa?" },
                { x: 600, y: 180, icon: "📈", title: "Predicción de Ventas", desc: "¿Cuánto venderemos en diciembre?" },
                { x: 200, y: 340, icon: "🏥", title: "Riesgo de Enfermedad", desc: "¿Este paciente tiene riesgo?" },
                { x: 600, y: 340, icon: "👤", title: "Churn (Deserción)", desc: "¿Este cliente se irá?" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 55} width="220" height="110" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 10} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 18} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 38} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "All answers are Yes/No or a number" : "Todas las respuestas son Sí/No o un número"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Predictive vs Generative" : "Predictiva vs Generativa"}</text>
              <rect x="50" y="110" width="320" height="260" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(200, 50%, 40%)" strokeWidth="2" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="210" y="150" textAnchor="middle" fill="hsl(200, 50%, 60%)" fontSize="18" fontWeight="bold">{en ? "🔮 Predictive" : "🔮 Predictiva"}</text>
              <text x="210" y="185" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="13">{en ? "Analyzes → Predicts" : "Analiza → Predice"}</text>
              <text x="210" y="220" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? "Output: Number or category" : "Output: Número o categoría"}</text>
              <text x="210" y="250" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? '"Sales will rise 15%"' : '"Ventas subirán 15%"'}</text>
              <text x="210" y="280" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? '"This IS fraud"' : '"Esto ES fraude"'}</text>
              <text x="210" y="330" textAnchor="middle" fill="hsl(200, 50%, 50%)" fontSize="12" fontWeight="600">{en ? "Doesn't create — only classifies" : "No crea — solo clasifica"}</text>

              <rect x="430" y="110" width="320" height="260" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(25, 100%, 40%)" strokeWidth="2" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="590" y="150" textAnchor="middle" fill="hsl(25, 100%, 60%)" fontSize="18" fontWeight="bold">{en ? "✨ Generative" : "✨ Generativa"}</text>
              <text x="590" y="185" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="13">{en ? "Analyzes → Creates" : "Analiza → Crea"}</text>
              <text x="590" y="220" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? "Output: New content" : "Output: Contenido nuevo"}</text>
              <text x="590" y="250" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? '"Write me an essay"' : '"Escríbeme un ensayo"'}</text>
              <text x="590" y="280" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? '"Generate an image"' : '"Genera una imagen"'}</text>
              <text x="590" y="330" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="12" fontWeight="600">{en ? "Creates something that didn't exist" : "Crea algo que no existía"}</text>

              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Both are complementary in the modern enterprise" : "Ambas son complementarias en la empresa moderna"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "📊", text: "Analyzes historical data to predict the future" },
                { y: 210, icon: "🔮", text: "Output: a number or a category (Yes/No)" },
                { y: 260, icon: "❌", text: "Doesn't create new content — only classifies" },
                { y: 310, icon: "🏢", text: "Foundation of modern business intelligence" },
                { y: 360, icon: "💡", text: "E.g.: fraud, sales, diagnoses, churn" },
              ] : [
                { y: 160, icon: "📊", text: "Analiza datos históricos para predecir el futuro" },
                { y: 210, icon: "🔮", text: "Output: un número o una categoría (Sí/No)" },
                { y: 260, icon: "❌", text: "No crea contenido nuevo — solo clasifica" },
                { y: 310, icon: "🏢", text: "Base de la inteligencia empresarial moderna" },
                { y: 360, icon: "💡", text: "Ej: fraudes, ventas, diagnósticos, deserción" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0, 0%, 85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="15" fontWeight="600">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.previous")}</button>
        <div className="flex gap-2">
          {Array.from({ length: maxSteps }).map((_, i) => (
            <button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />
          ))}
        </div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.next")}</button>
      </div>
    </div>
  );
}
