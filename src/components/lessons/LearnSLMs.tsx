import { useState, useEffect } from "react";

export function LearnSLMs() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">SLMs (Small Language Models)</h2>
        <p className="text-muted-foreground text-lg">Modelos pequeños y eficientes que funcionan sin internet</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">LLM vs SLM</text>
              <rect x="50" y="100" width="320" height="260" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(220,80%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="17" fontWeight="bold">LLM (Grande)</text>
              {["🏢 Servidores en la nube","💰 $20+/mes por usuario","🌐 Requiere internet","🧠 1,800B+ parámetros","⚡ Alta latencia"].map((t,i) => (
                <text key={i} x="120" y={175+i*30} fill="hsl(0,0%,65%)" fontSize="13">{t}</text>
              ))}

              <rect x="430" y="100" width="320" height="260" rx="16" fill="hsl(160,70%,5%)" stroke="hsl(160,70%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(160,70%,60%)" fontSize="17" fontWeight="bold">SLM (Pequeño)</text>
              {["📱 En tu teléfono/laptop","🆓 Gratis, local","✈️ Sin internet","🧠 1-13B parámetros","⚡ Baja latencia"].map((t,i) => (
                <text key={i} x="500" y={175+i*30} fill="hsl(0,0%,65%)" fontSize="13">{t}</text>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Menos potente pero más accesible y privado</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">Ejemplos de SLMs</text>
              {[
                { y: 120, icon: "🟣", name: "Phi-3 (Microsoft)", size: "3.8B params", use: "Corre en laptops" },
                { y: 190, icon: "🟠", name: "Llama 3.2 (Meta)", size: "1-3B params", use: "Diseñado para móviles" },
                { y: 260, icon: "🔵", name: "Gemma 2 (Google)", size: "2-9B params", use: "Open source" },
                { y: 330, icon: "⚫", name: "Mistral 7B", size: "7B params", use: "Mejor ratio calidad/tamaño" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="100" y={item.y} fontSize="20">{item.icon}</text>
                  <text x="135" y={item.y-5} fill="hsl(0,0%,85%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="135" y={item.y+18} fill="hsl(160,70%,50%)" fontSize="12">{item.size}</text>
                  <text x="400" y={item.y+5} fill="hsl(0,0%,55%)" fontSize="13">{item.use}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Cada vez son más capaces con menos parámetros</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">¿Para qué sirven?</text>
              {[
                { y: 130, icon: "📱", text: "Autocorrector inteligente en el teclado" },
                { y: 190, icon: "🏥", text: "IA médica en zonas sin internet" },
                { y: 250, icon: "🔒", text: "Procesamiento privado (datos no salen del dispositivo)" },
                { y: 310, icon: "🚗", text: "Asistentes en autos sin conexión" },
                { y: 370, icon: "💻", text: "Autocompletar código localmente (Copilot offline)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="190" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(160,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "📱", text: "Funcionan en tu celular o laptop sin internet" },
                { y: 200, icon: "🧠", text: "1-13B parámetros (vs 1,800B de GPT-4)" },
                { y: 250, icon: "🔒", text: "Datos privados: nunca salen de tu dispositivo" },
                { y: 300, icon: "⚡", text: "Rápidos, gratis y cada vez más capaces" },
                { y: 350, icon: "🔮", text: "El futuro: IA potente en cada dispositivo" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
