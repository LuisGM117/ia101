import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnPesosAbiertos() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Open Weights vs Open Source" : "Pesos Abiertos vs Código Abierto"}</h2>
        <p className="text-muted-foreground text-lg">{en ? 'Are "free" models really Open Source?' : '¿Son realmente "Open Source" los modelos libres?'}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowEmerald"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {/* Step 0: What is shared */}
          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "What Gets Shared?" : "¿Qué se comparte?"}</text>
              
              <rect x="50" y="90" width="330" height="310" rx="16" fill="hsl(140,60%,4%)" stroke="hsl(140,60%,35%)" strokeWidth="1.5" filter="url(#glowEmerald)" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="215" y="125" textAnchor="middle" fill="hsl(140,60%,60%)" fontSize="16" fontWeight="bold">{en ? "Open Weights" : "Pesos Abiertos"}</text>
              <text x="215" y="148" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "(what most do)" : "(lo que hace la mayoría)"}</text>
              {[
                { icon: "✅", es: "El cerebro final (pesos)", en: "The final brain (weights)" },
                { icon: "✅", es: "Puedes usarlo localmente", en: "You can use it locally" },
                { icon: "❌", es: "NO el código de entrenamiento", en: "NOT the training code" },
                { icon: "❌", es: "NO los datos de entrenamiento", en: "NOT the training data" },
                { icon: "❌", es: "NO puedes replicar el proceso", en: "Can NOT replicate the process" },
              ].map((item, i) => (
                <text key={i} x="95" y={185+i*35} fill="hsl(0,0%,65%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*100}ms` }}>{item.icon} {en ? item.en : item.es}</text>
              ))}

              <rect x="420" y="90" width="330" height="310" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="585" y="125" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="16" fontWeight="bold">{en ? "True Open Source" : "Open Source Real"}</text>
              <text x="585" y="148" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11">{en ? "(very rare)" : "(muy raro)"}</text>
              {[
                { icon: "✅", es: "El cerebro (pesos)", en: "The brain (weights)" },
                { icon: "✅", es: "Código de entrenamiento", en: "Training code" },
                { icon: "✅", es: "Dataset de entrenamiento", en: "Training dataset" },
                { icon: "✅", es: "Instrucciones completas", en: "Full instructions" },
                { icon: "✅", es: "Totalmente reproducible", en: "Fully reproducible" },
              ].map((item, i) => (
                <text key={i} x="465" y={185+i*35} fill="hsl(0,0%,65%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*100+200}ms` }}>{item.icon} {en ? item.en : item.es}</text>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? 'Most "open source AIs" only share weights' : 'La mayoría de "IAs open source" solo comparten pesos'}</text>
            </g>
          )}

          {/* Step 1: Openness spectrum */}
          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Openness Spectrum" : "Espectro de Apertura"}</text>
              
              {/* Gradient bar */}
              <rect x="100" y="85" width="600" height="18" rx="9" fill="hsl(0,0%,12%)" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <rect x="100" y="85" width="600" height="18" rx="9" fill="url(#spectrumGrad)" opacity={animate?0.6:0} className="transition-opacity duration-700"/>
              <linearGradient id="spectrumGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="hsl(0,60%,40%)"/><stop offset="50%" stopColor="hsl(45,80%,45%)"/><stop offset="100%" stopColor="hsl(140,60%,45%)"/></linearGradient>
              <text x="100" y="80" fill="hsl(0,60%,50%)" fontSize="10" fontWeight="600">{en ? "CLOSED" : "CERRADO"}</text>
              <text x="700" y="80" textAnchor="end" fill="hsl(140,60%,50%)" fontSize="10" fontWeight="600">{en ? "OPEN" : "ABIERTO"}</text>

              {[
                { y: 135, name: "GPT-4 (OpenAI)", level: en?"🔒 Closed":"🔒 Cerrado", x_pos: 110, color: "hsl(0,60%,40%)" },
                { y: 195, name: "Claude (Anthropic)", level: en?"🔒 Closed":"🔒 Cerrado", x_pos: 130, color: "hsl(0,60%,40%)" },
                { y: 255, name: "Llama 3 (Meta)", level: en?"🔓 Open weights":"🔓 Pesos abiertos", x_pos: 400, color: "hsl(45,80%,45%)" },
                { y: 315, name: "Mistral (Mistral AI)", level: en?"🔓 Open weights":"🔓 Pesos abiertos", x_pos: 420, color: "hsl(45,80%,45%)" },
                { y: 375, name: "OLMo (AI2)", level: en?"✅ True open source":"✅ Open source real", x_pos: 680, color: "hsl(140,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="100" y={item.y+5} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.name}</text>
                  <circle cx={item.x_pos} cy={item.y+25} r="6" fill={item.color} stroke="hsl(0,0%,30%)" strokeWidth="1"/>
                  <line x1="100" y1={item.y+25} x2={item.x_pos-8} y2={item.y+25} stroke={item.color} strokeWidth="3" rx="2" opacity="0.5"/>
                  <text x="100" y={item.y+45} fill="hsl(0,0%,50%)" fontSize="11">{item.level}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 2: The layers */}
          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Layers of an AI Model" : "Capas de un Modelo de IA"}</text>
              
              {[
                { y: 100, label: en?"Model Weights":"Pesos del Modelo", desc: en?"The trained brain itself":"El cerebro entrenado", shared: en?"Most share":"La mayoría comparte", icon: "🧠", color: "hsl(140,60%,35%)" },
                { y: 170, label: en?"Training Code":"Código de Entrenamiento", desc: en?"How it was trained":"Cómo fue entrenado", shared: en?"Some share":"Algunos comparten", icon: "💻", color: "hsl(45,80%,40%)" },
                { y: 240, label: en?"Training Data":"Datos de Entrenamiento", desc: en?"What it learned from":"De qué aprendió", shared: en?"Rarely shared":"Raramente comparten", icon: "📊", color: "hsl(20,70%,40%)" },
                { y: 310, label: en?"Full Pipeline":"Pipeline Completo", desc: en?"Reproduce everything":"Reproducir todo", shared: en?"Almost nobody":"Casi nadie", icon: "🔄", color: "hsl(0,60%,40%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={item.y} width="640" height="55" rx="12" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.5"/>
                  <text x="115" y={item.y+33} fontSize="22">{item.icon}</text>
                  <text x="155" y={item.y+25} fill="hsl(0,0%,85%)" fontSize="14" fontWeight="600">{item.label}</text>
                  <text x="155" y={item.y+44} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                  <text x="680" y={item.y+33} textAnchor="end" fill={item.color} fontSize="12" fontWeight="600">{item.shared}</text>
                </g>
              ))}
              <text x="400" y="420" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Each layer adds more transparency" : "Cada capa agrega más transparencia"}</text>
            </g>
          )}

          {/* Step 3: Licenses */}
          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Common Licenses" : "Licencias Comunes"}</text>
              {[
                { name: "Llama 3", license: "Llama Community License", perm: en?"✅ Free if <700M users":"✅ Gratis si <700M usuarios", restrict: en?"❌ Can't train competitors":"❌ No entrenar competidores", color: "hsl(30,80%,45%)" },
                { name: "Mistral", license: "Apache 2.0", perm: en?"✅ Fully permissive":"✅ Totalmente permisiva", restrict: en?"✅ Commercial use OK":"✅ Uso comercial OK", color: "hsl(200,60%,45%)" },
                { name: "Gemma", license: "Gemma Terms", perm: en?"✅ Free for most uses":"✅ Gratis para la mayoría", restrict: en?"❌ Google reserves rights":"❌ Google reserva derechos", color: "hsl(210,70%,45%)" },
                { name: "GPT-4", license: en?"Proprietary":"Propietaria", perm: en?"❌ API only":"❌ Solo vía API", restrict: en?"❌ Can't download model":"❌ No descargar modelo", color: "hsl(0,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={95+i*85} width="640" height="70" rx="12" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.2"/>
                  <text x="110" y={120+i*85} fill={item.color} fontSize="15" fontWeight="700">{item.name}</text>
                  <text x="250" y={120+i*85} fill="hsl(0,0%,60%)" fontSize="12">{item.license}</text>
                  <text x="110" y={145+i*85} fill="hsl(0,0%,60%)" fontSize="12">{item.perm}</text>
                  <text x="430" y={145+i*85} fill="hsl(0,0%,55%)" fontSize="12">{item.restrict}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="13" fontWeight="600">{en ? "Always read the license before using a model" : "Siempre lee la licencia antes de usar un modelo"}</text>
            </g>
          )}

          {/* Step 4: Why it matters */}
          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Why Does It Matter?" : "¿Por qué importa?"}</text>
              {[
                { icon: "🔍", es: "Sin datos/código, no puedes auditar sesgos", en: "Without data/code, you can't audit biases" },
                { icon: "🔬", es: "Sin reproducibilidad, no es ciencia real", en: "Without reproducibility, it's not real science" },
                { icon: "🏢", es: 'Empresas usan "open source" como marketing', en: 'Companies use "open source" as marketing' },
                { icon: "⚖️", es: "Debate: ¿debería exigirse transparencia total?", en: "Debate: should full transparency be required?" },
                { icon: "🛡️", es: "Seguridad: modelos opacos pueden ocultar problemas", en: "Security: opaque models can hide problems" },
                { icon: "🌍", es: "Democratización real requiere apertura total", en: "Real democratization requires full openness" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="100" y={90+i*58} width="600" height="44" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="135" y={118+i*58} fontSize="20">{item.icon}</text>
                  <text x="175" y={118+i*58} fill="hsl(0,0%,78%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Trend */}
          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "The Trend Toward Openness" : "La Tendencia Hacia la Apertura"}</text>
              
              {/* Vertical axis */}
              <line x1="120" y1="120" x2="120" y2="380" stroke="hsl(0,0%,25%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { year: "2020", event: en?"GPT-3: closed API only":"GPT-3: solo API cerrada", color: "hsl(0,60%,40%)" },
                { year: "2023", event: en?"Llama 2: open weights revolution":"Llama 2: revolución pesos abiertos", color: "hsl(45,80%,45%)" },
                { year: "2024", event: en?"Llama 3, Mistral, Qwen: open ecosystem":"Llama 3, Mistral, Qwen: ecosistema abierto", color: "hsl(80,60%,45%)" },
                { year: "2025", event: en?"OLMo, DBRX: pushing true open source":"OLMo, DBRX: empujando open source real", color: "hsl(140,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <circle cx={120} cy={140+i*70} r="9" fill={item.color} stroke="hsl(0,0%,7%)" strokeWidth="2"/>
                  <rect x={150} y={120+i*70} width={580} height={50} rx="10" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.2"/>
                  <text x="170" y={143+i*70} fill={item.color} fontSize="16" fontWeight="700">{item.year}</text>
                  <text x="240" y={152+i*70} fill="hsl(0,0%,80%)" fontSize="13">{item.event}</text>
                </g>
              ))}
              
              <text x="400" y="430" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "The industry is slowly moving toward more openness" : "La industria se mueve lentamente hacia más apertura"}</text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(140,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "🔓", es: "Pesos abiertos: puedes usar el modelo, no replicarlo", en: "Open weights: you can use the model, not replicate it" },
                { icon: "✅", es: "Open source real: todo disponible y reproducible", en: "True open source: everything available and reproducible" },
                { icon: "📊", es: "La mayoría (Llama, Mistral) solo abren pesos", en: "Most (Llama, Mistral) only share weights" },
                { icon: "🔍", es: "Sin datos ni código = sin auditoría real", en: "No data or code = no real audit" },
                { icon: "📜", es: "Siempre lee la licencia antes de usar", en: "Always read the license before using" },
                { icon: "🌍", es: "Tendencia: cada vez más apertura", en: "Trend: increasing openness" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
