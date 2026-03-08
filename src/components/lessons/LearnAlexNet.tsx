import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnAlexNet() {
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
        <h2 className="text-3xl font-bold text-foreground">AlexNet (2012)</h2>
        <p className="text-muted-foreground text-lg">{en ? "The model that ignited the Deep Learning revolution" : "El modelo que encendió la revolución del Deep Learning"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowGreen"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradAN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(150,30%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="barGradAN" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(150,60%,45%)" /><stop offset="100%" stopColor="hsl(150,60%,18%)" /></linearGradient>
            <linearGradient id="barGradGray" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(0,0%,40%)" /><stop offset="100%" stopColor="hsl(0,0%,20%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradAN)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "ImageNet 2012: The Turning Point" : "ImageNet 2012: El Punto de Inflexión"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Annual competition: classify 1.2M images into 1,000 categories" : "Competencia anual: clasificar 1.2M imágenes en 1,000 categorías"}</text>

              {/* Error rate comparison */}
              <text x="400" y="115" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="12">{en ? "Top-5 Error Rate % (lower = better)" : "Tasa de error Top-5 % (menor = mejor)"}</text>

              {(en ? [
                { x: 160, h: 200, label: "Traditional\nMethods", pct: "26.2%", grad: "url(#barGradGray)", textColor: "hsl(0,0%,60%)" },
                { x: 300, h: 195, label: "Best 2011\n(XRCE)", pct: "25.8%", grad: "url(#barGradGray)", textColor: "hsl(0,0%,60%)" },
                { x: 440, h: 116, label: "AlexNet\n2012", pct: "15.3%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
                { x: 580, h: 85, label: "GoogLeNet\n2014", pct: "6.7%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
                { x: 680, h: 55, label: "ResNet\n2015", pct: "3.6%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
              ] : [
                { x: 160, h: 200, label: "Métodos\nTradicionales", pct: "26.2%", grad: "url(#barGradGray)", textColor: "hsl(0,0%,60%)" },
                { x: 300, h: 195, label: "Mejor 2011\n(XRCE)", pct: "25.8%", grad: "url(#barGradGray)", textColor: "hsl(0,0%,60%)" },
                { x: 440, h: 116, label: "AlexNet\n2012", pct: "15.3%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
                { x: 580, h: 85, label: "GoogLeNet\n2014", pct: "6.7%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
                { x: 680, h: 55, label: "ResNet\n2015", pct: "3.6%", grad: "url(#barGradAN)", textColor: "hsl(150,60%,65%)" },
              ]).map((bar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x={bar.x-40} y={390-bar.h} width="80" height={bar.h} rx="8" fill={bar.grad} />
                  <text x={bar.x} y={383-bar.h} textAnchor="middle" fill={bar.textColor} fontSize="15" fontWeight="bold">{bar.pct}</text>
                  {bar.label.split("\n").map((line, li) => (
                    <text key={li} x={bar.x} y={410+li*15} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{line}</text>
                  ))}
                </g>
              ))}
              <line x1="100" y1="390" x2="730" y2="390" stroke="hsl(0,0%,20%)" strokeWidth="1" />

              {/* Highlight arrow */}
              <text x="440" y="460" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "AlexNet reduced error by 41% — a massive shock" : "AlexNet redujo el error un 41% — un shock masivo"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "AlexNet Architecture" : "Arquitectura de AlexNet"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "8-layer deep convolutional neural network" : "Red neuronal convolucional profunda de 8 capas"}</text>

              {/* Network layers visualization */}
              {[
                { x: 80, w: 70, h: 180, label: "Input\n224×224", color: "hsl(200,60%,30%)" },
                { x: 165, w: 55, h: 160, label: "Conv1\n96 filters", color: "hsl(150,50%,25%)" },
                { x: 235, w: 45, h: 140, label: "Conv2\n256", color: "hsl(150,50%,28%)" },
                { x: 295, w: 40, h: 120, label: "Conv3\n384", color: "hsl(150,50%,30%)" },
                { x: 350, w: 38, h: 110, label: "Conv4\n384", color: "hsl(150,50%,32%)" },
                { x: 403, w: 35, h: 100, label: "Conv5\n256", color: "hsl(150,50%,34%)" },
                { x: 460, w: 60, h: 80, label: "FC\n4096", color: "hsl(30,60%,30%)" },
                { x: 535, w: 60, h: 70, label: "FC\n4096", color: "hsl(30,60%,33%)" },
                { x: 615, w: 70, h: 55, label: "Output\n1000", color: "hsl(0,60%,35%)" },
              ].map((layer, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x={layer.x} y={300-layer.h/2} width={layer.w} height={layer.h} rx="6" fill={layer.color} stroke="hsl(0,0%,30%)" strokeWidth="0.8" />
                  {layer.label.split("\n").map((line, li) => (
                    <text key={li} x={layer.x+layer.w/2} y={300-layer.h/2+20+li*14} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="9">{line}</text>
                  ))}
                </g>
              ))}

              {/* Labels */}
              <text x="300" y="430" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>{en ? "5 Convolutional layers" : "5 Capas convolucionales"}</text>
              <text x="535" y="430" textAnchor="middle" fill="hsl(30,60%,50%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1400ms" }}>{en ? "3 Fully connected" : "3 Completamente conectadas"}</text>
              <text x="400" y="470" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "60 million trainable parameters" : "60 millones de parámetros entrenables"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "Key Innovations" : "Innovaciones Clave"}</text>

              {(en ? [
                { y: 110, icon: "⚡", title: "ReLU Activation", desc: "6x faster training than sigmoid — solved vanishing gradient", color: "hsl(50,80%,50%)" },
                { y: 175, icon: "🎮", title: "GPU Training (2× GTX 580)", desc: "Parallelized across 2 GPUs — trained in 5-6 days", color: "hsl(150,60%,50%)" },
                { y: 240, icon: "🎭", title: "Dropout (50%)", desc: "Randomly disables neurons — prevents overfitting", color: "hsl(200,70%,50%)" },
                { y: 305, icon: "🔄", title: "Data Augmentation", desc: "Flip, crop, color-shift images — 2048x more training data", color: "hsl(280,60%,55%)" },
                { y: 370, icon: "📐", title: "Local Response Normalization", desc: "Normalizes neuron outputs — improves generalization", color: "hsl(30,80%,50%)" },
              ] : [
                { y: 110, icon: "⚡", title: "Activación ReLU", desc: "6x más rápido que sigmoid — resolvió gradiente desvanecido", color: "hsl(50,80%,50%)" },
                { y: 175, icon: "🎮", title: "Entrenamiento GPU (2× GTX 580)", desc: "Paralelizado en 2 GPUs — entrenó en 5-6 días", color: "hsl(150,60%,50%)" },
                { y: 240, icon: "🎭", title: "Dropout (50%)", desc: "Desactiva neuronas aleatoriamente — previene sobreajuste", color: "hsl(200,70%,50%)" },
                { y: 305, icon: "🔄", title: "Data Augmentation", desc: "Voltear, recortar, cambiar color — 2048x más datos", color: "hsl(280,60%,55%)" },
                { y: 370, icon: "📐", title: "Local Response Normalization", desc: "Normaliza salidas neuronales — mejora generalización", color: "hsl(30,80%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*220}ms` }}>
                  <rect x="90" y={item.y-22} width="620" height="52" rx="10" fill="hsl(0,0%,9%)" stroke="hsl(150,30%,20%)" strokeWidth="0.8" />
                  <text x="125" y={item.y+5} fontSize="22">{item.icon}</text>
                  <text x="160" y={item.y-2} fill={item.color} fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="160" y={item.y+18} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "These techniques are still used in modern AI" : "Estas técnicas aún se usan en la IA moderna"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "The Secret: GPUs + Data + Depth" : "El Secreto: GPUs + Datos + Profundidad"}</text>

              {/* Three pillars */}
              {(en ? [
                { x: 180, icon: "🎮", title: "GPUs", items: ["NVIDIA GTX 580","3GB VRAM each","60x faster than CPU","Parallel matrix ops"] },
                { x: 400, icon: "📸", title: "Big Data", items: ["ImageNet: 1.2M images","1,000 categories","Hand-labeled","Data augmentation 2048x"] },
                { x: 620, icon: "🧠", title: "Deep Network", items: ["8 layers (5 conv + 3 FC)","60M parameters","650K neurons","ReLU + Dropout"] },
              ] : [
                { x: 180, icon: "🎮", title: "GPUs", items: ["NVIDIA GTX 580","3GB VRAM c/u","60x más rápido que CPU","Ops. matriciales paralelas"] },
                { x: 400, icon: "📸", title: "Big Data", items: ["ImageNet: 1.2M imágenes","1,000 categorías","Etiquetadas a mano","Data augmentation 2048x"] },
                { x: 620, icon: "🧠", title: "Red Profunda", items: ["8 capas (5 conv + 3 FC)","60M parámetros","650K neuronas","ReLU + Dropout"] },
              ]).map((pillar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*400}ms` }}>
                  <rect x={pillar.x-90} y="100" width="180" height="260" rx="16" fill="hsl(150,15%,8%)" stroke="hsl(150,60%,25%)" strokeWidth="1.5" />
                  <text x={pillar.x} y="140" textAnchor="middle" fontSize="32">{pillar.icon}</text>
                  <text x={pillar.x} y="170" textAnchor="middle" fill="hsl(150,60%,60%)" fontSize="16" fontWeight="bold">{pillar.title}</text>
                  {pillar.items.map((item, j) => (
                    <text key={j} x={pillar.x} y={200+j*25} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{item}</text>
                  ))}
                </g>
              ))}

              {/* Convergence arrow */}
              <text x="400" y="410" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="30" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1300ms" }}>🔥</text>
              <text x="400" y="445" textAnchor="middle" fill="hsl(150,60%,60%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "The perfect storm that launched modern AI" : "La tormenta perfecta que lanzó la IA moderna"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "The Domino Effect" : "El Efecto Dominó"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "After AlexNet, the entire field shifted to Deep Learning" : "Después de AlexNet, todo el campo giró hacia el Deep Learning"}</text>

              {/* Timeline */}
              <line x1="130" y1="120" x2="130" y2="430" stroke="hsl(150,60%,20%)" strokeWidth="2" />

              {(en ? [
                { y: 130, year: "2012", text: "AlexNet wins ImageNet → Deep Learning era begins", highlight: true },
                { y: 175, year: "2014", text: "GoogLeNet (6.7%) & VGGNet push deeper architectures", highlight: false },
                { y: 220, year: "2015", text: "ResNet (3.6%) surpasses human performance (5.1%)", highlight: true },
                { y: 265, year: "2017", text: "Transformers: 'Attention Is All You Need'", highlight: true },
                { y: 310, year: "2018", text: "BERT revolutionizes NLP with pre-training", highlight: false },
                { y: 355, year: "2020", text: "GPT-3 proves scaling works (175B params)", highlight: true },
                { y: 400, year: "2022", text: "ChatGPT: AI reaches the general public", highlight: true },
                { y: 435, year: "2024", text: "Multimodal AI: GPT-4V, Gemini, Sora", highlight: false },
              ] : [
                { y: 130, year: "2012", text: "AlexNet gana ImageNet → comienza la era del Deep Learning", highlight: true },
                { y: 175, year: "2014", text: "GoogLeNet (6.7%) y VGGNet empujan arquitecturas más profundas", highlight: false },
                { y: 220, year: "2015", text: "ResNet (3.6%) supera el rendimiento humano (5.1%)", highlight: true },
                { y: 265, year: "2017", text: "Transformers: 'Attention Is All You Need'", highlight: true },
                { y: 310, year: "2018", text: "BERT revoluciona el NLP con pre-entrenamiento", highlight: false },
                { y: 355, year: "2020", text: "GPT-3 demuestra que escalar funciona (175B params)", highlight: true },
                { y: 400, year: "2022", text: "ChatGPT: la IA llega al público general", highlight: true },
                { y: 435, year: "2024", text: "IA multimodal: GPT-4V, Gemini, Sora", highlight: false },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*170}ms` }}>
                  <circle cx="130" cy={item.y} r={item.highlight ? 6 : 4} fill={item.highlight ? "hsl(150,60%,50%)" : "hsl(0,0%,40%)"} filter={item.highlight ? "url(#glowGreen)" : ""} />
                  <text x="155" y={item.y+1} fill={item.highlight ? "hsl(150,60%,60%)" : "hsl(0,0%,55%)"} fontSize="13" fontWeight={item.highlight ? "bold" : "normal"}>{item.year}</text>
                  <text x="205" y={item.y+1} fill={item.highlight ? "hsl(0,0%,80%)" : "hsl(0,0%,55%)"} fontSize="12">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "Before vs. After AlexNet" : "Antes vs. Después de AlexNet"}</text>

              {/* Two columns */}
              <rect x="60" y="90" width="320" height="330" rx="16" fill="hsl(0,20%,8%)" stroke="hsl(0,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="420" y="90" width="320" height="330" rx="16" fill="hsl(150,20%,8%)" stroke="hsl(150,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />

              <text x="220" y="120" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "Before (pre-2012)" : "Antes (pre-2012)"}</text>
              <text x="580" y="120" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "After (post-2012)" : "Después (post-2012)"}</text>

              {(en ? [
                { y: 160, before: "Hand-crafted features (SIFT, HOG)", after: "Features learned automatically" },
                { y: 205, before: "SVMs, Random Forests", after: "Deep Neural Networks" },
                { y: 250, before: "Small datasets (thousands)", after: "Millions/billions of examples" },
                { y: 295, before: "CPU training (weeks)", after: "GPU training (days/hours)" },
                { y: 340, before: "Marginal improvements yearly", after: "Exponential breakthroughs" },
                { y: 385, before: "AI winter skepticism", after: "Billions in AI investment" },
              ] : [
                { y: 160, before: "Features hechas a mano (SIFT, HOG)", after: "Features aprendidas automáticamente" },
                { y: 205, before: "SVMs, Random Forests", after: "Redes Neuronales Profundas" },
                { y: 250, before: "Datasets pequeños (miles)", after: "Millones/billones de ejemplos" },
                { y: 295, before: "Entrenamiento CPU (semanas)", after: "Entrenamiento GPU (días/horas)" },
                { y: 340, before: "Mejoras marginales cada año", after: "Avances exponenciales" },
                { y: 385, before: "Escepticismo (invierno IA)", after: "Billones invertidos en IA" },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200}ms` }}>
                  <text x="85" y={row.y} fill="hsl(0,0%,60%)" fontSize="11">{row.before}</text>
                  <text x="445" y={row.y} fill="hsl(0,0%,75%)" fontSize="11">{row.after}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "AlexNet was the dividing line" : "AlexNet fue la línea divisoria"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold" filter="url(#glowGreen)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(150,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "🏆", text: "AlexNet crushed ImageNet 2012 (15.3% vs 26.2%)" },
                { y: 180, icon: "🧠", text: "8-layer CNN with 60M parameters" },
                { y: 225, icon: "⚡", text: "Introduced ReLU, Dropout, Data Augmentation" },
                { y: 270, icon: "🎮", text: "First successful use of GPUs for deep learning" },
                { y: 315, icon: "🔥", text: "Launched the modern AI era (2012–today)" },
                { y: 360, icon: "💡", text: "Without AlexNet, no ChatGPT, no DALL-E, no Sora" },
              ] : [
                { y: 135, icon: "🏆", text: "AlexNet aplastó ImageNet 2012 (15.3% vs 26.2%)" },
                { y: 180, icon: "🧠", text: "CNN de 8 capas con 60M de parámetros" },
                { y: 225, icon: "⚡", text: "Introdujo ReLU, Dropout, Data Augmentation" },
                { y: 270, icon: "🎮", text: "Primer uso exitoso de GPUs para deep learning" },
                { y: 315, icon: "🔥", text: "Lanzó la era moderna de la IA (2012-hoy)" },
                { y: 360, icon: "💡", text: "Sin AlexNet, no existirían ChatGPT, DALL-E ni Sora" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
