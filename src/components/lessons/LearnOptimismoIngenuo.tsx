import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnOptimismoIngenuo() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Naive Optimism" : "Optimismo Ingenuo"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "They believed they could solve AI in one summer" : "Creían que en un verano resolverían la IA"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">{en ? "The 1956 Proposal" : "La Propuesta de 1956"}</text>
              <rect x="100" y="100" width="600" height="100" rx="16" fill="hsl(45,90%,8%)" stroke="hsl(45,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="140" textAnchor="middle" fill="hsl(45,90%,70%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">{en ? '"We propose a 2-month study, 10 people..."' : '"Proponemos un estudio de 2 meses, 10 personas..."'}</text>
              <text x="400" y="170" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700">{en ? '"...to make significant progress on the problem of making' : '"...para avanzar significativamente en el problema de hacer'}</text>
              <text x="400" y="190" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700">{en ? 'machines use language and form abstractions"' : 'que las máquinas usen lenguaje y formen abstracciones"'}</text>
              <text x="400" y="280" textAnchor="middle" fontSize="60" opacity={animate?1:0} className="transition-opacity duration-1000">☀️</text>
              <text x="400" y="340" textAnchor="middle" fill="hsl(45,90%,60%)" fontSize="16" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "One summer to solve intelligence" : "Un verano para resolver la inteligencia"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Spoiler: we've been at it for 70+ years and counting" : "Spoiler: llevamos 70+ años y seguimos trabajando"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Predictions vs. Reality" : "Predicciones vs Realidad"}</text>
              {(en ? [
                { y: 120, pred: '"AI as smart as humans in 20 years"', real: "70 years later: AGI still doesn't exist", icon: "❌" },
                { y: 210, pred: '"Perfect automatic translation by 1967"', real: "Google Translate launched in 2006, still imperfect", icon: "❌" },
                { y: 300, pred: '"Robots with common sense by the 70s"', real: "GPT-4 (2023) still fails at common sense", icon: "❌" },
              ] : [
                { y: 120, pred: '"IA tan inteligente como humanos en 20 años"', real: "70 años después: aún no existe AGI", icon: "❌" },
                { y: 210, pred: '"Traducción automática perfecta para 1967"', real: "Google Translate salió en 2006, aún imperfecto", icon: "❌" },
                { y: 300, pred: '"Robots con sentido común para los 70s"', real: "GPT-4 (2023) aún falla en sentido común", icon: "❌" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <text x="120" y={item.y+10} fill="hsl(120,50%,60%)" fontSize="13">{item.pred}</text>
                  <text x="120" y={item.y+40} fill="hsl(0,50%,60%)" fontSize="13">{item.icon} {item.real}</text>
                  <line x1="100" y1={item.y+55} x2="700" y2={item.y+55} stroke="hsl(0,0%,15%)" strokeWidth="1" />
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The predictions were wildly optimistic" : "Las predicciones fueron extremadamente optimistas"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Why Were They Wrong?" : "¿Por qué se equivocaron?"}</text>
              {(en ? [
                { y: 130, icon: "💻", text: "Hardware: computers were millions of times slower" },
                { y: 190, icon: "📊", text: "Data: the internet and big data didn't exist yet" },
                { y: 250, icon: "🧮", text: "Algorithms: neural networks didn't work yet" },
                { y: 310, icon: "🧠", text: "They underestimated the complexity of intelligence" },
              ] : [
                { y: 130, icon: "💻", text: "Hardware: computadoras millones de veces más lentas" },
                { y: 190, icon: "📊", text: "Datos: no existía internet ni big data" },
                { y: 250, icon: "🧮", text: "Algoritmos: las redes neuronales no funcionaban aún" },
                { y: 310, icon: "🧠", text: "Subestimaron la complejidad de la inteligencia" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="150" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="195" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <rect x="150" y="370" width="500" height="50" rx="12" fill="hsl(45,90%,8%)" stroke="hsl(45,90%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="400" textAnchor="middle" fill="hsl(45,90%,65%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "The ambition was right, but the timing was wrong" : "La ambición era correcta, el timing estaba mal"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(45,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "☀️", text: "They believed they could solve AI in one summer (1956)" },
                { y: 200, icon: "📢", text: "20-year predictions that took 60+ years" },
                { y: 250, icon: "💻", text: "Hardware, data, and algorithms were missing" },
                { y: 300, icon: "🔄", text: "Optimism led to investment... then to disappointment" },
                { y: 350, icon: "💡", text: "Lesson: AI advances, but slower than promised" },
              ] : [
                { y: 150, icon: "☀️", text: "Creían resolver la IA en un verano (1956)" },
                { y: 200, icon: "📢", text: "Predicciones de 20 años que tomaron 60+" },
                { y: 250, icon: "💻", text: "Faltaba hardware, datos y algoritmos" },
                { y: 300, icon: "🔄", text: "El optimismo llevó a inversión... y luego a decepción" },
                { y: 350, icon: "💡", text: "Lección: la IA avanza, pero más lento de lo prometido" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.previous")}</button>
        <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.next")}</button>
      </div>
    </div>
  );
}
