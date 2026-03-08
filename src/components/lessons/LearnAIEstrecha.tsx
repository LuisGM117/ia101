import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnAIEstrecha() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Narrow AI (ANI)" : "IA Estrecha (ANI)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The only type of AI that exists today" : "El único tipo de IA que existe hoy"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowAmber"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradANI" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(25,40%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="cardGradANI" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(25,30%,12%)" /><stop offset="100%" stopColor="hsl(25,20%,7%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradANI)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "What Is Narrow AI?" : "¿Qué es la IA Estrecha?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Artificial Narrow Intelligence (ANI)" : "Inteligencia Artificial Estrecha (ANI)"}</text>

              {/* Central brain with pulsing ring */}
              <circle cx="400" cy="190" r="65" fill="none" stroke="hsl(25,100%,45%)" strokeWidth="2" opacity={animate?0.6:0} className="transition-opacity duration-700">
                <animate attributeName="r" values="60;68;60" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="400" cy="190" r="50" fill="hsl(25,20%,10%)" stroke="hsl(25,100%,40%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="200" textAnchor="middle" fontSize="40" opacity={animate?1:0} className="transition-opacity duration-500">🧠</text>

              {/* Arrow down to single task */}
              <line x1="400" y1="250" x2="400" y2="300" stroke="hsl(25,100%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }} />
              <polygon points="390,295 410,295 400,310" fill="hsl(25,100%,45%)" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }} />

              <rect x="270" y="315" width="260" height="55" rx="14" fill="hsl(25,100%,12%)" stroke="hsl(25,100%,40%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }} />
              <text x="400" y="348" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }}>{en ? "ONE Single Task" : "UNA Sola Tarea"}</text>

              <rect x="150" y="400" width="500" height="45" rx="10" fill="hsl(0,0%,8%)" stroke="hsl(25,50%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "900ms" }} />
              <text x="400" y="428" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "900ms" }}>{en ? "A system designed to do one specific thing extremely well" : "Un sistema diseñado para hacer una cosa específica extremadamente bien"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "Examples of Narrow AI" : "Ejemplos de IA Estrecha"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Each one is an expert at ONE single thing" : "Cada uno es un experto en UNA sola cosa"}</text>

              {(en ? [
                { x: 130, y: 160, icon: "♟️", label: "Chess", sub: "Deep Blue", desc: "Beats world champion" },
                { x: 310, y: 160, icon: "🔍", label: "Search", sub: "Google", desc: "Indexes all the web" },
                { x: 490, y: 160, icon: "🎵", label: "Music", sub: "Spotify", desc: "Recommends songs" },
                { x: 670, y: 160, icon: "📷", label: "Vision", sub: "Face ID", desc: "Unlocks your phone" },
                { x: 130, y: 330, icon: "🗣️", label: "Voice", sub: "Siri / Alexa", desc: "Understands speech" },
                { x: 310, y: 330, icon: "📧", label: "Spam", sub: "Gmail Filter", desc: "Filters junk mail" },
                { x: 490, y: 330, icon: "🚗", label: "Driving", sub: "Tesla AP", desc: "Lane keeping" },
                { x: 670, y: 330, icon: "💬", label: "Chat", sub: "ChatGPT", desc: "Text generation" },
              ] : [
                { x: 130, y: 160, icon: "♟️", label: "Ajedrez", sub: "Deep Blue", desc: "Vence campeones" },
                { x: 310, y: 160, icon: "🔍", label: "Búsqueda", sub: "Google", desc: "Indexa toda la web" },
                { x: 490, y: 160, icon: "🎵", label: "Música", sub: "Spotify", desc: "Recomienda canciones" },
                { x: 670, y: 160, icon: "📷", label: "Visión", sub: "Face ID", desc: "Desbloquea tu teléfono" },
                { x: 130, y: 330, icon: "🗣️", label: "Voz", sub: "Siri / Alexa", desc: "Entiende el habla" },
                { x: 310, y: 330, icon: "📧", label: "Spam", sub: "Gmail Filter", desc: "Filtra correo basura" },
                { x: 490, y: 330, icon: "🚗", label: "Conducción", sub: "Tesla AP", desc: "Mantiene el carril" },
                { x: 670, y: 330, icon: "💬", label: "Chat", sub: "ChatGPT", desc: "Genera texto" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x={item.x-60} y={item.y-15} width="120" height="120" rx="14" fill="url(#cardGradANI)" stroke="hsl(25,60%,25%)" strokeWidth="1" />
                  <text x={item.x} y={item.y+25} textAnchor="middle" fontSize="30">{item.icon}</text>
                  <text x={item.x} y={item.y+55} textAnchor="middle" fill="hsl(25,100%,70%)" fontSize="13" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y+72} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{item.sub}</text>
                  <text x={item.x} y={item.y+88} textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="9">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="475" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "⚠️ None of them can do the others' job" : "⚠️ Ninguno puede hacer el trabajo de los demás"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "The 3 Levels of AI" : "Los 3 Niveles de la IA"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Only ANI exists — the other two are theoretical" : "Solo ANI existe — los otros dos son teóricos"}</text>

              {/* Pyramid */}
              {(en ? [
                { y: 120, w: 200, h: 80, label: "ASI", sub: "Superintelligence", desc: "Surpasses all human intellect", color: "hsl(0,60%,25%)", textColor: "hsl(0,60%,55%)", status: "❌ Sci-Fi" },
                { y: 220, w: 350, h: 80, label: "AGI", sub: "General Intelligence", desc: "Any cognitive task like a human", color: "hsl(0,0%,15%)", textColor: "hsl(0,0%,50%)", status: "❌ Theoretical" },
                { y: 320, w: 550, h: 90, label: "ANI", sub: "Narrow Intelligence", desc: "One specific task — all AI today", color: "hsl(25,40%,15%)", textColor: "hsl(25,100%,55%)", status: "✅ EXISTS" },
              ] : [
                { y: 120, w: 200, h: 80, label: "ASI", sub: "Superinteligencia", desc: "Supera todo intelecto humano", color: "hsl(0,60%,25%)", textColor: "hsl(0,60%,55%)", status: "❌ Ciencia ficción" },
                { y: 220, w: 350, h: 80, label: "AGI", sub: "Inteligencia General", desc: "Cualquier tarea cognitiva como humano", color: "hsl(0,0%,15%)", textColor: "hsl(0,0%,50%)", status: "❌ Teórica" },
                { y: 320, w: 550, h: 90, label: "ANI", sub: "Inteligencia Estrecha", desc: "Una tarea específica — toda la IA hoy", color: "hsl(25,40%,15%)", textColor: "hsl(25,100%,55%)", status: "✅ EXISTE" },
              ]).map((level, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*400}ms` }}>
                  <rect x={400-level.w/2} y={level.y} width={level.w} height={level.h} rx="12" fill={level.color} stroke={level.textColor} strokeWidth={i===2?"2":"1"} />
                  <text x="400" y={level.y+28} textAnchor="middle" fill={level.textColor} fontSize="18" fontWeight="bold">{level.label}</text>
                  <text x="400" y={level.y+48} textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12">{level.sub}</text>
                  <text x="400" y={level.y+66} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{level.desc}</text>
                  <text x={400+level.w/2+15} y={level.y+40} fill={level.textColor} fontSize="12" fontWeight="bold">{level.status}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "We are here → ANI. The rest is still a dream." : "Estamos aquí → ANI. El resto sigue siendo un sueño."}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "ANI vs AGI: Head to Head" : "ANI vs AGI: Cara a Cara"}</text>

              {/* Two columns */}
              <rect x="60" y="90" width="320" height="330" rx="16" fill="hsl(25,20%,8%)" stroke="hsl(25,100%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="420" y="90" width="320" height="330" rx="16" fill="hsl(0,0%,8%)" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="6 4" opacity={animate?1:0} className="transition-opacity duration-500" />

              <text x="220" y="120" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="17" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">ANI — {en ? "Narrow" : "Estrecha"}</text>
              <text x="220" y="140" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="11">✅ {en ? "Exists today" : "Existe hoy"}</text>
              <text x="580" y="120" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="17" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">AGI — {en ? "General" : "General"}</text>
              <text x="580" y="140" textAnchor="middle" fill="hsl(0,50%,50%)" fontSize="11">❌ {en ? "Doesn't exist" : "No existe"}</text>

              {(en ? [
                { y: 175, ani: "One specific task", agi: "Any cognitive task" },
                { y: 210, ani: "Trained on limited data", agi: "Learns from everything" },
                { y: 245, ani: "Cannot transfer knowledge", agi: "Transfers across domains" },
                { y: 280, ani: "Surpasses humans in its area", agi: "Reasons like a human" },
                { y: 315, ani: "No self-awareness", agi: "Potentially self-aware" },
                { y: 350, ani: "Siri, GPS, Face ID, GPT", agi: "Sci-fi: Jarvis, HAL 9000" },
                { y: 385, ani: "Billions in revenue today", agi: "Trillions (if ever built)" },
              ] : [
                { y: 175, ani: "Una tarea específica", agi: "Cualquier tarea cognitiva" },
                { y: 210, ani: "Entrenada con datos limitados", agi: "Aprende de todo" },
                { y: 245, ani: "No transfiere conocimiento", agi: "Transfiere entre dominios" },
                { y: 280, ani: "Supera humanos en su área", agi: "Razona como un humano" },
                { y: 315, ani: "Sin autoconciencia", agi: "Potencialmente autoconsciente" },
                { y: 350, ani: "Siri, GPS, Face ID, GPT", agi: "Ciencia ficción: Jarvis, HAL 9000" },
                { y: 385, ani: "Billones en ingresos hoy", agi: "Trillones (si se construye)" },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*150}ms` }}>
                  <text x="85" y={row.y} fill="hsl(0,0%,70%)" fontSize="11">{row.ani}</text>
                  <text x="445" y={row.y} fill="hsl(0,0%,50%)" fontSize="11">{row.agi}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Even ChatGPT is ANI — very capable, but still narrow" : "Incluso ChatGPT es ANI — muy capaz, pero sigue siendo estrecha"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "Why Is ChatGPT Still ANI?" : "¿Por qué ChatGPT sigue siendo ANI?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "It seems general, but it isn't — here's why:" : "Parece general, pero no lo es — esto es por qué:"}</text>

              {(en ? [
                { y: 120, icon: "🎭", title: "It simulates understanding", desc: "It predicts the next token, doesn't truly 'understand'", color: "hsl(0,60%,50%)" },
                { y: 185, icon: "📚", title: "Fixed training data", desc: "Cannot learn after training — no real-time learning", color: "hsl(30,80%,50%)" },
                { y: 250, icon: "🔄", title: "No memory across sessions", desc: "Each conversation starts from scratch", color: "hsl(200,60%,50%)" },
                { y: 315, icon: "🤖", title: "No agency or goals", desc: "Doesn't want anything — only responds to prompts", color: "hsl(280,60%,50%)" },
                { y: 380, icon: "🧪", title: "Fails on novel reasoning", desc: "Struggles with problems outside training distribution", color: "hsl(150,60%,50%)" },
              ] : [
                { y: 120, icon: "🎭", title: "Simula comprensión", desc: "Predice el siguiente token, no 'entiende' realmente", color: "hsl(0,60%,50%)" },
                { y: 185, icon: "📚", title: "Datos de entrenamiento fijos", desc: "No puede aprender después del entrenamiento", color: "hsl(30,80%,50%)" },
                { y: 250, icon: "🔄", title: "Sin memoria entre sesiones", desc: "Cada conversación empieza desde cero", color: "hsl(200,60%,50%)" },
                { y: 315, icon: "🤖", title: "Sin agencia ni metas", desc: "No quiere nada — solo responde a prompts", color: "hsl(280,60%,50%)" },
                { y: 380, icon: "🧪", title: "Falla en razonamiento nuevo", desc: "Lucha con problemas fuera de su distribución de entrenamiento", color: "hsl(150,60%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="90" y={item.y-20} width="620" height="52" rx="10" fill="hsl(0,0%,9%)" stroke="hsl(0,0%,18%)" strokeWidth="0.8" />
                  <text x="125" y={item.y+5} fontSize="22">{item.icon}</text>
                  <text x="160" y={item.y-2} fill={item.color} fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="160" y={item.y+18} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "Impressive ≠ General Intelligence" : "Impresionante ≠ Inteligencia General"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "The ANI Spectrum" : "El Espectro de ANI"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "From simple rules to powerful models — all still ANI" : "De reglas simples a modelos poderosos — todo sigue siendo ANI"}</text>

              {/* Spectrum bar */}
              <rect x="100" y="120" width="600" height="20" rx="10" fill="hsl(0,0%,12%)" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="100" y="120" width="600" height="20" rx="10" fill="none" stroke="hsl(25,60%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { x: 150, y: 170, icon: "📧", label: "Spam Filter", level: "Simple rules", xBar: 120 },
                { x: 280, y: 170, icon: "🔍", label: "Google Search", level: "Pattern matching", xBar: 230 },
                { x: 400, y: 170, icon: "📷", label: "Face ID", level: "Deep Learning", xBar: 350 },
                { x: 530, y: 170, icon: "🎮", label: "AlphaGo", level: "Reinforcement", xBar: 480 },
                { x: 660, y: 170, icon: "💬", label: "GPT-4", level: "Foundation Model", xBar: 600 },
              ] : [
                { x: 150, y: 170, icon: "📧", label: "Filtro Spam", level: "Reglas simples", xBar: 120 },
                { x: 280, y: 170, icon: "🔍", label: "Google Search", level: "Patrones", xBar: 230 },
                { x: 400, y: 170, icon: "📷", label: "Face ID", level: "Deep Learning", xBar: 350 },
                { x: 530, y: 170, icon: "🎮", label: "AlphaGo", level: "Refuerzo", xBar: 480 },
                { x: 660, y: 170, icon: "💬", label: "GPT-4", level: "Foundation Model", xBar: 600 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <circle cx={item.xBar} cy="130" r="6" fill="hsl(25,100%,55%)" filter="url(#glowAmber)" />
                  <line x1={item.x} y1="145" x2={item.x} y2={item.y-15} stroke="hsl(0,0%,25%)" strokeWidth="1" strokeDasharray="3 3" />
                  <rect x={item.x-55} y={item.y} width="110" height="90" rx="12" fill="url(#cardGradANI)" stroke="hsl(25,50%,25%)" strokeWidth="1" />
                  <text x={item.x} y={item.y+30} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y={item.y+52} textAnchor="middle" fill="hsl(25,100%,70%)" fontSize="11" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y+70} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="9">{item.level}</text>
                </g>
              ))}

              <text x="130" y="110" fill="hsl(0,0%,40%)" fontSize="10">{en ? "Simple" : "Simple"}</text>
              <text x="660" y="110" fill="hsl(25,100%,55%)" fontSize="10" textAnchor="end">{en ? "Complex" : "Complejo"}</text>

              <rect x="150" y="310" width="500" height="80" rx="14" fill="hsl(25,15%,8%)" stroke="hsl(25,80%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <text x="400" y="340" textAnchor="middle" fill="hsl(25,100%,65%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Key insight:" : "Punto clave:"}</text>
              <text x="400" y="365" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "GPT-4 is incredibly capable, but it's still ANI — just very advanced ANI" : "GPT-4 es increíblemente capaz, pero sigue siendo ANI — solo ANI muy avanzada"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowAmber)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(25,100%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "🎯", text: "ANI = AI designed for ONE specific task" },
                { y: 180, icon: "🌍", text: "ALL AI that exists today is Narrow AI" },
                { y: 225, icon: "🏆", text: "ANI can surpass humans — but only in its domain" },
                { y: 270, icon: "🚫", text: "Cannot transfer knowledge between tasks" },
                { y: 315, icon: "💬", text: "Even ChatGPT is ANI (advanced, but still narrow)" },
                { y: 360, icon: "🔮", text: "AGI and ASI remain theoretical — no timeline" },
              ] : [
                { y: 135, icon: "🎯", text: "ANI = IA diseñada para UNA tarea específica" },
                { y: 180, icon: "🌍", text: "TODA la IA que existe hoy es Estrecha" },
                { y: 225, icon: "🏆", text: "ANI puede superar humanos — pero solo en su dominio" },
                { y: 270, icon: "🚫", text: "No puede transferir conocimiento entre tareas" },
                { y: 315, icon: "💬", text: "Incluso ChatGPT es ANI (avanzada, pero estrecha)" },
                { y: 360, icon: "🔮", text: "AGI y ASI siguen siendo teóricas — sin fecha" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
