import { useState, useEffect } from "react";

export function LearnEspacioLatente() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Espacio Latente</h2>
        <p className="text-muted-foreground text-lg">El "mundo mental" donde la IA guarda los conceptos</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="22" fontWeight="bold">¿Qué es el Espacio Latente?</text>
              <text x="400" y="130" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-700">Un universo matemático donde viven las "ideas" de la IA</text>
              {/* Abstract space visualization */}
              <circle cx="400" cy="280" r="130" fill="hsl(290,70%,5%)" stroke="hsl(290,70%,25%)" strokeWidth="1" strokeDasharray="4 4" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { cx: 340, cy: 230, label: "🐱 gato" },
                { cx: 370, cy: 260, label: "🐯 tigre" },
                { cx: 430, cy: 310, label: "🐕 perro" },
                { cx: 480, cy: 250, label: "🚗 auto" },
                { cx: 460, cy: 340, label: "🐺 lobo" },
                { cx: 320, cy: 330, label: "🏠 casa" },
              ].map((dot, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <circle cx={dot.cx} cy={dot.cy} r="4" fill="hsl(290,70%,55%)" />
                  <text x={dot.cx+10} y={dot.cy+4} fill="hsl(0,0%,70%)" fontSize="11">{dot.label}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Conceptos similares están cerca, diferentes están lejos</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="22" fontWeight="bold">Compresión de Ideas</text>
              {/* Input → Latent → Output */}
              <rect x="50" y="150" width="180" height="200" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="140" y="185" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontWeight="600">Datos reales</text>
              <text x="140" y="230" textAnchor="middle" fontSize="30">📷🎵📝</text>
              <text x="140" y="280" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">Imágenes, audio, texto</text>
              <text x="140" y="310" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">(alta dimensión)</text>

              <text x="310" y="250" textAnchor="middle" fill="hsl(290,70%,50%)" fontSize="24">→</text>

              <rect x="340" y="180" width="120" height="140" rx="16" fill="hsl(290,70%,10%)" stroke="hsl(290,70%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700">
                <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
              </rect>
              <text x="400" y="230" textAnchor="middle" fill="hsl(290,70%,70%)" fontSize="13" fontWeight="600">Espacio</text>
              <text x="400" y="250" textAnchor="middle" fill="hsl(290,70%,70%)" fontSize="13" fontWeight="600">Latente</text>
              <text x="400" y="280" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">(comprimido)</text>

              <text x="490" y="250" textAnchor="middle" fill="hsl(290,70%,50%)" fontSize="24">→</text>

              <rect x="520" y="150" width="180" height="200" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-900" />
              <text x="610" y="185" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontWeight="600">Generación</text>
              <text x="610" y="230" textAnchor="middle" fontSize="30">✨🎨💬</text>
              <text x="610" y="280" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">Nuevas imágenes, texto</text>
              <text x="610" y="310" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">(reconstruido)</text>

              <text x="400" y="430" textAnchor="middle" fill="hsl(290,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">La IA comprime la realidad → la reconstruye desde el espacio latente</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="22" fontWeight="bold">¿Por qué importa?</text>
              {[
                { y: 130, icon: "🎨", text: "DALL-E navega el espacio latente para crear imágenes" },
                { y: 190, icon: "💬", text: "GPT busca en su espacio latente la siguiente palabra" },
                { y: 250, icon: "🔍", text: "Búsqueda semántica: encontrar cosas por significado" },
                { y: 310, icon: "🧬", text: "AlphaFold: espacio latente de formas de proteínas" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="140" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="185" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">Todo modelo generativo trabaja en un espacio latente</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(290,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🌌", text: "Universo matemático donde la IA guarda conceptos" },
                { y: 200, icon: "📐", text: "Comprime información compleja en coordenadas" },
                { y: 250, icon: "🤝", text: "Cosas similares están cerca en este espacio" },
                { y: 300, icon: "✨", text: "La IA genera contenido navegando este espacio" },
                { y: 350, icon: "🧠", text: "Es el \"cerebro interno\" de cada modelo" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
