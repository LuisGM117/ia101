import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnMoE() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const ti = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(ti); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Mixture of Experts (MoE)</h2>
        <p className="text-muted-foreground text-lg">{en ? "A team of mini-experts instead of one giant brain" : "Un equipo de mini-expertos en lugar de un cerebro gigante"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowAmber"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <linearGradient id="gradAmber" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="hsl(35,90%,50%)"/><stop offset="100%" stopColor="hsl(25,85%,45%)"/></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {/* Step 0: Dense vs MoE */}
          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Dense Model vs MoE" : "Modelo Denso vs MoE"}</text>
              
              <rect x="50" y="90" width="330" height="280" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="215" y="125" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="bold">{en ? "Dense (GPT-4)" : "Denso (GPT-4)"}</text>
              <text x="215" y="150" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "100% of model activates always" : "100% del modelo se activa siempre"}</text>
              
              {/* Dense grid - all lit */}
              {Array.from({length: 48}).map((_, i) => (
                <rect key={i} x={80+(i%8)*32} y={170+Math.floor(i/8)*30} width="26" height="22" rx="4" fill="hsl(0,60%,20%)" stroke="hsl(0,60%,35%)" strokeWidth="0.8" opacity={animate?0.8:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*20}ms` }}/>
              ))}

              <rect x="420" y="90" width="330" height="280" rx="16" fill="hsl(35,90%,4%)" stroke="hsl(35,90%,35%)" strokeWidth="1.5" filter="url(#glowAmber)" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="585" y="125" textAnchor="middle" fill="hsl(35,90%,60%)" fontSize="16" fontWeight="bold">MoE (DeepSeek, Mixtral)</text>
              <text x="585" y="150" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "Only 2-8 experts activate" : "Solo 2-8 expertos se activan"}</text>
              
              {/* MoE grid - only some lit */}
              {Array.from({length: 48}).map((_, i) => {
                const active = [5,6,13,14,21,22,29,30].includes(i);
                return <rect key={i} x={450+(i%8)*32} y={170+Math.floor(i/8)*30} width="26" height="22" rx="4" fill={active?"hsl(35,90%,20%)":"hsl(0,0%,12%)"} stroke={active?"hsl(35,90%,45%)":"hsl(0,0%,18%)"} strokeWidth={active?1:0.5} opacity={animate?(active?1:0.4):0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*20+200}ms` }}/>;
              })}
              
              <text x="400" y="420" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Same knowledge, less computation" : "Mismo conocimiento, menos computación"}</text>
              <text x="400" y="445" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "Like consulting specialists instead of a generalist" : "Como consultar especialistas en vez de un generalista"}</text>
            </g>
          )}

          {/* Step 1: How Router works */}
          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "The Router: The Brain" : "El Router: El Cerebro"}</text>
              
              <rect x="60" y="160" width="160" height="70" rx="14" fill="hsl(35,90%,8%)" stroke="hsl(35,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="140" y="190" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">📝 {en ? '"Write code"' : '"Escribe código"'}</text>
              <text x="140" y="212" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">Input</text>
              
              <rect x="290" y="155" width="140" height="80" rx="14" fill="hsl(35,90%,12%)" stroke="hsl(35,90%,45%)" strokeWidth="2" filter="url(#glowAmber)" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="360" y="188" textAnchor="middle" fill="hsl(35,90%,70%)" fontSize="16" fontWeight="bold">🔀 Router</text>
              <text x="360" y="210" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? "Decides which" : "Decide cuáles"}</text>
              <text x="360" y="225" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? "experts to use" : "expertos usar"}</text>
              
              <line x1="220" y1="195" x2="290" y2="195" stroke="hsl(35,90%,40%)" strokeWidth="2"/>
              
              {[
                { y: 100, label: en?"📐 Math":"📐 Matemáticas", active: false },
                { y: 170, label: en?"💻 Code":"💻 Código", active: true },
                { y: 240, label: en?"📝 Writing":"📝 Escritura", active: false },
                { y: 310, label: en?"🔧 Logic":"🔧 Lógica", active: true },
                { y: 380, label: en?"🌍 Language":"🌍 Idiomas", active: false },
              ].map((exp, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*180}ms` }}>
                  <line x1="430" y1="195" x2="530" y2={exp.y+20} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,15%)"} strokeWidth={exp.active ? 2.5 : 1}/>
                  <rect x="530" y={exp.y} width="180" height="40" rx="10" fill={exp.active ? "hsl(35,90%,10%)" : "hsl(0,0%,10%)"} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,18%)"} strokeWidth={exp.active ? 2 : 1}/>
                  <text x="620" y={exp.y+25} textAnchor="middle" fill={exp.active ? "hsl(35,90%,70%)" : "hsl(0,0%,35%)"} fontSize="13" fontWeight={exp.active?"600":"400"}>{exp.label}</text>
                  {exp.active && <text x="720" y={exp.y+25} fill="hsl(35,90%,55%)" fontSize="10" fontWeight="bold">✓ ACTIVE</text>}
                </g>
              ))}
            </g>
          )}

          {/* Step 2: Numbers behind MoE */}
          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "The Numbers" : "Los Números"}</text>
              
              {/* DeepSeek example */}
              <rect x="100" y="90" width="600" height="120" rx="16" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="400" y="120" textAnchor="middle" fill="hsl(35,90%,60%)" fontSize="18" fontWeight="bold">DeepSeek R1</text>
              <text x="250" y="155" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14">{en ? "Total:" : "Total:"} <tspan fontWeight="700" fill="hsl(35,90%,55%)">671B</tspan> {en ? "params" : "parámetros"}</text>
              <text x="550" y="155" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14">{en ? "Active:" : "Activos:"} <tspan fontWeight="700" fill="hsl(160,70%,50%)">37B</tspan> {en ? "per query" : "por consulta"}</text>
              <text x="400" y="185" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "= Only 5.5% of the model works per question" : "= Solo el 5.5% del modelo trabaja por pregunta"}</text>

              {/* Mixtral */}
              <rect x="100" y="230" width="600" height="100" rx="16" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,20%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="400" y="265" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="16" fontWeight="bold">Mixtral 8x7B</text>
              <text x="250" y="300" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13">{en ? "Total:" : "Total:"} <tspan fontWeight="700" fill="hsl(35,90%,50%)">46.7B</tspan></text>
              <text x="550" y="300" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13">{en ? "Active:" : "Activos:"} <tspan fontWeight="700" fill="hsl(160,70%,50%)">12.9B</tspan></text>

              <text x="400" y="380" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "8 experts × 7B each = 2 active per query" : "8 expertos × 7B cada uno = 2 activos por consulta"}</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Performance of a large model at a fraction of the cost" : "Rendimiento de modelo grande a fracción del costo"}</text>
            </g>
          )}

          {/* Step 3: Expert specialization */}
          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Expert Specialization" : "Especialización de Expertos"}</text>
              
              {[
                { q: en?'"Translate to French"':'"Traduce al francés"', experts: [en?"🌍 Language":"🌍 Idiomas", en?"📝 Writing":"📝 Escritura"], y: 100 },
                { q: en?'"Debug this Python"':'"Debuggea este Python"', experts: [en?"💻 Code":"💻 Código", en?"🔧 Logic":"🔧 Lógica"], y: 200 },
                { q: en?'"Solve this integral"':'"Resuelve esta integral"', experts: [en?"📐 Math":"📐 Matemáticas", en?"🔧 Logic":"🔧 Lógica"], y: 300 },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="60" y={item.y} width="250" height="55" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,22%)" strokeWidth="1"/>
                  <text x="185" y={item.y+32} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="13">{item.q}</text>
                  <line x1="310" y1={item.y+28} x2="400" y2={item.y+28} stroke="hsl(35,90%,30%)" strokeWidth="1.5" strokeDasharray="4 3"/>
                  <text x="355" y={item.y+24} fill="hsl(35,90%,50%)" fontSize="10">→</text>
                  {item.experts.map((exp, j) => (
                    <g key={j}>
                      <rect x={410+j*170} y={item.y+5} width="155" height="45" rx="10" fill="hsl(35,90%,8%)" stroke="hsl(35,90%,35%)" strokeWidth="1.5"/>
                      <text x={487+j*170} y={item.y+33} textAnchor="middle" fill="hsl(35,90%,65%)" fontSize="13" fontWeight="600">{exp}</text>
                    </g>
                  ))}
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Different questions activate different expert combinations" : "Diferentes preguntas activan combinaciones distintas de expertos"}</text>
            </g>
          )}

          {/* Step 4: Advantages */}
          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Advantages of MoE" : "Ventajas del MoE"}</text>
              {[
                { icon: "⚡", es: "Más rápido: solo activa parte del modelo", en: "Faster: only activates part of the model", stat: "~5x" },
                { icon: "💰", es: "Más barato: menos computación por query", en: "Cheaper: less computation per query", stat: "~3x" },
                { icon: "🧠", es: "Más conocimiento total que un modelo denso", en: "More total knowledge than a dense model", stat: "18x" },
                { icon: "📈", es: "Escala mejor: agregar expertos es más fácil", en: "Scales better: adding experts is easier", stat: "+∞" },
                { icon: "🌱", es: "Menos energía y huella de carbono", en: "Less energy and carbon footprint", stat: "🌍" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="80" y={95+i*68} width="550" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(35,90%,15%)" strokeWidth="1"/>
                  <text x="115" y={127+i*68} fontSize="22">{item.icon}</text>
                  <text x="155" y={127+i*68} fill="hsl(0,0%,80%)" fontSize="14">{en ? item.en : item.es}</text>
                  <rect x="650" y={105+i*68} width="65" height="32" rx="8" fill="hsl(35,90%,10%)" stroke="hsl(35,90%,30%)" strokeWidth="1"/>
                  <text x="682" y={127+i*68} textAnchor="middle" fill="hsl(35,90%,60%)" fontSize="14" fontWeight="bold">{item.stat}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Challenges */}
          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Challenges of MoE" : "Desafíos del MoE"}</text>
              {[
                { icon: "💾", es: "Requiere más memoria (todos los expertos en RAM)", en: "Requires more memory (all experts in RAM)" },
                { icon: "🔀", es: "El router puede cometer errores de asignación", en: "Router can make assignment mistakes" },
                { icon: "⚖️", es: "Balancear carga: evitar expertos sobrecargados", en: "Load balancing: avoid overloaded experts" },
                { icon: "🔧", es: "Más complejo de entrenar y depurar", en: "More complex to train and debug" },
                { icon: "📡", es: "Difícil de distribuir en múltiples GPUs", en: "Hard to distribute across multiple GPUs" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*65} width="600" height="48" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,40%,20%)" strokeWidth="1"/>
                  <text x="135" y={125+i*65} fontSize="20">{item.icon}</text>
                  <text x="175" y={125+i*65} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Despite challenges, MoE is the dominant trend" : "A pesar de los desafíos, MoE es la tendencia dominante"}</text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "👥", es: "Equipo de expertos especializados", en: "Team of specialized experts" },
                { icon: "🔀", es: "Un router decide qué expertos activar", en: "A router decides which experts to activate" },
                { icon: "⚡", es: "Solo 2-8 expertos trabajan por pregunta", en: "Only 2-8 experts work per question" },
                { icon: "💰", es: "Mismo conocimiento, menos costo computacional", en: "Same knowledge, less computational cost" },
                { icon: "🏆", es: "DeepSeek y Mixtral usan esta arquitectura", en: "DeepSeek and Mixtral use this architecture" },
                { icon: "🔮", es: "Tendencia dominante en modelos 2024-2025", en: "Dominant trend in 2024-2025 models" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.previous")}</button>
        <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.next")}</button>
      </div>
    </div>
  );
}
