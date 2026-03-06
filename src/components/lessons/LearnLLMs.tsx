import { useState, useEffect } from "react";

export function LearnLLMs() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Modelos Fundacionales (LLMs)</h2>
        <p className="text-muted-foreground text-lg">Modelos gigantes de propósito general</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">¿Qué es un LLM?</text>
              <text x="400" y="90" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">Large Language Model — Modelo de Lenguaje Grande</text>
              <circle cx="400" cy="230" r="80" fill="hsl(220,80%,8%)" stroke="hsl(220,80%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700">
                <animate attributeName="r" values="78;82;78" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x="400" y="220" textAnchor="middle" fill="hsl(220,80%,70%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">LLM</text>
              <text x="400" y="245" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700">Billones de parámetros</text>
              {[
                { angle: -60, label: "Código" }, { angle: 0, label: "Texto" }, { angle: 60, label: "Análisis" },
                { angle: 120, label: "Traducción" }, { angle: 180, label: "Resumen" }, { angle: 240, label: "Chat" },
              ].map((item, i) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = 400 + Math.cos(rad) * 150;
                const y = 230 + Math.sin(rad) * 120;
                return (
                  <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                    <line x1={400+Math.cos(rad)*82} y1={230+Math.sin(rad)*82} x2={x} y2={y} stroke="hsl(220,80%,25%)" strokeWidth="1" strokeDasharray="4 4" />
                    <rect x={x-40} y={y-14} width="80" height="28" rx="8" fill="hsl(220,80%,12%)" stroke="hsl(220,80%,30%)" strokeWidth="1" />
                    <text x={x} y={y+4} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="12">{item.label}</text>
                  </g>
                );
              })}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Un solo modelo que hace muchas tareas diferentes</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">Los Principales LLMs</text>
              {[
                { y: 120, icon: "🟢", name: "GPT-4 (OpenAI)", params: "~1.8T params", note: "El más conocido" },
                { y: 185, icon: "🟣", name: "Claude (Anthropic)", params: "~200B+ params", note: "Énfasis en seguridad" },
                { y: 250, icon: "🔵", name: "Gemini (Google)", params: "~1T+ params", note: "Multimodal nativo" },
                { y: 315, icon: "🟠", name: "Llama (Meta)", params: "~405B params", note: "Pesos abiertos" },
                { y: 380, icon: "⚫", name: "DeepSeek R1", params: "~671B params", note: "MoE, razonamiento" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="100" y={item.y} fontSize="18">{item.icon}</text>
                  <text x="135" y={item.y} fill="hsl(0,0%,85%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="440" y={item.y} fill="hsl(220,80%,55%)" fontSize="13">{item.params}</text>
                  <text x="600" y={item.y} fill="hsl(0,0%,50%)" fontSize="12">{item.note}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">¿Por qué "Fundacionales"?</text>
              {[
                { y: 140, icon: "🏗️", text: "Son la base sobre la que se construyen aplicaciones" },
                { y: 200, icon: "🎓", text: "Pre-entrenados con internet → conocimiento general" },
                { y: 260, icon: "🔧", text: "Se pueden adaptar (fine-tune) para tareas específicas" },
                { y: 320, icon: "💰", text: "Costar $100M+ entrenar uno desde cero" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="140" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="185" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="420" textAnchor="middle" fill="hsl(220,80%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">ChatGPT, Copilot, Perplexity → todos usan un LLM por debajo</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(220,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🧠", text: "Modelos con billones de parámetros" },
                { y: 200, icon: "🌍", text: "Entrenados con internet → conocimiento general" },
                { y: 250, icon: "🔧", text: "Un modelo, muchas tareas (texto, código, análisis)" },
                { y: 300, icon: "🏗️", text: "Base de las aplicaciones de IA actuales" },
                { y: 350, icon: "💡", text: "GPT-4, Claude, Gemini, Llama, DeepSeek" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
