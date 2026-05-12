import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSLMs() {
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
        <h2 className="text-3xl font-bold text-foreground">SLMs (Small Language Models)</h2>
        <p className="text-muted-foreground text-lg">{en ? "Small efficient models that run without internet" : "Modelos pequeños y eficientes que funcionan sin internet"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowGreen"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <linearGradient id="gradGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="hsl(160,70%,45%)"/><stop offset="100%" stopColor="hsl(140,60%,40%)"/></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {/* Step 0: LLM vs SLM */}
          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">LLM vs SLM</text>
              
              <rect x="50" y="90" width="330" height="300" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(220,80%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="215" y="125" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="17" fontWeight="bold">LLM ({en?"Large":"Grande"})</text>
              {[
                { icon: "🏢", es: "Servidores en la nube", en: "Cloud servers" },
                { icon: "💰", es: "$20+/mes por usuario", en: "$20+/month per user" },
                { icon: "🌐", es: "Requiere internet", en: "Requires internet" },
                { icon: "🧠", es: "1,800B+ parámetros", en: "1,800B+ parameters" },
                { icon: "⚡", es: "Alta latencia", en: "High latency" },
              ].map((item, i) => (
                <text key={i} x="110" y={165+i*35} fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*100}ms` }}>{item.icon} {en ? item.en : item.es}</text>
              ))}

              <rect x="420" y="90" width="330" height="300" rx="16" fill="hsl(160,70%,4%)" stroke="hsl(160,70%,35%)" strokeWidth="1.5" filter="url(#glowGreen)" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="585" y="125" textAnchor="middle" fill="hsl(160,70%,60%)" fontSize="17" fontWeight="bold">SLM ({en?"Small":"Pequeño"})</text>
              {[
                { icon: "📱", es: "En tu teléfono/laptop", en: "On your phone/laptop" },
                { icon: "🆓", es: "Gratis, local", en: "Free, local" },
                { icon: "✈️", es: "Sin internet", en: "No internet needed" },
                { icon: "🧠", es: "1-13B parámetros", en: "1-13B parameters" },
                { icon: "⚡", es: "Baja latencia", en: "Low latency" },
              ].map((item, i) => (
                <text key={i} x="480" y={165+i*35} fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*100+200}ms` }}>{item.icon} {en ? item.en : item.es}</text>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Less powerful but more accessible and private" : "Menos potente pero más accesible y privado"}</text>
            </g>
          )}

          {/* Step 1: Size comparison */}
          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "Size Comparison" : "Comparación de Tamaño"}</text>
              {[
                { label: "GPT-4", params: "1,800B", w: 440, color: "hsl(220,80%,35%)", text: "hsl(220,80%,65%)" },
                { label: "Llama 3.1", params: "405B", w: 200, color: "hsl(30,70%,30%)", text: "hsl(30,70%,60%)" },
                { label: "Mistral 7B", params: "7B", w: 30, color: "hsl(160,70%,30%)", text: "hsl(160,70%,55%)" },
                { label: "Phi-3", params: "3.8B", w: 18, color: "hsl(160,70%,35%)", text: "hsl(160,70%,60%)" },
                { label: "Llama 3.2", params: "1B", w: 6, color: "hsl(160,70%,40%)", text: "hsl(160,70%,65%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="100" y={115+i*65} fill="hsl(0,0%,75%)" fontSize="14" fontWeight="500">{item.label}</text>
                  <rect x="250" y={100+i*65} width={animate ? item.w : 0} height="30" rx="6" fill={item.color} className="transition-all duration-1000" style={{ transitionDelay: `${i*200+200}ms` }}/>
                  <text x={260 + item.w + 10} y={120+i*65} fill={item.text} fontSize="12" fontWeight="700">{item.params}</text>
                </g>
              ))}
              <line x1="250" y1="85" x2="250" y2="420" stroke="hsl(0,0%,20%)" strokeWidth="1" strokeDasharray="3 3"/>
              <text x="400" y="440" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="13" fontWeight="600">{en ? "SLMs are 100-1800x smaller than LLMs" : "Los SLMs son 100-1800x más pequeños que los LLMs"}</text>
            </g>
          )}

          {/* Step 2: Main SLMs */}
          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "Popular SLMs" : "SLMs Populares"}</text>
              {[
                { icon: "🟣", name: "Phi-3 (Microsoft)", size: "3.8B", es: "Corre en laptops", en: "Runs on laptops", color: "hsl(270,60%,40%)" },
                { icon: "🟠", name: "Llama 3.2 (Meta)", size: "1-3B", es: "Diseñado para móviles", en: "Built for mobile", color: "hsl(30,80%,45%)" },
                { icon: "🔵", name: "Gemma 2 (Google)", size: "2-9B", es: "Open source", en: "Open source", color: "hsl(210,70%,45%)" },
                { icon: "⚫", name: "Mistral 7B", size: "7B", es: "Mejor ratio calidad/tamaño", en: "Best quality/size ratio", color: "hsl(0,0%,45%)" },
                { icon: "🟡", name: "Qwen 2.5 (Alibaba)", size: "0.5-7B", es: "Líder en benchmarks", en: "Benchmark leader", color: "hsl(50,80%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="80" y={90+i*62} width="640" height="48" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="110" y={120+i*62} fontSize="20">{item.icon}</text>
                  <text x="148" y={115+i*62} fill="hsl(0,0%,90%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <rect x="380" y={102+i*62} width="70" height="24" rx="6" fill="hsl(160,70%,8%)" stroke="hsl(160,70%,30%)" strokeWidth="1"/>
                  <text x="415" y={119+i*62} textAnchor="middle" fill="hsl(160,70%,55%)" fontSize="12" fontWeight="700">{item.size}</text>
                  <text x="470" y={119+i*62} fill="hsl(0,0%,55%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Getting more capable with fewer parameters" : "Cada vez más capaces con menos parámetros"}</text>
            </g>
          )}

          {/* Step 3: How they run locally */}
          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "How Do They Run Locally?" : "¿Cómo funcionan localmente?"}</text>
              
              {/* Pipeline */}
              {[
                { x: 120, icon: "📱", label: en?"Your device":"Tu dispositivo", sub: en?"Phone/Laptop":"Celular/Laptop" },
                { x: 320, icon: "📦", label: en?"Ollama / LM Studio":"Ollama / LM Studio", sub: en?"Runtime":"Motor" },
                { x: 520, icon: "🧠", label: en?"SLM Model":"Modelo SLM", sub: "GGUF / ONNX" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={item.x-70} y={130} width="140" height="80" rx="14" fill="hsl(160,70%,5%)" stroke="hsl(160,70%,30%)" strokeWidth="1.5"/>
                  <text x={item.x} y={160} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y={182} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="12" fontWeight="600">{item.label}</text>
                  <text x={item.x} y={198} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{item.sub}</text>
                  {i < 2 && <line x1={item.x+72} y1={170} x2={item.x+130} y2={170} stroke="hsl(160,70%,35%)" strokeWidth="2" markerEnd="url(#arrow)"/>}
                </g>
              ))}

              {/* Requirements */}
              <text x="400" y="270" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "Requirements" : "Requisitos"}</text>
              {[
                { icon: "💾", es: "4-16 GB de RAM", en: "4-16 GB RAM" },
                { icon: "💿", es: "2-8 GB de almacenamiento", en: "2-8 GB storage" },
                { icon: "🔌", es: "No requiere GPU (CPU funciona)", en: "No GPU needed (CPU works)" },
                { icon: "📶", es: "Cero internet necesario", en: "Zero internet needed" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150+500}ms` }}>
                  <text x="180" y={310+i*32} fontSize="16">{item.icon}</text>
                  <text x="210" y={310+i*32} fill="hsl(0,0%,70%)" fontSize="13">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 4: Use cases */}
          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "Real Use Cases" : "Casos de Uso Reales"}</text>
              {[
                { icon: "📱", es: "Autocorrector inteligente en el teclado", en: "Smart keyboard autocorrect" },
                { icon: "🏥", es: "IA médica en zonas sin internet", en: "Medical AI in areas without internet" },
                { icon: "🔒", es: "Datos nunca salen del dispositivo", en: "Data never leaves your device" },
                { icon: "🚗", es: "Asistentes en autos sin conexión", en: "In-car assistants without connection" },
                { icon: "💻", es: "Autocompletar código localmente", en: "Local code autocomplete" },
                { icon: "🌍", es: "Traducción offline en tiempo real", en: "Real-time offline translation" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x="100" y={90+i*55} width="600" height="42" rx="10" fill="hsl(0,0%,9%)" stroke="hsl(160,70%,15%)" strokeWidth="1"/>
                  <text x="135" y={117+i*55} fontSize="22">{item.icon}</text>
                  <text x="175" y={117+i*55} fill="hsl(0,0%,80%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="13" fontWeight="600">{en ? "Privacy + Speed + No cost = SLMs shine" : "Privacidad + Velocidad + Sin costo = SLMs brillan"}</text>
            </g>
          )}

          {/* Step 5: Quantization */}
          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "Quantization: The Secret" : "Cuantización: El Secreto"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Compress models to run on small devices" : "Comprimir modelos para correr en dispositivos pequeños"}</text>

              {[
                { label: "FP32 (Original)", size: "28 GB", w: 500, color: "hsl(0,60%,35%)", quality: "100%" },
                { label: "FP16 (Half)", size: "14 GB", w: 250, color: "hsl(40,70%,40%)", quality: "~99%" },
                { label: "INT8 (8-bit)", size: "7 GB", w: 125, color: "hsl(100,60%,35%)", quality: "~97%" },
                { label: "INT4 (4-bit)", size: "3.5 GB", w: 63, color: "hsl(160,70%,40%)", quality: "~93%" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="100" y={140+i*70} fill="hsl(0,0%,75%)" fontSize="13" fontWeight="500">{item.label}</text>
                  <rect x="280" y={125+i*70} width={animate ? item.w : 0} height="26" rx="6" fill={item.color} opacity="0.7" className="transition-all duration-1000" style={{ transitionDelay: `${i*250+200}ms` }}/>
                  <text x={290+item.w+8} y={143+i*70} fill="hsl(0,0%,60%)" fontSize="12" fontWeight="600">{item.size}</text>
                  <text x="720" y={143+i*70} textAnchor="end" fill="hsl(0,0%,50%)" fontSize="11">{en ? "Quality" : "Calidad"}: {item.quality}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "4-bit = 8x smaller with ~93% quality retained" : "4-bit = 8x más pequeño con ~93% de calidad"}</text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(160,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "📱", es: "Funcionan en celular o laptop sin internet", en: "Run on phone or laptop without internet" },
                { icon: "🧠", es: "1-13B parámetros (vs 1,800B de GPT-4)", en: "1-13B params (vs 1,800B of GPT-4)" },
                { icon: "🔒", es: "Datos privados: nunca salen del dispositivo", en: "Private data: never leaves your device" },
                { icon: "📦", es: "Cuantización los comprime hasta 8x", en: "Quantization compresses them up to 8x" },
                { icon: "⚡", es: "Rápidos, gratis y cada vez más capaces", en: "Fast, free, and increasingly capable" },
                { icon: "🔮", es: "El futuro: IA potente en cada dispositivo", en: "The future: powerful AI on every device" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(160,70%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
