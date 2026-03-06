import { useState, useEffect } from "react";

export function LearnSobrepromesa() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Sobrepromesa</h2>
        <p className="text-muted-foreground text-lg">La decepción de no lograr robots inteligentes rápido</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="22" fontWeight="bold">El Ciclo del Hype en IA</text>
              {/* Hype curve */}
              <path d="M100,350 Q200,340 250,200 Q280,100 300,120 Q350,200 400,280 Q450,320 550,300 Q650,280 700,290" fill="none" stroke="hsl(0,70%,50%)" strokeWidth="3" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="280" y="90" textAnchor="middle" fill="hsl(0,70%,60%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">Pico de expectativas</text>
              <text x="420" y="300" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-900">Valle de decepción</text>
              <text x="650" y="275" textAnchor="middle" fill="hsl(120,40%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000">Productividad real</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">La IA ha repetido este ciclo varias veces</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="22" fontWeight="bold">Promesas Rotas</text>
              {[
                { y: 120, promise: "🤖 \"Robots domésticos inteligentes para los 70s\"", result: "Roomba (2002): solo aspira" },
                { y: 200, promise: "🗣️ \"Traducción perfecta automática\"", result: "60 años después, sigue imperfecta" },
                { y: 280, promise: "🧠 \"Máquinas con sentido común\"", result: "Los LLMs modernos aún fallan en esto" },
                { y: 360, promise: "🚗 \"Autos autónomos para 2020\"", result: "2026: aún no son 100% autónomos" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="120" y={item.y} fill="hsl(45,80%,65%)" fontSize="14">{item.promise}</text>
                  <text x="140" y={item.y+28} fill="hsl(0,50%,55%)" fontSize="13">❌ {item.result}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="22" fontWeight="bold">Consecuencias</text>
              {[
                { y: 140, icon: "💸", text: "Gobiernos cortaron fondos de investigación" },
                { y: 200, icon: "👨‍🔬", text: "Investigadores abandonaron el campo" },
                { y: 260, icon: "📉", text: "La palabra \"IA\" se volvió mala reputación" },
                { y: 320, icon: "🏢", text: "Empresas evitaban asociarse con IA" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="160" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="205" y={item.y} fill="hsl(0,0%,80%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <rect x="150" y="380" width="500" height="50" rx="12" fill="hsl(0,70%,8%)" stroke="hsl(0,70%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="410" textAnchor="middle" fill="hsl(0,70%,60%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Esto llevó directamente a los "Inviernos de la IA"</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(0,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "📢", text: "Promesas exageradas generaron expectativas irreales" },
                { y: 200, icon: "😞", text: "La realidad no alcanzó las predicciones" },
                { y: 250, icon: "💸", text: "Se cortaron fondos y el campo casi muere" },
                { y: 300, icon: "🔄", text: "Este patrón se ha repetido varias veces" },
                { y: 350, icon: "⚠️", text: "Hoy con GenAI: ¿estamos repitiendo el ciclo?" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
