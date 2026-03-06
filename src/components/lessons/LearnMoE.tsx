import { useState, useEffect } from "react";

export function LearnMoE() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Mixture of Experts (MoE)</h2>
        <p className="text-muted-foreground text-lg">Un equipo de mini-expertos en lugar de un cerebro gigante</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">Modelo Denso vs MoE</text>
              <rect x="50" y="100" width="320" height="200" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="16" fontWeight="bold">Modelo Denso (GPT-4)</text>
              <text x="210" y="165" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">100% del modelo se activa siempre</text>
              <rect x="90" y="190" width="240" height="60" rx="8" fill="hsl(0,60%,15%)" stroke="hsl(0,60%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="210" y="225" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="12">TODO el cerebro trabaja en TODO</text>

              <rect x="430" y="100" width="320" height="200" rx="16" fill="hsl(35,90%,5%)" stroke="hsl(35,90%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(35,90%,60%)" fontSize="16" fontWeight="bold">MoE (DeepSeek, Mixtral)</text>
              <text x="590" y="165" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Solo 2-8 expertos se activan</text>
              {[470, 530, 590, 650, 710].map((x, i) => (
                <rect key={i} x={x-20} y="190" width="40" height="60" rx="6" fill={i < 2 ? "hsl(35,90%,20%)" : "hsl(0,0%,12%)"} stroke={i < 2 ? "hsl(35,90%,45%)" : "hsl(0,0%,20%)"} strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700" />
              ))}
              <text x="590" y="275" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="11">Solo los relevantes se activan ⚡</text>
              <text x="400" y="380" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">MoE: mismo conocimiento, menos computación</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">¿Cómo funciona?</text>
              {/* Router */}
              <rect x="80" y="150" width="150" height="60" rx="12" fill="hsl(35,90%,10%)" stroke="hsl(35,90%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="155" y="175" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">📝 "Escribe código"</text>
              <text x="155" y="195" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">Input del usuario</text>
              {/* Router */}
              <rect x="300" y="150" width="120" height="60" rx="12" fill="hsl(35,90%,15%)" stroke="hsl(35,90%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="360" y="180" textAnchor="middle" fill="hsl(35,90%,70%)" fontSize="13" fontWeight="bold">🔀 Router</text>
              <text x="360" y="198" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">Decide expertos</text>
              <line x1="230" y1="180" x2="300" y2="180" stroke="hsl(35,90%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              {/* Experts */}
              {[
                { y: 100, label: "📐 Matemáticas", active: false },
                { y: 180, label: "💻 Código", active: true },
                { y: 260, label: "📝 Escritura", active: false },
                { y: 340, label: "🔧 Lógica", active: true },
              ].map((exp, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200}ms` }}>
                  <line x1="420" y1="180" x2="530" y2={exp.y+15} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,20%)"} strokeWidth={exp.active ? 2 : 1} />
                  <rect x="530" y={exp.y} width="150" height="30" rx="8" fill={exp.active ? "hsl(35,90%,12%)" : "hsl(0,0%,10%)"} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,20%)"} strokeWidth="1.5" />
                  <text x="605" y={exp.y+20} textAnchor="middle" fill={exp.active ? "hsl(35,90%,70%)" : "hsl(0,0%,40%)"} fontSize="12">{exp.label}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">El router envía solo a los expertos relevantes</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">Ventajas del MoE</text>
              {[
                { y: 130, icon: "⚡", text: "Más rápido: solo activa parte del modelo" },
                { y: 200, icon: "💰", text: "Más barato: menos computación por query" },
                { y: 270, icon: "🧠", text: "Más conocimiento total (671B params en DeepSeek)" },
                { y: 340, icon: "📊", text: "Solo usa ~37B activos por pregunta" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="150" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="195" y={item.y} fill="hsl(0,0%,80%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">DeepSeek R1: 671B params totales, solo 37B activos = eficiente</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "👥", text: "Equipo de expertos especializados" },
                { y: 200, icon: "🔀", text: "Un router decide qué expertos activar" },
                { y: 250, icon: "⚡", text: "Solo 2-8 expertos trabajan por pregunta" },
                { y: 300, icon: "💰", text: "Mismo conocimiento, menos costo computacional" },
                { y: 350, icon: "🏆", text: "DeepSeek y Mixtral usan esta arquitectura" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
