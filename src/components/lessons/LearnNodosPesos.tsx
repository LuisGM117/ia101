import { useState, useEffect } from "react";

export function LearnNodosPesos() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Nodos, Pesos y Sesgos</h2>
        <p className="text-muted-foreground text-lg">Las tres piezas fundamentales de una red neuronal</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="22" fontWeight="bold">¿Qué es un Nodo (Neurona)?</text>
              <circle cx="400" cy="220" r="60" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,45%)" strokeWidth="3" opacity={animate?1:0} className="transition-opacity duration-700">
                <animate attributeName="r" values="58;62;58" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x="400" y="210" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">Recibe</text>
              <text x="400" y="235" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">Procesa</text>
              <text x="400" y="260" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">Envía</text>
              {/* Inputs */}
              {[150, 220, 290].map((y, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-900">
                  <circle cx="200" cy={y} r="15" fill="hsl(260,70%,20%)" stroke="hsl(260,70%,35%)" strokeWidth="1.5" />
                  <line x1="215" y1={y} x2="340" y2="220" stroke="hsl(260,70%,30%)" strokeWidth="1.5" />
                </g>
              ))}
              {/* Output */}
              <line x1="460" y1="220" x2="600" y2="220" stroke="hsl(260,70%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <circle cx="620" cy="220" r="15" fill="hsl(260,70%,20%)" stroke="hsl(260,70%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="370" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">Inspirado en neuronas biológicas del cerebro</text>
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Recibe datos → los procesa → envía resultado</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="22" fontWeight="bold">Los Pesos (Weights)</text>
              <text x="400" y="90" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">Deciden qué tan importante es cada entrada</text>
              {/* Neuron with weights */}
              <circle cx="450" cy="250" r="50" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="450" y="255" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">Σ</text>
              {[
                { y: 170, label: "Precio", weight: "0.8", thick: 4 },
                { y: 250, label: "Color", weight: "0.1", thick: 1 },
                { y: 330, label: "Marca", weight: "0.6", thick: 3 },
              ].map((input, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="120" y={input.y-18} width="120" height="36" rx="8" fill="hsl(0,0%,12%)" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                  <text x="180" y={input.y+5} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="13">{input.label}</text>
                  <line x1="240" y1={input.y} x2="400" y2="250" stroke="hsl(260,70%,40%)" strokeWidth={input.thick} />
                  <text x="310" y={input.y - 8} textAnchor="middle" fill="hsl(260,70%,65%)" fontSize="12" fontWeight="bold">w={input.weight}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(260,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Línea gruesa = peso alto = más importante</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="22" fontWeight="bold">El Sesgo (Bias)</text>
              <text x="400" y="130" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-700">Resultado = (entradas × pesos) + sesgo</text>
              <rect x="150" y="160" width="500" height="80" rx="12" fill="hsl(260,70%,8%)" stroke="hsl(260,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-700">(0.8×precio + 0.1×color + 0.6×marca)</text>
              <text x="400" y="225" textAnchor="middle" fill="hsl(260,70%,65%)" fontSize="16" fontFamily="monospace" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-900">+ bias (0.3)</text>
              <text x="400" y="300" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-1000">El sesgo es como un "ajuste fino"</text>
              <text x="400" y="330" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">Permite que la neurona se active incluso con entradas bajas</text>
              <text x="400" y="400" textAnchor="middle" fill="hsl(260,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Analogía: el sesgo es como el "umbral de activación"</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(260,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🔵", text: "Nodo: recibe datos, los procesa y envía resultado" },
                { y: 200, icon: "⚖️", text: "Peso: qué tan importante es cada entrada" },
                { y: 250, icon: "🎚️", text: "Sesgo: ajuste fino que controla la activación" },
                { y: 300, icon: "🧮", text: "Fórmula: resultado = Σ(entrada × peso) + sesgo" },
                { y: 350, icon: "🧠", text: "Millones de estos = una red neuronal" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
