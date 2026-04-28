import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnLLMs() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Foundation Models (LLMs)" : "Modelos Fundacionales (LLMs)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Giant general-purpose models" : "Modelos gigantes de propósito general"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowBlue"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <linearGradient id="gradBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="hsl(220,80%,50%)"/><stop offset="100%" stopColor="hsl(260,70%,50%)"/></linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%"><stop offset="0%" stopColor="hsl(220,80%,30%)" stopOpacity="0.6"/><stop offset="100%" stopColor="hsl(220,80%,10%)" stopOpacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {/* Step 0: What is an LLM */}
          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "What is an LLM?" : "¿Qué es un LLM?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Large Language Model — Giant Language Model" : "Large Language Model — Modelo de Lenguaje Grande"}</text>
              
              <circle cx="400" cy="230" r="90" fill="url(#coreGlow)" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <circle cx="400" cy="230" r="70" fill="hsl(220,80%,8%)" stroke="url(#gradBlue)" strokeWidth="2.5" filter="url(#glowBlue)" opacity={animate?1:0} className="transition-opacity duration-700">
                <animate attributeName="r" values="68;73;68" dur="4s" repeatCount="indefinite"/>
              </circle>
              <text x="400" y="222" textAnchor="middle" fill="hsl(220,80%,75%)" fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">LLM</text>
              <text x="400" y="245" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "Trillions of parameters" : "Billones de parámetros"}</text>
              
              {[
                { angle: -90, es: "Chat", en: "Chat" },
                { angle: -30, es: "Código", en: "Code" },
                { angle: 30, es: "Análisis", en: "Analysis" },
                { angle: 90, es: "Traducción", en: "Translation" },
                { angle: 150, es: "Resumen", en: "Summary" },
                { angle: 210, es: "Texto", en: "Text" },
              ].map((item, i) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = 400 + Math.cos(rad) * 155;
                const y = 230 + Math.sin(rad) * 125;
                return (
                  <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*120}ms` }}>
                    <line x1={400+Math.cos(rad)*72} y1={230+Math.sin(rad)*72} x2={x} y2={y} stroke="hsl(220,80%,25%)" strokeWidth="1" strokeDasharray="4 3"/>
                    <rect x={x-42} y={y-15} width="84" height="30" rx="10" fill="hsl(220,80%,10%)" stroke="hsl(220,80%,30%)" strokeWidth="1"/>
                    <text x={x} y={y+4} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="12">{en ? item.en : item.es}</text>
                  </g>
                );
              })}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "A single model that handles many different tasks" : "Un solo modelo que hace muchas tareas diferentes"}</text>
            </g>
          )}

          {/* Step 1: Scale visualization */}
          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "The Scale of LLMs" : "La Escala de los LLMs"}</text>
              {[
                { y: 100, label: "GPT-2 (2019)", params: "1.5B", w: 30, color: "hsl(220,60%,35%)" },
                { y: 155, label: "GPT-3 (2020)", params: "175B", w: 120, color: "hsl(220,70%,40%)" },
                { y: 210, label: "Llama 3 (2024)", params: "405B", w: 220, color: "hsl(220,75%,45%)" },
                { y: 265, label: "DeepSeek R1", params: "671B", w: 320, color: "hsl(220,80%,48%)" },
                { y: 320, label: "GPT-4 (2023)", params: "~1.8T", w: 480, color: "hsl(260,70%,50%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="100" y={item.y+15} fill="hsl(0,0%,75%)" fontSize="13" fontWeight="500">{item.label}</text>
                  <rect x="290" y={item.y} width={animate ? item.w : 0} height="28" rx="6" fill={item.color} opacity="0.7" className="transition-all duration-1000" style={{ transitionDelay: `${i*180+200}ms` }}/>
                  <text x={295 + item.w + 10} y={item.y+18} fill="hsl(0,0%,60%)" fontSize="12" fontWeight="600">{item.params}</text>
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(220,80%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Parameters = connections learned from data" : "Parámetros = conexiones aprendidas de los datos"}</text>
              <text x="400" y="425" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "More parameters ≠ always better (efficiency matters)" : "Más parámetros ≠ siempre mejor (la eficiencia importa)"}</text>
            </g>
          )}

          {/* Step 2: The main LLMs */}
          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "The Major LLMs" : "Los Principales LLMs"}</text>
              {[
                { y: 100, icon: "🟢", name: "GPT-4 (OpenAI)", params: "~1.8T", note: en?"Most well-known":"El más conocido", color: "hsl(140,60%,50%)" },
                { y: 160, icon: "🟣", name: "Claude (Anthropic)", params: "~200B+", note: en?"Safety focus":"Énfasis en seguridad", color: "hsl(270,60%,55%)" },
                { y: 220, icon: "🔵", name: "Gemini (Google)", params: "~1T+", note: en?"Native multimodal":"Multimodal nativo", color: "hsl(210,70%,55%)" },
                { y: 280, icon: "🟠", name: "Llama 3.1 (Meta)", params: "405B", note: en?"Open weights":"Pesos abiertos", color: "hsl(30,80%,55%)" },
                { y: 340, icon: "⚫", name: "DeepSeek R1", params: "671B", note: en?"MoE + reasoning":"MoE + razonamiento", color: "hsl(0,0%,60%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x="80" y={item.y-18} width="640" height="44" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="105" y={item.y+5} fontSize="18">{item.icon}</text>
                  <text x="140" y={item.y+5} fill="hsl(0,0%,90%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <rect x="420" y={item.y-8} width="80" height="24" rx="6" fill="hsl(220,80%,12%)" stroke="hsl(220,80%,30%)" strokeWidth="1"/>
                  <text x="460" y={item.y+7} textAnchor="middle" fill={item.color} fontSize="12" fontWeight="600">{item.params}</text>
                  <text x="530" y={item.y+5} fill="hsl(0,0%,50%)" fontSize="12">{item.note}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Each optimized for different strengths" : "Cada uno optimizado para diferentes fortalezas"}</text>
            </g>
          )}

          {/* Step 3: Why "Foundation"? */}
          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? 'Why "Foundation"?' : '¿Por qué "Fundacionales"?'}</text>
              
              {/* Building pyramid */}
              <polygon points="400,90 170,335 630,335" fill="none" stroke="hsl(220,80%,25%)" strokeWidth="1.5" strokeDasharray="6 4" opacity={animate?1:0} className="transition-opacity duration-500"/>
              
              {[
                { y: 290, x: 400, w: 340, label: en?"Pre-training (internet)":"Pre-entrenamiento (internet)", icon: "📚", color: "hsl(220,80%,15%)", border: "hsl(220,80%,35%)" },
                { y: 235, x: 400, w: 250, label: en?"Fine-tuning (SFT)":"Fine-tuning (SFT)", icon: "🎓", color: "hsl(250,60%,15%)", border: "hsl(250,60%,40%)" },
                { y: 180, x: 400, w: 180, label: en?"RLHF alignment":"Alineación RLHF", icon: "👥", color: "hsl(280,50%,15%)", border: "hsl(280,50%,40%)" },
                { y: 125, x: 400, w: 130, label: en?"Applications":"Aplicaciones", icon: "🚀", color: "hsl(310,50%,15%)", border: "hsl(310,50%,40%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={item.x-item.w/2} y={item.y} width={item.w} height="38" rx="8" fill={item.color} stroke={item.border} strokeWidth="1.5"/>
                  <text x={item.x-item.w/2+15} y={item.y+24} fontSize="14">{item.icon}</text>
                  <text x={item.x-item.w/2+35} y={item.y+24} fill="hsl(0,0%,80%)" fontSize="12" fontWeight="500">{item.label}</text>
                </g>
              ))}

              <text x="400" y="370" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "The foundation upon which all AI apps are built" : "La base sobre la que se construyen las apps de IA"}</text>
              <text x="400" y="400" textAnchor="middle" fill="hsl(220,80%,55%)" fontSize="13" fontWeight="600">{en ? "Cost: $10M-$100M+ to train from scratch" : "Costo: $10M-$100M+ entrenar uno desde cero"}</text>
            </g>
          )}

          {/* Step 4: Training data */}
          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "What Do They Learn From?" : "¿De qué aprenden?"}</text>
              
              <circle cx="400" cy="240" r="110" fill="hsl(220,80%,6%)" stroke="hsl(220,80%,20%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="400" y="240" textAnchor="middle" fill="hsl(220,80%,50%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "TRAINING DATA" : "DATOS DE ENTRENAMIENTO"}</text>
              <text x="400" y="260" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">~15T+ tokens</text>
              
              {[
                { angle: -90, icon: "🌐", es: "Internet", en: "Web" },
                { angle: -30, icon: "📚", es: "Libros", en: "Books" },
                { angle: 30, icon: "💻", es: "Código", en: "Code" },
                { angle: 90, icon: "🗞️", es: "Noticias", en: "News" },
                { angle: 150, icon: "📖", es: "Wikipedia", en: "Wikipedia" },
                { angle: 210, icon: "🔬", es: "Papers", en: "Papers" },
              ].map((item, i) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = 400 + Math.cos(rad) * 175;
                const y = 240 + Math.sin(rad) * 155;
                return (
                  <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                    <line x1={400+Math.cos(rad)*112} y1={240+Math.sin(rad)*112} x2={x-Math.cos(rad)*18} y2={y-Math.sin(rad)*18} stroke="hsl(220,80%,30%)" strokeWidth="1" strokeDasharray="3 3"/>
                    <text x={x} y={y-8} textAnchor="middle" fontSize="20">{item.icon}</text>
                    <text x={x} y={y+12} textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="11">{en ? item.en : item.es}</text>
                  </g>
                );
              })}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "They read virtually all of human knowledge" : "Leen prácticamente todo el conocimiento humano"}</text>
            </g>
          )}

          {/* Step 5: Multimodal */}
          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "Multimodal: Beyond Text" : "Multimodal: Más allá del texto"}</text>
              
              {[
                { x: 150, y: 160, icon: "📝", label: en?"Text":"Texto", desc: en?"Read & write":"Leer y escribir", color: "hsl(220,80%,40%)" },
                { x: 350, y: 160, icon: "🖼️", label: en?"Images":"Imágenes", desc: en?"See & generate":"Ver y generar", color: "hsl(260,70%,45%)" },
                { x: 550, y: 160, icon: "🎵", label: en?"Audio":"Audio", desc: en?"Listen & speak":"Escuchar y hablar", color: "hsl(300,60%,45%)" },
                { x: 250, y: 310, icon: "🎬", label: en?"Video":"Video", desc: en?"Watch & create":"Ver y crear", color: "hsl(340,60%,45%)" },
                { x: 450, y: 310, icon: "💻", label: en?"Code":"Código", desc: en?"Read & write":"Leer y escribir", color: "hsl(160,60%,40%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x={item.x-60} y={item.y-20} width="120" height="80" rx="14" fill="hsl(0,0%,9%)" stroke={item.color} strokeWidth="1.5"/>
                  <text x={item.x} y={item.y+5} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y={item.y+28} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">{item.label}</text>
                  <text x={item.x} y={item.y+45} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{item.desc}</text>
                </g>
              ))}
              
              {/* Connecting lines to center */}
              <text x="350" y="260" textAnchor="middle" fill="hsl(220,80%,55%)" fontSize="13" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "ONE model" : "UN modelo"}</text>
              <text x="350" y="278" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "understands everything" : "entiende todo"}</text>
              
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "GPT-4o, Gemini 2.0, Claude 3.5 → all multimodal" : "GPT-4o, Gemini 2.0, Claude 3.5 → todos multimodales"}</text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(220,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "🧠", es: "Modelos con billones de parámetros", en: "Models with trillions of parameters" },
                { icon: "🌍", es: "Entrenados con internet → conocimiento general", en: "Trained on internet → general knowledge" },
                { icon: "🔧", es: "Un modelo, muchas tareas (texto, código, análisis)", en: "One model, many tasks (text, code, analysis)" },
                { icon: "🏗️", es: "Base de las aplicaciones de IA actuales", en: "Foundation of current AI applications" },
                { icon: "🎭", es: "Multimodales: texto, imagen, audio, video, código", en: "Multimodal: text, image, audio, video, code" },
                { icon: "💡", es: "GPT-4, Claude, Gemini, Llama, DeepSeek", en: "GPT-4, Claude, Gemini, Llama, DeepSeek" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(220,80%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
