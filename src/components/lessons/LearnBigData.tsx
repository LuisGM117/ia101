import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnBigData() {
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
        <h2 className="text-3xl font-bold text-foreground">Big Data</h2>
        <p className="text-muted-foreground text-lg">{en ? "The fuel of modern AI" : "El combustible de la IA moderna"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowOrange"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradBD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(30,40%,8%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="barGradBD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(30,90%,45%)" /><stop offset="100%" stopColor="hsl(30,90%,20%)" /></linearGradient>
            <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="hsl(30,90%,50%)" stopOpacity="0" /><stop offset="50%" stopColor="hsl(30,90%,50%)" stopOpacity="1" /><stop offset="100%" stopColor="hsl(30,90%,50%)" stopOpacity="0" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradBD)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "What Is Big Data?" : "¿Qué es Big Data?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Data so massive that traditional tools can't handle it" : "Datos tan masivos que las herramientas tradicionales no pueden manejarlos"}</text>

              {/* Central icon */}
              <text x="400" y="145" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">📊</text>

              {/* 5 V's */}
              {(en ? [
                { x: 120, label: "Volume", sub: "Petabytes of data", icon: "📦", angle: 0 },
                { x: 280, label: "Velocity", sub: "Streaming, real-time", icon: "⚡", angle: 1 },
                { x: 400, label: "Variety", sub: "Text, images, video", icon: "🎨", angle: 2 },
                { x: 520, label: "Veracity", sub: "Accuracy & trust", icon: "✅", angle: 3 },
                { x: 680, label: "Value", sub: "Actionable insights", icon: "💎", angle: 4 },
              ] : [
                { x: 120, label: "Volumen", sub: "Petabytes de datos", icon: "📦", angle: 0 },
                { x: 280, label: "Velocidad", sub: "Streaming, tiempo real", icon: "⚡", angle: 1 },
                { x: 400, label: "Variedad", sub: "Texto, imagen, video", icon: "🎨", angle: 2 },
                { x: 520, label: "Veracidad", sub: "Precisión y confianza", icon: "✅", angle: 3 },
                { x: 680, label: "Valor", sub: "Insights accionables", icon: "💎", angle: 4 },
              ]).map((v, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*250}ms` }}>
                  <rect x={v.x-55} y="195" width="110" height="100" rx="14" fill="hsl(30,15%,10%)" stroke="hsl(30,90%,30%)" strokeWidth="1.5" />
                  <text x={v.x} y="235" textAnchor="middle" fontSize="26">{v.icon}</text>
                  <text x={v.x} y="260" textAnchor="middle" fill="hsl(30,90%,65%)" fontSize="13" fontWeight="700">{v.label}</text>
                  <text x={v.x} y="278" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{v.sub}</text>
                </g>
              ))}

              <rect x="150" y="340" width="500" height="50" rx="12" fill="hsl(30,20%,8%)" stroke="hsl(30,90%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }} />
              <text x="400" y="370" textAnchor="middle" fill="hsl(30,90%,70%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "The 5 V's define what makes data 'Big'" : "Las 5 V's definen qué hace que los datos sean 'Big'"}</text>

              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="12">{en ? "Every day, humanity generates 2.5 quintillion bytes of data" : "Cada día, la humanidad genera 2.5 quintillones de bytes de datos"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "The Data Explosion" : "La Explosión de Datos"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Growth of data generated per year" : "Crecimiento de datos generados por año"}</text>

              {/* Timeline bars */}
              {[
                { x: 130, h: 30, year: "2000", amount: "2 EB" },
                { x: 220, h: 50, year: "2005", amount: "130 EB" },
                { x: 310, h: 90, year: "2010", amount: "2 ZB" },
                { x: 400, h: 150, year: "2015", amount: "15 ZB" },
                { x: 490, h: 220, year: "2020", amount: "64 ZB" },
                { x: 580, h: 280, year: "2025", amount: "181 ZB" },
                { x: 670, h: 320, year: "2030", amount: "612 ZB" },
              ].map((bar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x={bar.x-30} y={400-bar.h} width="60" height={bar.h} rx="6" fill="url(#barGradBD)" opacity="0.8" />
                  <text x={bar.x} y={393-bar.h} textAnchor="middle" fill="hsl(30,90%,70%)" fontSize="11" fontWeight="bold">{bar.amount}</text>
                  <text x={bar.x} y="425" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{bar.year}</text>
                </g>
              ))}
              <line x1="90" y1="400" x2="710" y2="400" stroke="hsl(0,0%,25%)" strokeWidth="1" />
              <text x="400" y="470" textAnchor="middle" fill="hsl(30,90%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "EB = Exabyte · ZB = Zettabyte (1 ZB = 1 billion TB)" : "EB = Exabyte · ZB = Zettabyte (1 ZB = mil millones de TB)"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "Where Does the Data Come From?" : "¿De dónde vienen los datos?"}</text>

              {/* Data source pipeline */}
              {(en ? [
                { y: 110, icon: "🌐", label: "Web Pages", amount: "5.4 billion indexed pages", w: 280 },
                { y: 160, icon: "📱", label: "Social Media", amount: "500M tweets + 2B posts/day", w: 300 },
                { y: 210, icon: "🎥", label: "YouTube", amount: "500 hrs of video/minute", w: 260 },
                { y: 260, icon: "📷", label: "Images", amount: "ImageNet: 14M labeled images", w: 280 },
                { y: 310, icon: "📚", label: "Text", amount: "Books, Wikipedia, Reddit, GitHub", w: 300 },
                { y: 360, icon: "🏥", label: "Sensors/IoT", amount: "Medical, industrial, financial data", w: 300 },
              ] : [
                { y: 110, icon: "🌐", label: "Páginas Web", amount: "5.4 mil millones indexadas", w: 280 },
                { y: 160, icon: "📱", label: "Redes Sociales", amount: "500M tweets + 2B posts/día", w: 300 },
                { y: 210, icon: "🎥", label: "YouTube", amount: "500 hrs de video/minuto", w: 260 },
                { y: 260, icon: "📷", label: "Imágenes", amount: "ImageNet: 14M imágenes etiquetadas", w: 280 },
                { y: 310, icon: "📚", label: "Texto", amount: "Libros, Wikipedia, Reddit, GitHub", w: 300 },
                { y: 360, icon: "🏥", label: "Sensores/IoT", amount: "Datos médicos, industriales, financieros", w: 320 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="100" y={item.y-20} width="600" height="38" rx="8" fill="hsl(30,10%,10%)" stroke="hsl(30,40%,20%)" strokeWidth="0.8" />
                  <text x="135" y={item.y+2} fontSize="20">{item.icon}</text>
                  <text x="170" y={item.y+2} fill="hsl(30,90%,65%)" fontSize="14" fontWeight="600">{item.label}</text>
                  <text x="680" y={item.y+2} textAnchor="end" fill="hsl(0,0%,60%)" fontSize="12">{item.amount}</text>
                </g>
              ))}

              {/* Arrow to AI */}
              <path d="M400,400 L400,440" stroke="hsl(30,90%,40%)" strokeWidth="2" markerEnd="url(#arrowOrange)" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }} />
              <text x="400" y="470" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "All this feeds AI models" : "Todo esto alimenta los modelos de IA"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "Big Data + AI: The Perfect Match" : "Big Data + IA: La Combinación Perfecta"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "More data = better AI performance (Scaling Laws)" : "Más datos = mejor rendimiento de IA (Leyes de Escala)"}</text>

              {/* Scaling curve */}
              <line x1="120" y1="380" x2="700" y2="380" stroke="hsl(0,0%,25%)" strokeWidth="1" />
              <line x1="120" y1="120" x2="120" y2="380" stroke="hsl(0,0%,25%)" strokeWidth="1" />
              <text x="60" y="250" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12" transform="rotate(-90,60,250)">{en ? "Performance" : "Rendimiento"}</text>
              <text x="400" y="410" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "Amount of Training Data" : "Cantidad de Datos de Entrenamiento"}</text>

              {/* Curve path */}
              <path d="M140,370 Q250,360 320,320 Q400,260 480,200 Q550,160 620,140 Q660,130 690,125" stroke="hsl(30,90%,50%)" strokeWidth="3" fill="none" filter="url(#glowOrange)" opacity={animate?1:0} className="transition-opacity duration-1000" />

              {/* Data points */}
              {(en ? [
                { x: 200, y: 360, label: "100 examples" },
                { x: 320, y: 320, label: "10K examples" },
                { x: 480, y: 200, label: "1M examples" },
                { x: 620, y: 140, label: "1B+ examples" },
              ] : [
                { x: 200, y: 360, label: "100 ejemplos" },
                { x: 320, y: 320, label: "10K ejemplos" },
                { x: 480, y: 200, label: "1M ejemplos" },
                { x: 620, y: 140, label: "1B+ ejemplos" },
              ]).map((pt, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*350}ms` }}>
                  <circle cx={pt.x} cy={pt.y} r="6" fill="hsl(30,90%,55%)" filter="url(#glowOrange)" />
                  <text x={pt.x} y={pt.y-15} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{pt.label}</text>
                </g>
              ))}

              <rect x="200" y="435" width="400" height="40" rx="10" fill="hsl(30,20%,8%)" stroke="hsl(30,90%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }} />
              <text x="400" y="460" textAnchor="middle" fill="hsl(30,90%,65%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "GPT-4 trained on ~13 trillion tokens" : "GPT-4 entrenó con ~13 billones de tokens"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "The Data Pipeline" : "El Pipeline de Datos"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Raw data must be processed before AI can use it" : "Los datos crudos deben procesarse antes de que la IA los use"}</text>

              {/* Pipeline stages */}
              {(en ? [
                { x: 100, label: "Collect", sub: "Scrape, APIs,\nsensors", icon: "📥", color: "hsl(30,60%,25%)" },
                { x: 250, label: "Clean", sub: "Remove noise,\nduplicates", icon: "🧹", color: "hsl(30,70%,25%)" },
                { x: 400, label: "Label", sub: "Annotate,\ncategorize", icon: "🏷️", color: "hsl(30,80%,28%)" },
                { x: 550, label: "Tokenize", sub: "Convert to\nnumbers", icon: "🔢", color: "hsl(30,85%,30%)" },
                { x: 700, label: "Train", sub: "Feed to\nAI model", icon: "🤖", color: "hsl(30,90%,35%)" },
              ] : [
                { x: 100, label: "Recolectar", sub: "Scraping, APIs,\nsensores", icon: "📥", color: "hsl(30,60%,25%)" },
                { x: 250, label: "Limpiar", sub: "Quitar ruido,\nduplicados", icon: "🧹", color: "hsl(30,70%,25%)" },
                { x: 400, label: "Etiquetar", sub: "Anotar,\ncategorizar", icon: "🏷️", color: "hsl(30,80%,28%)" },
                { x: 550, label: "Tokenizar", sub: "Convertir a\nnúmeros", icon: "🔢", color: "hsl(30,85%,30%)" },
                { x: 700, label: "Entrenar", sub: "Alimentar al\nmodelo IA", icon: "🤖", color: "hsl(30,90%,35%)" },
              ]).map((stage, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x={stage.x-55} y="130" width="110" height="130" rx="16" fill={stage.color} stroke="hsl(30,90%,40%)" strokeWidth="1" />
                  <text x={stage.x} y="175" textAnchor="middle" fontSize="30">{stage.icon}</text>
                  <text x={stage.x} y="210" textAnchor="middle" fill="hsl(30,90%,80%)" fontSize="13" fontWeight="700">{stage.label}</text>
                  {stage.sub.split("\n").map((line, li) => (
                    <text key={li} x={stage.x} y={230+li*14} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="10">{line}</text>
                  ))}
                  {i < 4 && <text x={stage.x+70} y="195" fill="hsl(30,90%,50%)" fontSize="20">→</text>}
                </g>
              ))}

              {/* Stats below */}
              {(en ? [
                { x: 200, stat: "80%", label: "of time is cleaning data" },
                { x: 400, stat: "$1B+", label: "spent yearly on labeling" },
                { x: 600, stat: "90%", label: "of data is unstructured" },
              ] : [
                { x: 200, stat: "80%", label: "del tiempo es limpiar datos" },
                { x: 400, stat: "$1B+", label: "gastados al año en etiquetado" },
                { x: 600, stat: "90%", label: "de los datos son no-estructurados" },
              ]).map((s, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${1500+i*250}ms` }}>
                  <text x={s.x} y="340" textAnchor="middle" fill="hsl(30,90%,60%)" fontSize="28" fontWeight="bold">{s.stat}</text>
                  <text x={s.x} y="362" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{s.label}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "Training Data: Model Comparison" : "Datos de Entrenamiento: Comparación de Modelos"}</text>

              {/* Table header */}
              <rect x="80" y="90" width="640" height="35" rx="8" fill="hsl(30,40%,15%)" />
              <text x="200" y="113" textAnchor="middle" fill="hsl(30,90%,70%)" fontSize="13" fontWeight="bold">{en ? "Model" : "Modelo"}</text>
              <text x="380" y="113" textAnchor="middle" fill="hsl(30,90%,70%)" fontSize="13" fontWeight="bold">{en ? "Training Data" : "Datos de Entrenamiento"}</text>
              <text x="580" y="113" textAnchor="middle" fill="hsl(30,90%,70%)" fontSize="13" fontWeight="bold">{en ? "Tokens" : "Tokens"}</text>

              {/* Table rows */}
              {[
                { model: "GPT-2 (2019)", data: "WebText (Reddit links)", tokens: "~10B", barW: 30 },
                { model: "GPT-3 (2020)", data: "Common Crawl + books", tokens: "~300B", barW: 90 },
                { model: "LLaMA (2023)", data: "Web + code + Wikipedia", tokens: "~1.4T", barW: 190 },
                { model: "GPT-4 (2023)", data: en ? "Internet-scale (unknown)" : "Escala internet (desconocido)", tokens: "~13T", barW: 350 },
                { model: "LLaMA 3 (2024)", data: en ? "15T tokens from web" : "15T tokens de la web", tokens: "~15T", barW: 400 },
              ].map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={130+i*50} width="640" height="40" rx="6" fill={i%2===0?"hsl(0,0%,8%)":"hsl(0,0%,10%)"} stroke="hsl(0,0%,15%)" strokeWidth="0.5" />
                  <text x="200" y={155+i*50} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">{row.model}</text>
                  <text x="380" y={155+i*50} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{row.data}</text>
                  <text x="560" y={155+i*50} textAnchor="middle" fill="hsl(30,90%,60%)" fontSize="13" fontWeight="bold">{row.tokens}</text>
                  <rect x="600" y={142+i*50} width={row.barW * 0.25} height="16" rx="3" fill="url(#barGradBD)" opacity="0.7" />
                </g>
              ))}

              <text x="400" y="440" textAnchor="middle" fill="hsl(30,90%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "Each generation needs exponentially more data" : "Cada generación necesita exponencialmente más datos"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowOrange)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(30,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "📊", text: "Big Data = massive data defined by 5 V's" },
                { y: 180, icon: "📈", text: "Data has grown exponentially since 2000" },
                { y: 225, icon: "🌐", text: "Sources: web, social media, images, sensors" },
                { y: 270, icon: "⚡", text: "More data → better AI (Scaling Laws)" },
                { y: 315, icon: "🔧", text: "80% of AI work is cleaning and preparing data" },
                { y: 360, icon: "🔑", text: "Without Big Data, Deep Learning couldn't have taken off" },
              ] : [
                { y: 135, icon: "📊", text: "Big Data = datos masivos definidos por 5 V's" },
                { y: 180, icon: "📈", text: "Los datos crecieron exponencialmente desde 2000" },
                { y: 225, icon: "🌐", text: "Fuentes: web, redes sociales, imágenes, sensores" },
                { y: 270, icon: "⚡", text: "Más datos → mejor IA (Leyes de Escala)" },
                { y: 315, icon: "🔧", text: "80% del trabajo en IA es limpiar y preparar datos" },
                { y: 360, icon: "🔑", text: "Sin Big Data, el Deep Learning no habría despegado" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
