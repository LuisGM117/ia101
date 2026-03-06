import { useState, useEffect } from "react";

export function LearnFilosofiaIA() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Filosofía de la IA</h2>
        <p className="text-muted-foreground text-lg">¿Es inteligencia real o solo simulación?</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="22" fontWeight="bold">La Gran Pregunta</text>
              <text x="400" y="180" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">🧠 vs 💻</text>
              <rect x="150" y="230" width="500" height="60" rx="12" fill="hsl(280,70%,10%)" stroke="hsl(280,70%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="265" textAnchor="middle" fill="hsl(280,70%,70%)" fontSize="16" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¿Puede una máquina realmente "pensar"?</text>
              <text x="400" y="350" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">¿O solo manipula símbolos sin comprender nada?</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">El debate más antiguo de la Inteligencia Artificial</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="22" fontWeight="bold">La Habitación China (John Searle, 1980)</text>
              <rect x="250" y="90" width="300" height="250" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(40,80%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="125" textAnchor="middle" fontSize="14" fill="hsl(40,80%,60%)" fontWeight="600">HABITACIÓN CERRADA</text>
              <text x="400" y="180" textAnchor="middle" fontSize="40" opacity={animate?1:0} className="transition-opacity duration-700">🧑</text>
              <text x="400" y="210" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12">Persona que NO habla chino</text>
              <text x="400" y="240" textAnchor="middle" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-900">📖</text>
              <text x="400" y="265" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">Manual de reglas para responder en chino</text>
              {/* Input */}
              <text x="160" y="200" textAnchor="middle" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-700">📝🇨🇳</text>
              <line x1="195" y1="200" x2="245" y2="200" stroke="hsl(40,80%,40%)" strokeWidth="2" markerEnd="url(#a1)" opacity={animate?1:0} className="transition-opacity duration-900" />
              {/* Output */}
              <line x1="555" y1="200" x2="605" y2="200" stroke="hsl(40,80%,40%)" strokeWidth="2" markerEnd="url(#a1)" opacity={animate?1:0} className="transition-opacity duration-900" />
              <text x="660" y="200" textAnchor="middle" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-1000">✅🇨🇳</text>
              <text x="400" y="390" textAnchor="middle" fill="hsl(280,70%,70%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Responde perfectamente en chino... sin entender nada</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000">Argumento: las IAs hacen lo mismo, manipulan sin comprender</text>
              <defs><marker id="a1" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0,10 3.5,0 7" fill="hsl(40,80%,40%)" /></marker></defs>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="22" fontWeight="bold">Dos Posturas</text>
              <rect x="50" y="100" width="320" height="280" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(120,50%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="17" fontWeight="bold">IA Fuerte</text>
              <text x="210" y="165" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">"Sí puede pensar de verdad"</text>
              {["La conciencia puede emerger","de suficiente complejidad","computacional"].map((t,i) => (
                <text key={i} x="210" y={200+i*25} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="13">{t}</text>
              ))}

              <rect x="430" y="100" width="320" height="280" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,60%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(0,60%,50%)" fontSize="17" fontWeight="bold">IA Débil</text>
              <text x="590" y="165" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">"Solo simula inteligencia"</text>
              {["Procesa símbolos sin","comprender su significado","(como la Habitación China)"].map((t,i) => (
                <text key={i} x="590" y={200+i*25} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="13">{t}</text>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">La mayoría de investigadores actuales trabajan en IA Débil (práctica)</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(280,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🤔", text: "¿Pensar o solo simular? El debate central de la IA" },
                { y: 200, icon: "🏠", text: "La Habitación China: seguir reglas ≠ comprender" },
                { y: 250, icon: "💪", text: "IA Fuerte: la conciencia puede emerger de máquinas" },
                { y: 300, icon: "🔧", text: "IA Débil: herramientas útiles sin comprensión real" },
                { y: 350, icon: "📚", text: "Este debate sigue abierto con los LLMs modernos" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">← Anterior</button>
        <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">Siguiente →</button>
      </div>
    </div>
  );
}
