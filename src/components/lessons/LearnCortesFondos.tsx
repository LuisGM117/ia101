import { useState, useEffect } from "react";

export function LearnCortesFondos() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Cortes de Fondos</h2>
        <p className="text-muted-foreground text-lg">Gobiernos y empresas dejaron de invertir en IA</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="22" fontWeight="bold">Los Inviernos de la IA</text>
              {/* Timeline */}
              <line x1="100" y1="200" x2="700" y2="200" stroke="hsl(0,0%,25%)" strokeWidth="2" />
              {[
                { x: 150, year: "1966", label: "Informe ALPAC", sub: "Corta fondos traducción" },
                { x: 300, year: "1973", label: "Informe Lighthill", sub: "UK corta todo fondo IA" },
                { x: 450, year: "1987", label: "Colapso LISP", sub: "Mercado de $500M → 0" },
                { x: 600, year: "1993", label: "2do Invierno", sub: "Promesas de sistemas expertos" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <circle cx={item.x} cy="200" r="8" fill="hsl(0,60%,45%)" />
                  <text x={item.x} y="175" textAnchor="middle" fill="hsl(0,60%,65%)" fontSize="14" fontWeight="bold">{item.year}</text>
                  <text x={item.x} y="240" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="12" fontWeight="600">{item.label}</text>
                  <text x={item.x} y="260" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{item.sub}</text>
                </g>
              ))}
              <text x="400" y="350" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">Cada corte retrasó el progreso por una década</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="22" fontWeight="bold">Informe Lighthill (1973)</text>
              <rect x="150" y="100" width="500" height="120" rx="16" fill="hsl(0,60%,8%)" stroke="hsl(0,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="140" textAnchor="middle" fill="hsl(0,60%,70%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">Sir James Lighthill, UK Gobierno:</text>
              <text x="400" y="170" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-700">"La IA no ha cumplido ninguna de sus promesas"</text>
              <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700">"Recomendamos cortar toda la financiación"</text>
              {[
                { y: 270, icon: "🇬🇧", text: "UK eliminó casi todo fondo de investigación en IA" },
                { y: 310, icon: "🇺🇸", text: "DARPA (USA) redujo drásticamente su presupuesto" },
                { y: 350, icon: "👨‍🔬", text: "Investigadores emigraron a otros campos" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*250}ms` }}>
                  <text x="170" y={item.y} fontSize="20">{item.icon}</text>
                  <text x="210" y={item.y} fill="hsl(0,0%,75%)" fontSize="14">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="22" fontWeight="bold">El Renacimiento</text>
              <text x="400" y="85" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="14">¿Qué rompió el ciclo?</text>
              {[
                { y: 140, icon: "💻", text: "GPUs baratas y potentes (NVIDIA, 2000s)" },
                { y: 200, icon: "🌐", text: "Internet generó datos masivos (Big Data)" },
                { y: 260, icon: "🏆", text: "ImageNet 2012: Deep Learning arrasó la competencia" },
                { y: 320, icon: "💰", text: "Google, Facebook, Amazon invirtieron billones" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="160" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="210" y={item.y} fill="hsl(0,0%,80%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <rect x="150" y="380" width="500" height="50" rx="12" fill="hsl(120,40%,8%)" stroke="hsl(120,40%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="410" textAnchor="middle" fill="hsl(120,40%,60%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Esta vez la tecnología SÍ estaba lista</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(0,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "❄️", text: "2 inviernos de IA: años 70 y finales de los 80" },
                { y: 200, icon: "📄", text: "Informes críticos cortaron la financiación" },
                { y: 250, icon: "📉", text: "El campo casi desapareció por décadas" },
                { y: 300, icon: "🔥", text: "Big Data + GPUs rompieron el ciclo en 2012" },
                { y: 350, icon: "💡", text: "Lección: sin resultados reales, el dinero se va" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
