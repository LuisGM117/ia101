import { useState, useEffect } from "react";

export function LearnSistemasExpertos() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Sistemas Expertos</h2>
        <p className="text-muted-foreground text-lg">IAs que imitaban el conocimiento de un profesional</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">¿Qué es un Sistema Experto?</text>
              <rect x="200" y="100" width="400" height="120" rx="16" fill="hsl(180,60%,8%)" stroke="hsl(180,60%,30%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="140" textAnchor="middle" fill="hsl(180,60%,70%)" fontSize="15" fontWeight="600">Programa basado en reglas SI → ENTONCES</text>
              <text x="400" y="170" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">Captura el conocimiento de un experto humano</text>
              <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">en un área muy específica</text>
              {[
                { y: 270, text: "SI fiebre > 38° Y tos seca → posible gripe" },
                { y: 310, text: "SI presión baja Y mareo → revisar medicación" },
                { y: 350, text: "SI dolor pecho Y sudor → emergencia cardíaca" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*300}ms` }}>
                  <text x="400" y={item.y} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontFamily="monospace">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">MYCIN (1976): diagnosticaba infecciones bacterianas</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">Éxito Comercial (Años 80)</text>
              {[
                { y: 120, icon: "🏭", name: "XCON (DEC)", desc: "Configuraba computadoras, ahorró $40M/año" },
                { y: 190, icon: "🏥", name: "MYCIN", desc: "Mejor que médicos juniors en diagnóstico" },
                { y: 260, icon: "⛽", name: "Dipmeter Advisor", desc: "Interpretaba datos de pozos petroleros" },
                { y: 330, icon: "💰", name: "Industria", desc: "Mercado de $1 billón en 1988" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="130" y={item.y} fontSize="28">{item.icon}</text>
                  <text x="175" y={item.y-5} fill="hsl(180,60%,65%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="175" y={item.y+18} fill="hsl(0,0%,65%)" fontSize="13">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">El primer boom comercial real de la IA</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">¿Por qué cayeron?</text>
              {[
                { y: 140, icon: "📝", text: "Miles de reglas manuales, imposibles de mantener" },
                { y: 200, icon: "🔒", text: "No aprendían: solo seguían reglas programadas" },
                { y: 260, icon: "💻", text: "Requerían hardware especializado carísimo (LISP machines)" },
                { y: 320, icon: "🌍", text: "No podían manejar incertidumbre del mundo real" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="150" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="195" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Su caída provocó el segundo Invierno de la IA</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(180,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "📋", text: "Reglas SI→ENTONCES escritas por humanos" },
                { y: 200, icon: "🏆", text: "Gran éxito comercial en los años 80" },
                { y: 250, icon: "📉", text: "Imposibles de escalar y mantener" },
                { y: 300, icon: "🔄", text: "Reemplazados por Machine Learning (aprende de datos)" },
                { y: 350, icon: "💡", text: "Lección: reglas manuales no escalan" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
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
