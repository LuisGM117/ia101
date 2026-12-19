import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { LessonNav } from "./LessonNav";

export function LearnMoE() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const ti = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(ti); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Mixture of Experts (MoE)</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "A team of mini-experts instead of one giant brain" : "Un equipo de mini-expertos en lugar de un cerebro gigante"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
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
              <text x="215" y="125" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="bold">{en ? "Dense (Llama 3.1)" : "Denso (Llama 3.1)"}</text>
              <text x="215" y="150" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "100% of model activates always" : "100% del modelo se activa siempre"}</text>
              
              {/* Dense grid - all lit */}
              {Array.from({length: 48}).map((_, i) => (
                <rect key={i} x={80+(i%8)*32} y={170+Math.floor(i/8)*30} width="26" height="22" rx="4" fill="hsl(0,60%,20%)" stroke="hsl(0,60%,35%)" strokeWidth="0.8" opacity={animate?0.8:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*20}ms` }}/>
              ))}

              <rect x="420" y="90" width="330" height="280" rx="16" fill="hsl(35,90%,4%)" stroke="hsl(35,90%,35%)" strokeWidth="1.5" filter="url(#glowAmber)" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="585" y="125" textAnchor="middle" fill="hsl(35,90%,60%)" fontSize="16" fontWeight="bold">MoE (DeepSeek, Mixtral)</text>
              <text x="585" y="150" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "Only a few experts per token" : "Solo unos pocos expertos por token"}</text>
              
              {/* MoE grid - only some lit */}
              {Array.from({length: 48}).map((_, i) => {
                const active = [5,6,13,14,21,22,29,30].includes(i);
                return <rect key={i} x={450+(i%8)*32} y={170+Math.floor(i/8)*30} width="26" height="22" rx="4" fill={active?"hsl(35,90%,20%)":"hsl(0,0%,12%)"} stroke={active?"hsl(35,90%,45%)":"hsl(0,0%,18%)"} strokeWidth={active?1:0.5} opacity={animate?(active?1:0.4):0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*20+200}ms` }}/>;
              })}
              
              <text x="400" y="420" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Many parameters, little compute per token" : "Muchos parámetros, poco cómputo por token"}</text>
              <text x="400" y="445" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "Analogy: asking a few specialists instead of everyone" : "Analogía: consultar a unos pocos especialistas en vez de a todos"}</text>
            </g>
          )}

          {/* Step 1: How Router works */}
          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "The Router: The Brain" : "El Router: El Cerebro"}</text>
              
              <rect x="60" y="160" width="160" height="70" rx="14" fill="hsl(35,90%,8%)" stroke="hsl(35,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="140" y="190" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">📝 {en ? '"code"' : '"código"'}</text>
              <text x="140" y="212" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{en ? "One token" : "Un token"}</text>
              
              <rect x="290" y="155" width="140" height="80" rx="14" fill="hsl(35,90%,12%)" stroke="hsl(35,90%,45%)" strokeWidth="2" filter="url(#glowAmber)" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="360" y="188" textAnchor="middle" fill="hsl(35,90%,70%)" fontSize="16" fontWeight="bold">🔀 Router</text>
              <text x="360" y="210" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? "Decides which" : "Decide cuáles"}</text>
              <text x="360" y="225" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? "experts to use" : "expertos usar"}</text>
              
              <line x1="220" y1="195" x2="290" y2="195" stroke="hsl(35,90%,40%)" strokeWidth="2"/>
              
              {[
                { y: 100, label: en?"Expert 1":"Experto 1", active: false },
                { y: 170, label: en?"Expert 2":"Experto 2", active: true },
                { y: 240, label: en?"Expert 3":"Experto 3", active: false },
                { y: 310, label: en?"Expert 4":"Experto 4", active: true },
                { y: 380, label: en?"Expert 5":"Experto 5", active: false },
              ].map((exp, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*180}ms` }}>
                  <line x1="430" y1="195" x2="530" y2={exp.y+20} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,15%)"} strokeWidth={exp.active ? 2.5 : 1}/>
                  <rect x="530" y={exp.y} width="180" height="40" rx="10" fill={exp.active ? "hsl(35,90%,10%)" : "hsl(0,0%,10%)"} stroke={exp.active ? "hsl(35,90%,45%)" : "hsl(0,0%,18%)"} strokeWidth={exp.active ? 2 : 1}/>
                  <text x="620" y={exp.y+25} textAnchor="middle" fill={exp.active ? "hsl(35,90%,70%)" : "hsl(0,0%,35%)"} fontSize="13" fontWeight={exp.active?"600":"400"}>{exp.label}</text>
                  {exp.active && <text x="720" y={exp.y+25} fill="hsl(35,90%,55%)" fontSize="10" fontWeight="bold">{en ? "✓ ACTIVE" : "✓ ACTIVO"}</text>}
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
              <text x="550" y="155" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14">{en ? "Active:" : "Activos:"} <tspan fontWeight="700" fill="hsl(160,70%,50%)">37B</tspan> {en ? "per token" : "por token"}</text>
              <text x="400" y="185" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "= Only ~5.5% of the parameters work per token" : "= Solo ~5.5% de los parámetros trabaja por token"}</text>

              {/* Mixtral */}
              <rect x="100" y="230" width="600" height="100" rx="16" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,20%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="400" y="265" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="16" fontWeight="bold">Mixtral 8x7B</text>
              <text x="250" y="300" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13">{en ? "Total:" : "Total:"} <tspan fontWeight="700" fill="hsl(35,90%,50%)">46.7B</tspan></text>
              <text x="550" y="300" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13">{en ? "Active:" : "Activos:"} <tspan fontWeight="700" fill="hsl(160,70%,50%)">12.9B</tspan></text>

              <text x="400" y="380" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "8 experts per layer, 2 active per token" : "8 expertos por capa, 2 activos por token"}</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Performance of a large model at a fraction of the cost" : "Rendimiento de modelo grande a fracción del costo"}</text>
            </g>
          )}

          {/* Step 3: Expert specialization */}
          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Routing Is Per Token" : "El Ruteo es por Token"}</text>
              
              {[
                { q: en?'Token "Solve"':'Token "Resuelve"', experts: [en?"Expert 3":"Experto 3", en?"Expert 7":"Experto 7"], y: 100 },
                { q: en?'Token "this"':'Token "esta"', experts: [en?"Expert 1":"Experto 1", en?"Expert 3":"Experto 3"], y: 200 },
                { q: en?'Token "integral"':'Token "integral"', experts: [en?"Expert 5":"Experto 5", en?"Expert 8":"Experto 8"], y: 300 },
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
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Each token, in each layer, picks its experts — they don't specialize by topic" : "Cada token, en cada capa, elige sus expertos — no se especializan por tema"}</text>
            </g>
          )}

          {/* Step 4: Advantages */}
          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Advantages of MoE" : "Ventajas del MoE"}</text>
              {[
                { icon: "⚡", es: "Menos cómputo por token que un denso igual de grande", en: "Less compute per token than an equally large dense model", stat: "5.5%" },
                { icon: "💰", es: "Entrenar y servir sale más barato por token", en: "Cheaper to train and serve per token", stat: "💰" },
                { icon: "🧠", es: "Muchos parámetros totales con cómputo moderado", en: "Many total parameters with moderate compute", stat: "671B" },
                { icon: "📈", es: "Crece la capacidad sin crecer igual el cómputo", en: "Capacity grows faster than compute", stat: "📈" },
                { icon: "🌱", es: "Menos energía por token generado", en: "Less energy per generated token", stat: "🌍" },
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
                { icon: "💾", es: "Requiere más memoria (todos los expertos cargados)", en: "Requires more memory (all experts loaded)" },
                { icon: "🔀", es: "El router puede cometer errores de asignación", en: "Router can make assignment mistakes" },
                { icon: "⚖️", es: "Balancear carga: evitar expertos sobrecargados", en: "Load balancing: avoid overloaded experts" },
                { icon: "🔧", es: "Más complejo de entrenar y depurar", en: "More complex to train and debug" },
                { icon: "📡", es: "Repartir expertos entre GPUs exige mucha comunicación", en: "Spreading experts across GPUs needs heavy communication" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*65} width="600" height="48" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,40%,20%)" strokeWidth="1"/>
                  <text x="135" y={125+i*65} fontSize="20">{item.icon}</text>
                  <text x="175" y={125+i*65} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Despite the challenges, MoE is very popular in large models" : "A pesar de los desafíos, MoE es muy popular en modelos grandes"}</text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(35,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(35,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "👥", es: "Varias sub-redes 'expertas' en cada capa", en: "Several 'expert' sub-networks in each layer" },
                { icon: "🔀", es: "Un router elige qué expertos usa cada token", en: "A router picks which experts each token uses" },
                { icon: "⚡", es: "Solo unos pocos expertos se activan por token", en: "Only a few experts activate per token" },
                { icon: "💰", es: "Muchos parámetros, menos cómputo por token", en: "Many parameters, less compute per token" },
                { icon: "🏆", es: "DeepSeek y Mixtral usan esta arquitectura", en: "DeepSeek and Mixtral use this architecture" },
                { icon: "🔮", es: "Muy usado en modelos grandes desde 2024", en: "Widely used in large models since 2024" },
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
      <LessonNav step={step} maxSteps={maxSteps} setStep={setStep} />
    </div>
  );
}
