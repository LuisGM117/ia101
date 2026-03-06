import { useState, useEffect } from "react";

export function LearnPesosAbiertos() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Pesos Abiertos vs Código Abierto</h2>
        <p className="text-muted-foreground text-lg">¿Son realmente "Open Source" los modelos libres?</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">¿Qué se comparte?</text>
              <rect x="50" y="100" width="320" height="280" rx="16" fill="hsl(140,60%,5%)" stroke="hsl(140,60%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(140,60%,60%)" fontSize="16" fontWeight="bold">Pesos Abiertos</text>
              <text x="210" y="160" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">(lo que hace la mayoría)</text>
              {["✅ El cerebro final (pesos)","✅ Puedes usarlo localmente","❌ NO el código de entrenamiento","❌ NO los datos de entrenamiento","❌ NO puedes replicar el proceso"].map((t,i) => (
                <text key={i} x="100" y={195+i*30} fill="hsl(0,0%,70%)" fontSize="13">{t}</text>
              ))}

              <rect x="430" y="100" width="320" height="280" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,30%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="16" fontWeight="bold">Open Source Real</text>
              <text x="590" y="160" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">(muy raro)</text>
              {["✅ El cerebro (pesos)","✅ Código de entrenamiento","✅ Dataset de entrenamiento","✅ Instrucciones completas","✅ Totalmente reproducible"].map((t,i) => (
                <text key={i} x="480" y={195+i*30} fill="hsl(0,0%,70%)" fontSize="13">{t}</text>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">La mayoría de "IAs open source" solo comparten pesos</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">Espectro de Apertura</text>
              {[
                { y: 120, name: "GPT-4 (OpenAI)", level: "🔒 Cerrado", w: 50, color: "hsl(0,60%,40%)" },
                { y: 180, name: "Claude (Anthropic)", level: "🔒 Cerrado", w: 50, color: "hsl(0,60%,40%)" },
                { y: 240, name: "Llama 3 (Meta)", level: "🔓 Pesos abiertos", w: 350, color: "hsl(45,80%,45%)" },
                { y: 300, name: "Mistral (Mistral AI)", level: "🔓 Pesos abiertos", w: 350, color: "hsl(45,80%,45%)" },
                { y: 360, name: "OLMo (AI2)", level: "✅ Open Source real", w: 560, color: "hsl(140,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="120" y={item.y} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.name}</text>
                  <rect x="120" y={item.y+10} width={item.w} height="12" rx="4" fill={item.color} opacity="0.5" />
                  <text x="120" y={item.y+40} fill="hsl(0,0%,55%)" fontSize="12">{item.level}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">¿Por qué importa?</text>
              {[
                { y: 130, icon: "🔍", text: "Sin datos/código, no puedes auditar sesgos" },
                { y: 200, icon: "🔬", text: "Sin reproducibilidad, no es ciencia real" },
                { y: 270, icon: "🏢", text: "Empresas usan \"open source\" como marketing" },
                { y: 340, icon: "⚖️", text: "Debate activo: ¿debería exigirse transparencia total?" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="140" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="190" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">"Open weights" ≠ "Open source"</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(140,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🔓", text: "Pesos abiertos: puedes usar el modelo, no replicarlo" },
                { y: 200, icon: "✅", text: "Open source real: todo disponible y reproducible" },
                { y: 250, icon: "📊", text: "La mayoría (Llama, Mistral) solo abren pesos" },
                { y: 300, icon: "🔍", text: "Sin datos ni código = sin auditoría real" },
                { y: 350, icon: "💡", text: "Importante: leer la licencia antes de usar" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
