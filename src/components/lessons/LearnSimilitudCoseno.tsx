import { useState, useEffect } from "react";

export function LearnSimilitudCoseno() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Similitud del Coseno</h2>
        <p className="text-muted-foreground text-lg">Cómo la IA mide si dos cosas significan lo mismo</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="22" fontWeight="bold">¿Qué mide?</text>
              <text x="400" y="90" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">El ángulo entre dos vectores en el espacio</text>
              {/* Axes */}
              <line x1="200" y1="380" x2="200" y2="100" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
              <line x1="200" y1="380" x2="600" y2="380" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
              {/* Vector A */}
              <line x1="200" y1="380" x2="500" y2="150" stroke="hsl(120,60%,50%)" strokeWidth="3" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="510" y="145" fill="hsl(120,60%,60%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">"Rey"</text>
              {/* Vector B */}
              <line x1="200" y1="380" x2="520" y2="200" stroke="hsl(200,70%,55%)" strokeWidth="3" opacity={animate?1:0} className="transition-opacity duration-900" />
              <text x="530" y="195" fill="hsl(200,70%,65%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-900">"Reina"</text>
              {/* Angle arc */}
              <path d="M 280 340 Q 290 310 310 295" fill="none" stroke="hsl(50,80%,55%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="320" y="320" fill="hsl(50,80%,65%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000">θ pequeño</text>
              <text x="320" y="340" fill="hsl(50,80%,55%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000">= muy similares</text>
              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Ángulo pequeño → coseno cercano a 1 → MUY similares</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="22" fontWeight="bold">Escala de Similitud</text>
              {[
                { score: "1.0", label: "Idénticos", example: "\"gato\" ↔ \"gato\"", color: "hsl(120,60%,50%)" },
                { score: "0.9", label: "Muy similar", example: "\"gato\" ↔ \"felino\"", color: "hsl(90,60%,50%)" },
                { score: "0.5", label: "Algo relacionado", example: "\"gato\" ↔ \"mascota\"", color: "hsl(50,80%,50%)" },
                { score: "0.1", label: "Poco relacionado", example: "\"gato\" ↔ \"avión\"", color: "hsl(20,70%,50%)" },
                { score: "0.0", label: "Sin relación", example: "\"gato\" ↔ \"logaritmo\"", color: "hsl(0,60%,50%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={110+i*70} width="600" height="55" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                  <rect x="100" y={110+i*70} width={parseInt(String(parseFloat(item.score)*600))} height="55" rx="10" fill={item.color} opacity="0.15" />
                  <text x="140" y={143+i*70} fill={item.color} fontSize="18" fontWeight="bold">{item.score}</text>
                  <text x="220" y={140+i*70} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.label}</text>
                  <text x="550" y={140+i*70} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">{item.example}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="22" fontWeight="bold">¿Dónde se usa?</text>
              {[
                { y: 130, icon: "🔍", text: "Búsqueda semántica (Google, ChatGPT)" },
                { y: 200, icon: "📊", text: "Sistemas de recomendación (Netflix, Spotify)" },
                { y: 270, icon: "🤖", text: "RAG: encontrar documentos relevantes para la IA" },
                { y: 340, icon: "🔄", text: "Detección de duplicados y plagio" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="150" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="195" y={item.y} fill="hsl(0,0%,80%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Es la métrica más usada en IA para comparar significados</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(50,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "📐", text: "Mide el ángulo entre dos vectores" },
                { y: 200, icon: "1️⃣", text: "Valor 1.0 = idénticos, 0.0 = sin relación" },
                { y: 250, icon: "🧠", text: "Permite buscar por significado, no por palabras" },
                { y: 300, icon: "🔍", text: "Base de búsqueda semántica y recomendaciones" },
                { y: 350, icon: "⚡", text: "Rápida de calcular, muy efectiva en la práctica" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
