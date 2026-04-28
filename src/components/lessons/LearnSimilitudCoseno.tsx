import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSimilitudCoseno() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Cosine Similarity" : "Similitud del Coseno"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "How AI measures if two things mean the same" : "Cómo la IA mide si dos cosas significan lo mismo"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowGold" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="gradGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(50,80%,55%)" />
              <stop offset="100%" stopColor="hsl(40,80%,45%)" />
            </linearGradient>
            <linearGradient id="gradGoldFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(50,80%,15%)" />
              <stop offset="100%" stopColor="hsl(50,80%,3%)" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "What Does It Measure?" : "¿Qué Mide?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "The angle between two vectors in space" : "El ángulo entre dos vectores en el espacio"}</text>

              {/* Coordinate system */}
              <g opacity={animate?1:0} className="transition-opacity duration-500">
                <line x1="150" y1="400" x2="150" y2="110" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
                <line x1="150" y1="400" x2="620" y2="400" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
                <text x="135" y="115" fill="hsl(0,0%,35%)" fontSize="11">y</text>
                <text x="615" y="415" fill="hsl(0,0%,35%)" fontSize="11">x</text>
              </g>

              {/* Vector A - King */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>
                <line x1="150" y1="400" x2="480" y2="160" stroke="hsl(120,60%,50%)" strokeWidth="3" />
                <circle cx="480" cy="160" r="6" fill="hsl(120,60%,50%)" filter="url(#glowGold)" />
                <text x="495" y="155" fill="hsl(120,60%,60%)" fontSize="14" fontWeight="bold">👑 {en?"King":"Rey"}</text>
              </g>

              {/* Vector B - Queen */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"600ms"}}>
                <line x1="150" y1="400" x2="510" y2="210" stroke="hsl(200,70%,55%)" strokeWidth="3" />
                <circle cx="510" cy="210" r="6" fill="hsl(200,70%,55%)" filter="url(#glowGold)" />
                <text x="525" y="205" fill="hsl(200,70%,65%)" fontSize="14" fontWeight="bold">👸 {en?"Queen":"Reina"}</text>
              </g>

              {/* Angle arc */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>
                <path d="M 230 340 Q 250 310 270 295" fill="none" stroke="hsl(50,80%,55%)" strokeWidth="2.5" filter="url(#glowGold)" />
                <text x="290" y="325" fill="hsl(50,80%,65%)" fontSize="16" fontWeight="bold">θ</text>
              </g>

              {/* Vector C - Car (far away) */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>
                <line x1="150" y1="400" x2="550" y2="380" stroke="hsl(0,50%,50%)" strokeWidth="2" strokeDasharray="5 3" />
                <circle cx="550" cy="380" r="5" fill="hsl(0,50%,50%)" />
                <text x="565" y="375" fill="hsl(0,50%,55%)" fontSize="13">🚗 {en?"Car":"Auto"}</text>
              </g>

              {/* Labels */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1500ms"}}>
                <rect x="160" y="430" width="220" height="35" rx="8" fill="hsl(120,60%,8%)" stroke="hsl(120,60%,25%)" strokeWidth="1" />
                <text x="270" y="452" textAnchor="middle" fill="hsl(120,60%,55%)" fontSize="11.5">{en?"Small angle = Similar":"Ángulo pequeño = Similares"}</text>
                <rect x="400" y="430" width="240" height="35" rx="8" fill="hsl(0,50%,8%)" stroke="hsl(0,50%,25%)" strokeWidth="1" />
                <text x="520" y="452" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="11.5">{en?"Large angle = Different":"Ángulo grande = Diferentes"}</text>
              </g>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "The Math (Simple!)" : "La Matemática (¡Simple!)"}</text>

              {/* Formula */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                <rect x="120" y="85" width="560" height="70" rx="14" fill="hsl(50,80%,5%)" stroke="hsl(50,80%,25%)" strokeWidth="1.5" />
                <text x="400" y="115" textAnchor="middle" fill="hsl(50,80%,65%)" fontSize="18" fontFamily="monospace" fontWeight="bold">cos(θ) = (A · B) / (|A| × |B|)</text>
                <text x="400" y="140" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">{en?"Dot product divided by magnitudes":"Producto punto dividido por magnitudes"}</text>
              </g>

              {/* Step by step example */}
              <text x="400" y="195" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"300ms"}}>{en?"Example with 2D vectors:":"Ejemplo con vectores 2D:"}</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                <rect x="100" y="215" width="270" height="45" rx="8" fill="hsl(120,60%,6%)" stroke="hsl(120,60%,25%)" strokeWidth="1" />
                <text x="235" y="242" textAnchor="middle" fill="hsl(120,60%,60%)" fontSize="14" fontFamily="monospace">A = [3, 4]  ({en?"cat":"gato"})</text>
              </g>
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"700ms"}}>
                <rect x="420" y="215" width="270" height="45" rx="8" fill="hsl(200,60%,6%)" stroke="hsl(200,60%,25%)" strokeWidth="1" />
                <text x="555" y="242" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="14" fontFamily="monospace">B = [4, 3]  ({en?"kitten":"gatito"})</text>
              </g>

              {[
                {label:en?"Dot product: ":"Producto punto: ",calc:"3×4 + 4×3 = 24",delay:900},
                {label:"|A|: ",calc:"√(9+16) = 5",delay:1100},
                {label:"|B|: ",calc:"√(16+9) = 5",delay:1300},
                {label:en?"Cosine: ":"Coseno: ",calc:"24 / (5×5) = 0.96 ✅",delay:1500},
              ].map((s,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${s.delay}ms`}}>
                  <text x="180" y={300+i*40} fill="hsl(0,0%,60%)" fontSize="13">{s.label}</text>
                  <text x="350" y={300+i*40} fill="hsl(50,80%,65%)" fontSize="14" fontFamily="monospace" fontWeight="600">{s.calc}</text>
                </g>
              ))}

              <text x="400" y="470" textAnchor="middle" fill="hsl(120,60%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1800ms"}}>0.96 ≈ 1.0 → {en?"Very similar!":"¡Muy similares!"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "Similarity Scale" : "Escala de Similitud"}</text>

              {[
                {score:"1.0",label:en?"Identical":"Idénticos",example:en?'"cat" ↔ "cat"':'"gato" ↔ "gato"',color:"hsl(120,60%,50%)",w:600},
                {score:"0.9",label:en?"Very similar":"Muy similar",example:en?'"cat" ↔ "feline"':'"gato" ↔ "felino"',color:"hsl(90,60%,50%)",w:540},
                {score:"0.7",label:en?"Related":"Relacionado",example:en?'"cat" ↔ "dog"':'"gato" ↔ "perro"',color:"hsl(50,70%,50%)",w:420},
                {score:"0.4",label:en?"Somewhat related":"Algo relacionado",example:en?'"cat" ↔ "pet"':'"gato" ↔ "mascota"',color:"hsl(30,70%,50%)",w:240},
                {score:"0.1",label:en?"Barely related":"Poco relacionado",example:en?'"cat" ↔ "airplane"':'"gato" ↔ "avión"',color:"hsl(10,60%,50%)",w:60},
                {score:"0.0",label:en?"No relation":"Sin relación",example:en?'"cat" ↔ "logarithm"':'"gato" ↔ "logaritmo"',color:"hsl(0,60%,45%)",w:5},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <rect x="95" y={95+i*63} width="610" height="50" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1" />
                  {/* Bar fill */}
                  <rect x="95" y={95+i*63} width={item.w} height="50" rx="10" fill={item.color} opacity="0.1" />
                  {/* Score badge */}
                  <rect x="105" y={102+i*63} width="50" height="28" rx="6" fill="hsl(0,0%,13%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="130" y={121+i*63} textAnchor="middle" fill={item.color} fontSize="15" fontWeight="bold">{item.score}</text>
                  <text x="180" y={121+i*63} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.label}</text>
                  <text x="600" y={124+i*63} textAnchor="end" fill="hsl(0,0%,55%)" fontSize="12" fontFamily="monospace">{item.example}</text>
                </g>
              ))}

              <text x="400" y="480" textAnchor="middle" fill="hsl(50,80%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}}>{en?"Range: -1 (opposite) to 1 (identical)":"Rango: -1 (opuestos) a 1 (idénticos)"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "Why Not Euclidean Distance?" : "¿Por Qué No Distancia Euclidiana?"}</text>

              {/* Two scenarios */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                {/* Euclidean */}
                <rect x="50" y="90" width="330" height="250" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" />
                <text x="215" y="120" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="15" fontWeight="bold">{en?"Euclidean Distance":"Distancia Euclidiana"}</text>
                {/* Vectors of different length */}
                <line x1="100" y1="300" x2="200" y2="200" stroke="hsl(120,60%,50%)" strokeWidth="2.5" />
                <text x="210" y="195" fill="hsl(120,60%,50%)" fontSize="11">A (short)</text>
                <line x1="100" y1="300" x2="320" y2="140" stroke="hsl(200,60%,50%)" strokeWidth="2.5" />
                <text x="325" y="138" fill="hsl(200,60%,50%)" fontSize="11">B (long)</text>
                <line x1="200" y1="200" x2="320" y2="140" stroke="hsl(0,50%,50%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="270" y="185" fill="hsl(0,50%,55%)" fontSize="12">{en?"Far!":"¡Lejos!"}</text>
                <text x="215" y="325" textAnchor="middle" fill="hsl(0,50%,45%)" fontSize="11">{en?"❌ Same direction but 'far apart'":"❌ Misma dirección pero 'lejos'"}</text>
              </g>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                {/* Cosine */}
                <rect x="420" y="90" width="330" height="250" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(120,50%,30%)" strokeWidth="1.5" />
                <text x="585" y="120" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="15" fontWeight="bold">{en?"Cosine Similarity":"Similitud Coseno"}</text>
                <line x1="470" y1="300" x2="570" y2="200" stroke="hsl(120,60%,50%)" strokeWidth="2.5" />
                <text x="580" y="195" fill="hsl(120,60%,50%)" fontSize="11">A</text>
                <line x1="470" y1="300" x2="690" y2="140" stroke="hsl(200,60%,50%)" strokeWidth="2.5" />
                <text x="695" y="138" fill="hsl(200,60%,50%)" fontSize="11">B</text>
                <path d="M 520 265 Q 530 250 545 240" fill="none" stroke="hsl(50,80%,55%)" strokeWidth="2" />
                <text x="560" y="255" fill="hsl(50,80%,55%)" fontSize="12">θ≈0°</text>
                <text x="585" y="325" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="11">{en?"✅ Same direction = similar!":"✅ Misma dirección = ¡similares!"}</text>
              </g>

              {/* Key insight */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1000ms"}}>
                <rect x="100" y="370" width="600" height="60" rx="12" fill="hsl(50,80%,5%)" stroke="hsl(50,80%,25%)" strokeWidth="1" />
                <text x="400" y="395" textAnchor="middle" fill="hsl(50,80%,60%)" fontSize="14" fontWeight="600">{en?"Cosine cares about DIRECTION, not magnitude":"El coseno se fija en la DIRECCIÓN, no en la magnitud"}</text>
                <text x="400" y="415" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">{en?"A short and long doc about cats → still similar!":"Un doc corto y largo sobre gatos → ¡siguen siendo similares!"}</text>
              </g>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "Where Is It Used?" : "¿Dónde Se Usa?"}</text>

              {[
                {icon:"🔍",app:en?"Semantic Search":"Búsqueda Semántica",desc:en?"Google, ChatGPT, Perplexity":"Google, ChatGPT, Perplexity",color:"hsl(50,80%,55%)"},
                {icon:"📊",app:en?"Recommendations":"Recomendaciones",desc:en?"Netflix, Spotify, Amazon":"Netflix, Spotify, Amazon",color:"hsl(40,70%,55%)"},
                {icon:"🤖",app:"RAG",desc:en?"Find relevant docs for AI answers":"Encontrar docs relevantes para respuestas IA",color:"hsl(170,70%,50%)"},
                {icon:"🔄",app:en?"Deduplication":"Deduplicación",desc:en?"Detect plagiarism and near-duplicates":"Detectar plagio y casi-duplicados",color:"hsl(200,60%,55%)"},
                {icon:"🧬",app:en?"Clustering":"Agrupamiento",desc:en?"Group similar documents automatically":"Agrupar documentos similares automáticamente",color:"hsl(260,60%,55%)"},
                {icon:"🌐",app:en?"Translation":"Traducción",desc:en?"Align words across languages":"Alinear palabras entre idiomas",color:"hsl(300,50%,55%)"},
                {icon:"🛡️",app:en?"Anomaly Detection":"Detección de Anomalías",desc:en?"Find outliers in data":"Encontrar datos atípicos",color:"hsl(0,60%,50%)"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*170}ms`}}>
                  <rect x="80" y={85+i*55} width="640" height="45" rx="10" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="0.8" opacity="0.8" />
                  <text x="115" y={113+i*55} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="150" y={110+i*55} fill={item.color} fontSize="14" fontWeight="600">{item.app}</text>
                  <text x="400" y={113+i*55} fill="hsl(0,0%,60%)" fontSize="12">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="480" textAnchor="middle" fill="hsl(50,80%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"The most used metric in AI for comparing meanings":"La métrica más usada en IA para comparar significados"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "Live Example" : "Ejemplo en Vivo"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"How a search engine uses cosine similarity":"Cómo un buscador usa similitud coseno"}</text>

              {/* Query */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"200ms"}}>
                <rect x="200" y="100" width="400" height="45" rx="22" fill="hsl(0,0%,12%)" stroke="hsl(50,80%,30%)" strokeWidth="1.5" />
                <text x="230" y="128" fill="hsl(0,0%,40%)" fontSize="14">🔍</text>
                <text x="260" y="128" fill="hsl(0,0%,75%)" fontSize="14">{en?'"How to feed a puppy"':'"Cómo alimentar a un cachorro"'}</text>
              </g>

              <text x="400" y="175" textAnchor="middle" fill="hsl(50,80%,40%)" fontSize="16">↓ {en?"embed & compare":"embed y comparar"}</text>

              {/* Results ranked by similarity */}
              {[
                {title:en?"Puppy nutrition guide":"Guía de nutrición para cachorros",sim:"0.94",color:"hsl(120,60%,50%)",bar:560},
                {title:en?"Best dog food brands":"Mejores marcas de comida para perros",sim:"0.82",color:"hsl(90,60%,50%)",bar:490},
                {title:en?"How to train your dog":"Cómo entrenar a tu perro",sim:"0.65",color:"hsl(50,70%,50%)",bar:390},
                {title:en?"Cat care essentials":"Cuidados esenciales para gatos",sim:"0.31",color:"hsl(20,60%,50%)",bar:186},
                {title:en?"Car maintenance tips":"Consejos de mantenimiento de autos",sim:"0.05",color:"hsl(0,50%,45%)",bar:30},
              ].map((r,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${400+i*250}ms`}}>
                  <rect x="100" y={195+i*55} width="600" height="42" rx="8" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1" />
                  {/* Similarity bar */}
                  <rect x="100" y={195+i*55} width={r.bar} height="42" rx="8" fill={r.color} opacity="0.08" />
                  <text x="120" y={221+i*55} fill="hsl(0,0%,75%)" fontSize="13">{r.title}</text>
                  <rect x="590" y={202+i*55} width="55" height="24" rx="6" fill="hsl(0,0%,13%)" stroke={r.color} strokeWidth="1" />
                  <text x="617" y={219+i*55} textAnchor="middle" fill={r.color} fontSize="13" fontWeight="bold">{r.sim}</text>
                </g>
              ))}

              <text x="400" y="480" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1700ms"}}>{en?"Results sorted by cosine similarity — meaning, not keywords!":"Resultados ordenados por similitud coseno — ¡significado, no palabras!"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradGold)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="url(#gradGoldFade)" stroke="hsl(50,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                {icon:"📐",text:en?"Measures the angle between two vectors":"Mide el ángulo entre dos vectores"},
                {icon:"🎯",text:en?"1.0 = identical, 0.0 = no relation, -1 = opposite":"1.0 = idénticos, 0.0 = sin relación, -1 = opuestos"},
                {icon:"🧭",text:en?"Cares about direction, not magnitude":"Se fija en dirección, no en magnitud"},
                {icon:"🧮",text:en?"Formula: cos(θ) = (A·B) / (|A|×|B|)":"Fórmula: cos(θ) = (A·B) / (|A|×|B|)"},
                {icon:"🔍",text:en?"Powers search, recommendations, RAG":"Potencia búsqueda, recomendaciones, RAG"},
                {icon:"⚡",text:en?"Fast to compute, very effective in practice":"Rápida de calcular, muy efectiva en la práctica"},
                {icon:"🏆",text:en?"The #1 similarity metric in modern AI":"La métrica de similitud #1 en IA moderna"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <text x="155" y={130+i*42} fontSize="20">{item.icon}</text>
                  <text x="195" y={130+i*42} fill="hsl(0,0%,85%)" fontSize="14.5">{item.text}</text>
                </g>
              ))}
              <text x="400" y="455" textAnchor="middle" fill="hsl(50,80%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Mark this concept as completed! ↑":"¡Marca este concepto como completado! ↑"}</text>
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
