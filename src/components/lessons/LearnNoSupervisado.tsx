import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnNoSupervisado() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";

  useEffect(() => {
    setAnimate(false);
    const t1 = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(t1);
  }, [step]);

  const accentColor = "hsl(200,70%,50%)";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Unsupervised Learning" : "Aprendizaje No Supervisado"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The machine finds hidden patterns on its own" : "La máquina encuentra patrones ocultos por sí sola"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ul-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(200,15%,8%)" />
              <stop offset="100%" stopColor="hsl(200,10%,4%)" />
            </linearGradient>
            <linearGradient id="ul-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(200,70%,55%)" />
              <stop offset="100%" stopColor="hsl(220,60%,50%)" />
            </linearGradient>
            <filter id="ul-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#ul-bg)" />

          {/* Step 0: Core Idea — scattered dots that group */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "The Core Idea" : "La Idea Central"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "No labels, no teacher — the machine discovers structure alone" : "Sin etiquetas, sin profesor — la máquina descubre estructura sola"}
              </text>

              {/* Scattered dots that animate into groups */}
              {[
                { cx: 180, cy: 200, color: "hsl(0,70%,50%)", group: "A" },
                { cx: 210, cy: 170, color: "hsl(0,70%,50%)", group: "A" },
                { cx: 195, cy: 235, color: "hsl(0,70%,50%)", group: "A" },
                { cx: 225, cy: 205, color: "hsl(0,70%,50%)", group: "A" },
                { cx: 165, cy: 215, color: "hsl(0,70%,50%)", group: "A" },
                { cx: 400, cy: 300, color: "hsl(200,70%,50%)", group: "B" },
                { cx: 430, cy: 275, color: "hsl(200,70%,50%)", group: "B" },
                { cx: 375, cy: 325, color: "hsl(200,70%,50%)", group: "B" },
                { cx: 415, cy: 340, color: "hsl(200,70%,50%)", group: "B" },
                { cx: 385, cy: 280, color: "hsl(200,70%,50%)", group: "B" },
                { cx: 610, cy: 195, color: "hsl(120,50%,45%)", group: "C" },
                { cx: 585, cy: 225, color: "hsl(120,50%,45%)", group: "C" },
                { cx: 635, cy: 175, color: "hsl(120,50%,45%)", group: "C" },
                { cx: 625, cy: 220, color: "hsl(120,50%,45%)", group: "C" },
                { cx: 595, cy: 185, color: "hsl(120,50%,45%)", group: "C" },
              ].map((dot, i) => (
                <circle key={i} cx={dot.cx} cy={dot.cy} r="10" fill={animate ? dot.color : "hsl(0,0%,35%)"} className="transition-all duration-1000" style={{ transitionDelay: `${i * 60}ms` }} />
              ))}

              {/* Cluster circles */}
              {animate && (
                <>
                  <circle cx="195" cy="205" r="60" fill="none" stroke="hsl(0,70%,50%)" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" className="transition-opacity duration-1000" />
                  <circle cx="400" cy="305" r="60" fill="none" stroke="hsl(200,70%,50%)" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" className="transition-opacity duration-1000" />
                  <circle cx="610" cy="200" r="55" fill="none" stroke="hsl(120,50%,45%)" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" className="transition-opacity duration-1000" />
                </>
              )}

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <text x="195" y="285" textAnchor="middle" fill="hsl(0,70%,60%)" fontSize="12" fontWeight="600">{en ? "Cluster A" : "Grupo A"}</text>
                <text x="400" y="385" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="12" fontWeight="600">{en ? "Cluster B" : "Grupo B"}</text>
                <text x="610" y="275" textAnchor="middle" fill="hsl(120,50%,55%)" fontSize="12" fontWeight="600">{en ? "Cluster C" : "Grupo C"}</text>
              </g>

              {/* Key difference callout */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1300ms" }}>
                <rect x="200" y="420" width="400" height="50" rx="14" fill="hsl(200,40%,8%)" stroke="hsl(200,60%,30%)" strokeWidth="1.5" />
                <text x="400" y="440" textAnchor="middle" fill="hsl(200,70%,65%)" fontSize="12" fontWeight="600">
                  {en ? "❓ No labels!" : "❓ ¡Sin etiquetas!"}
                </text>
                <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">
                  {en ? "The AI doesn't know what the groups ARE — just that they exist" : "La IA no sabe QUÉ son los grupos — solo que existen"}
                </text>
              </g>
            </g>
          )}

          {/* Step 1: Supervised vs Unsupervised Comparison */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "Supervised vs. Unsupervised" : "Supervisado vs. No Supervisado"}
              </text>

              {/* Supervised side */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="85" width="320" height="330" rx="16" fill="hsl(25,20%,6%)" stroke="hsl(25,80%,35%)" strokeWidth="1.5" />
                <rect x="55" y="85" width="320" height="38" rx="16" fill="hsl(25,30%,10%)" />
                <text x="215" y="110" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="15" fontWeight="700">
                  🏷️ {en ? "Supervised" : "Supervisado"}
                </text>

                <text x="215" y="155" textAnchor="middle" fontSize="28">🏷️ → 🧠 → ✅</text>

                {(en ? [
                  "✦ Has labeled data",
                  '✦ "This is a cat, this is a dog"',
                  "✦ Predicts known categories",
                  "✦ Needs human annotation",
                ] : [
                  "✦ Tiene datos etiquetados",
                  '✦ "Esto es un gato, esto es un perro"',
                  "✦ Predice categorías conocidas",
                  "✦ Necesita anotación humana",
                ]).map((txt, i) => (
                  <text key={i} x="90" y={195 + i * 30} fill="hsl(0,0%,60%)" fontSize="12">{txt}</text>
                ))}

                <rect x="85" y="330" width="260" height="35" rx="10" fill="hsl(25,40%,10%)" stroke="hsl(25,60%,25%)" strokeWidth="1" />
                <text x="215" y="352" textAnchor="middle" fill="hsl(25,80%,60%)" fontSize="11" fontWeight="600">
                  {en ? '🎯 "What is this?"' : '🎯 "¿Qué es esto?"'}
                </text>
              </g>

              {/* Unsupervised side */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <rect x="425" y="85" width="320" height="330" rx="16" fill="hsl(200,20%,6%)" stroke="hsl(200,60%,35%)" strokeWidth="1.5" />
                <rect x="425" y="85" width="320" height="38" rx="16" fill="hsl(200,30%,10%)" />
                <text x="585" y="110" textAnchor="middle" fill="hsl(200,70%,55%)" fontSize="15" fontWeight="700">
                  🔍 {en ? "Unsupervised" : "No Supervisado"}
                </text>

                <text x="585" y="155" textAnchor="middle" fontSize="28">❓ → 🧠 → 🔍</text>

                {(en ? [
                  "✦ No labels at all",
                  '✦ "Find structure in this data"',
                  "✦ Discovers unknown groups",
                  "✦ No human annotation needed",
                ] : [
                  "✦ Sin etiquetas de ningún tipo",
                  '✦ "Encuentra estructura en estos datos"',
                  "✦ Descubre grupos desconocidos",
                  "✦ No necesita anotación humana",
                ]).map((txt, i) => (
                  <text key={i} x="460" y={195 + i * 30} fill="hsl(0,0%,60%)" fontSize="12">{txt}</text>
                ))}

                <rect x="455" y="330" width="260" height="35" rx="10" fill="hsl(200,30%,10%)" stroke="hsl(200,50%,25%)" strokeWidth="1" />
                <text x="585" y="352" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="11" fontWeight="600">
                  {en ? '🔍 "What groups exist here?"' : '🔍 "¿Qué grupos hay aquí?"'}
                </text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="200" y="440" width="400" height="35" rx="17" fill="hsl(0,0%,8%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="400" y="462" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">
                  {en ? "One learns WITH answers, the other discovers WITHOUT them" : "Uno aprende CON respuestas, el otro descubre SIN ellas"}
                </text>
              </g>
            </g>
          )}

          {/* Step 2: Types of Unsupervised Learning */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "Types of Unsupervised Learning" : "Tipos de Aprendizaje No Supervisado"}
              </text>

              {(en ? [
                { icon: "📊", title: "Clustering", desc: "Group similar data points together", example: "K-Means, DBSCAN, Hierarchical", color: "hsl(200,60%,40%)", y: 90 },
                { icon: "📉", title: "Dimensionality Reduction", desc: "Compress data while preserving meaning", example: "PCA, t-SNE, UMAP", color: "hsl(150,50%,40%)", y: 200 },
                { icon: "🔴", title: "Anomaly Detection", desc: "Find data points that don't fit", example: "Isolation Forest, Autoencoders", color: "hsl(0,60%,45%)", y: 310 },
              ] : [
                { icon: "📊", title: "Agrupamiento (Clustering)", desc: "Agrupar puntos de datos similares", example: "K-Means, DBSCAN, Jerárquico", color: "hsl(200,60%,40%)", y: 90 },
                { icon: "📉", title: "Reducción de Dimensionalidad", desc: "Comprimir datos preservando significado", example: "PCA, t-SNE, UMAP", color: "hsl(150,50%,40%)", y: 200 },
                { icon: "🔴", title: "Detección de Anomalías", desc: "Encontrar datos que no encajan", example: "Isolation Forest, Autoencoders", color: "hsl(0,60%,45%)", y: 310 },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 350}ms` }}>
                  <rect x="80" y={item.y} width="640" height="90" rx="16" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="2" />
                  <circle cx="135" cy={item.y + 45} r="28" fill={item.color} opacity="0.12" />
                  <text x="135" y={item.y + 52} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x="185" y={item.y + 30} fill="hsl(0,0%,90%)" fontSize="15" fontWeight="700">{item.title}</text>
                  <text x="185" y={item.y + 52} fill="hsl(0,0%,55%)" fontSize="12">{item.desc}</text>
                  <text x="185" y={item.y + 74} fill={item.color} fontSize="11" fontWeight="500">{en ? "Algorithms: " : "Algoritmos: "}{item.example}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="13" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Each type reveals different hidden structure in your data" : "Cada tipo revela diferente estructura oculta en tus datos"}
              </text>
            </g>
          )}

          {/* Step 3: Real-World Examples */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}
              </text>

              {(en ? [
                { icon: "🛒", title: "Customer Segmentation", desc: "Group buyers by behavior without pre-defined categories", stat: "Amazon, Netflix", color: "hsl(200,60%,35%)" },
                { icon: "💳", title: "Fraud Detection", desc: "Spot unusual transactions that don't fit normal patterns", stat: "Banks, PayPal", color: "hsl(0,55%,42%)" },
                { icon: "🧬", title: "Genomics", desc: "Discover groups of similar genes across species", stat: "Cancer research", color: "hsl(150,50%,35%)" },
                { icon: "📰", title: "Topic Discovery", desc: "Google News automatically groups related articles", stat: "Millions of articles", color: "hsl(40,70%,40%)" },
                { icon: "🖼️", title: "Image Compression", desc: "Reduce image size by finding redundant patterns", stat: "JPEG, autoencoders", color: "hsl(280,50%,40%)" },
              ] : [
                { icon: "🛒", title: "Segmentación de Clientes", desc: "Agrupar compradores por comportamiento sin categorías previas", stat: "Amazon, Netflix", color: "hsl(200,60%,35%)" },
                { icon: "💳", title: "Detección de Fraude", desc: "Detectar transacciones inusuales que no encajan en patrones normales", stat: "Bancos, PayPal", color: "hsl(0,55%,42%)" },
                { icon: "🧬", title: "Genómica", desc: "Descubrir grupos de genes similares entre especies", stat: "Investigación de cáncer", color: "hsl(150,50%,35%)" },
                { icon: "📰", title: "Descubrimiento de Temas", desc: "Google News agrupa automáticamente artículos relacionados", stat: "Millones de artículos", color: "hsl(40,70%,40%)" },
                { icon: "🖼️", title: "Compresión de Imágenes", desc: "Reducir tamaño encontrando patrones redundantes", stat: "JPEG, autoencoders", color: "hsl(280,50%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x="80" y={85 + i * 80} width="640" height="65" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={117 + i * 80} r="20" fill={item.color} opacity="0.15" />
                  <text x="125" y={123 + i * 80} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x="165" y={108 + i * 80} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="165" y={128 + i * 80} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x="680" y={120 + i * 80} textAnchor="end" fill={item.color} fontSize="10" fontWeight="600">{item.stat}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 4: When to use what */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "When to Use Unsupervised?" : "¿Cuándo Usar No Supervisado?"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "It's ideal when you don't know what you're looking for" : "Es ideal cuando no sabes lo que estás buscando"}
              </text>

              {/* Decision tree */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="280" y="95" width="240" height="50" rx="14" fill="hsl(200,40%,10%)" stroke="hsl(200,60%,35%)" strokeWidth="2" />
                <text x="400" y="125" textAnchor="middle" fill="hsl(200,70%,65%)" fontSize="13" fontWeight="700">
                  {en ? "Do you have labels?" : "¿Tienes etiquetas?"}
                </text>
              </g>

              {/* Yes branch */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }}>
                <line x1="330" y1="145" x2="200" y2="195" stroke="hsl(150,50%,35%)" strokeWidth="1.5" />
                <text x="250" y="175" fill="hsl(150,60%,50%)" fontSize="12" fontWeight="600">{en ? "Yes" : "Sí"}</text>
                <rect x="80" y="195" width="240" height="70" rx="14" fill="hsl(25,20%,7%)" stroke="hsl(25,70%,35%)" strokeWidth="1.5" />
                <text x="200" y="220" textAnchor="middle" fill="hsl(25,100%,55%)" fontSize="14" fontWeight="700">→ {en ? "Supervised" : "Supervisado"}</text>
                <text x="200" y="245" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Classification / Regression" : "Clasificación / Regresión"}</text>
              </g>

              {/* No branch */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <line x1="470" y1="145" x2="600" y2="195" stroke="hsl(0,50%,45%)" strokeWidth="1.5" />
                <text x="545" y="175" fill="hsl(0,60%,55%)" fontSize="12" fontWeight="600">No</text>
                <rect x="480" y="195" width="240" height="70" rx="14" fill="hsl(200,20%,7%)" stroke="hsl(200,60%,35%)" strokeWidth="1.5" />
                <text x="600" y="220" textAnchor="middle" fill="hsl(200,70%,55%)" fontSize="14" fontWeight="700">→ {en ? "Unsupervised" : "No Supervisado"}</text>
                <text x="600" y="245" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Clustering / Discovery" : "Agrupamiento / Descubrimiento"}</text>
              </g>

              {/* Use cases */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1100ms" }}>
                <text x="400" y="320" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="14" fontWeight="600">
                  {en ? "Best scenarios for Unsupervised:" : "Mejores escenarios para No Supervisado:"}
                </text>
                {(en ? [
                  "🔍 Exploring new, unlabeled datasets",
                  "🧩 Finding hidden customer segments",
                  "🔴 Detecting anomalies without examples of fraud",
                  "📊 Preprocessing data before supervised learning",
                ] : [
                  "🔍 Explorar datasets nuevos sin etiquetar",
                  "🧩 Encontrar segmentos ocultos de clientes",
                  "🔴 Detectar anomalías sin ejemplos de fraude",
                  "📊 Preprocesar datos antes de aprendizaje supervisado",
                ]).map((txt, i) => (
                  <text key={i} x="220" y={355 + i * 32} fill="hsl(0,0%,65%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: `${1300 + i * 200}ms` }}>
                    {txt}
                  </text>
                ))}
              </g>
            </g>
          )}

          {/* Step 5: Semi-Supervised & Self-Supervised */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "Beyond Unsupervised: Hybrid Approaches" : "Más Allá: Enfoques Híbridos"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Modern techniques that combine labeled and unlabeled data" : "Técnicas modernas que combinan datos etiquetados y sin etiquetar"}
              </text>

              {/* Semi-supervised */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="95" width="320" height="300" rx="16" fill="hsl(150,20%,6%)" stroke="hsl(150,50%,30%)" strokeWidth="1.5" />
                <rect x="55" y="95" width="320" height="40" rx="16" fill="hsl(150,30%,10%)" />
                <text x="215" y="121" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="15" fontWeight="700">
                  🏷️+❓ {en ? "Semi-Supervised" : "Semi-Supervisado"}
                </text>
                <text x="215" y="165" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12">
                  {en ? "Few labels + lots of unlabeled data" : "Pocas etiquetas + muchos datos sin etiquetar"}
                </text>
                <text x="215" y="210" textAnchor="middle" fontSize="36">🏷️ 🏷️ ❓ ❓ ❓ ❓ ❓</text>
                {(en ? [
                  "• Label 1% of data manually",
                  "• Use unsupervised to propagate",
                  "• 90%+ accuracy with 10x less labels",
                ] : [
                  "• Etiquetar 1% de datos manualmente",
                  "• Usar no supervisado para propagar",
                  "• 90%+ precisión con 10x menos etiquetas",
                ]).map((txt, i) => (
                  <text key={i} x="85" y={260 + i * 30} fill="hsl(0,0%,60%)" fontSize="11">{txt}</text>
                ))}
              </g>

              {/* Self-supervised */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="425" y="95" width="320" height="300" rx="16" fill="hsl(280,20%,6%)" stroke="hsl(280,50%,35%)" strokeWidth="1.5" />
                <rect x="425" y="95" width="320" height="40" rx="16" fill="hsl(280,30%,10%)" />
                <text x="585" y="121" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="15" fontWeight="700">
                  🧠 {en ? "Self-Supervised" : "Auto-Supervisado"}
                </text>
                <text x="585" y="165" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12">
                  {en ? "Data creates its own labels!" : "¡Los datos crean sus propias etiquetas!"}
                </text>
                <text x="585" y="210" textAnchor="middle" fontSize="36">📝 → 🧠 → 📝</text>
                {(en ? [
                  '• "Predict the next word" (GPT)',
                  '• "Fill in the blank" (BERT)',
                  "• Foundation of modern LLMs",
                ] : [
                  '• "Predice la siguiente palabra" (GPT)',
                  '• "Rellena el espacio" (BERT)',
                  "• Base de los LLMs modernos",
                ]).map((txt, i) => (
                  <text key={i} x="455" y={260 + i * 30} fill="hsl(0,0%,60%)" fontSize="11">{txt}</text>
                ))}
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "900ms" }}>
                <rect x="180" y="420" width="440" height="45" rx="16" fill="hsl(0,0%,8%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="400" y="448" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="12" fontWeight="600">
                  {en ? "💡 Self-supervised learning is how GPT & BERT were trained!" : "💡 ¡El auto-supervisado es cómo se entrenaron GPT y BERT!"}
                </text>
              </g>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#ul-accent)" fontSize="20" fontWeight="bold" filter="url(#ul-glow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="75" width="600" height="380" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(200,50%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "🔍", text: "Finds patterns without any human labels" },
                { icon: "📊", text: "Three types: Clustering, Dimensionality Reduction, Anomaly Detection" },
                { icon: "🧩", text: "Groups data by similarity — doesn't know what groups mean" },
                { icon: "🔴", text: "Detects anomalies (data that doesn't fit any group)" },
                { icon: "🛒", text: "Used for segmentation, fraud, genomics, topic discovery" },
                { icon: "❓", text: "Ideal when you don't know what categories exist" },
                { icon: "💡", text: "Often a first step before supervised learning" },
              ] : [
                { icon: "🔍", text: "Encuentra patrones sin etiquetas humanas" },
                { icon: "📊", text: "Tres tipos: Agrupamiento, Reducción de dimensiones, Anomalías" },
                { icon: "🧩", text: "Agrupa datos por similitud — no sabe qué significan" },
                { icon: "🔴", text: "Detecta anomalías (datos que no encajan en ningún grupo)" },
                { icon: "🛒", text: "Usado para segmentación, fraude, genómica, temas" },
                { icon: "❓", text: "Ideal cuando no sabes qué categorías existen" },
                { icon: "💡", text: "Frecuentemente un primer paso antes de supervisado" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <text x="150" y={123 + i * 46} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="180" y={123 + i * 46} fill="hsl(0,0%,85%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(200,70%,55%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle key={i} cx={400 + (i - (maxSteps - 1) / 2) * 18} cy="510" r={i === step ? 4 : 2.5} fill={i === step ? accentColor : "hsl(0,0%,25%)"} className="transition-all duration-300" />
            ))}
          </g>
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
