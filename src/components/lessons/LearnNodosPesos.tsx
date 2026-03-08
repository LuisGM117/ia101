import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnNodosPesos() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Nodes, Weights & Biases" : "Nodos, Pesos y Sesgos"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The three fundamental pieces of a neural network" : "Las tres piezas fundamentales de una red neuronal"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowIndigo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="gradIndigo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(260,70%,55%)" />
              <stop offset="100%" stopColor="hsl(280,70%,45%)" />
            </linearGradient>
            <linearGradient id="gradIndigoFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(260,70%,20%)" />
              <stop offset="100%" stopColor="hsl(260,70%,5%)" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "What is a Node (Neuron)?" : "¿Qué es un Nodo (Neurona)?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "Inspired by biological neurons in the brain" : "Inspirado en neuronas biológicas del cerebro"}</text>

              {/* Biological neuron */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                <text x="200" y="125" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="13" fontWeight="600">{en ? "Biological" : "Biológica"}</text>
                <ellipse cx="200" cy="220" rx="45" ry="35" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,35%)" strokeWidth="2" />
                <text x="200" y="225" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{en ? "Soma" : "Soma"}</text>
                {/* Dendrites */}
                {[{x1:100,y1:170},{x1:90,y1:220},{x1:100,y1:270}].map((d,i)=>(
                  <line key={i} x1={d.x1} y1={d.y1} x2="155" y2="220" stroke="hsl(260,70%,30%)" strokeWidth="1.5" />
                ))}
                <text x="70" y="175" fill="hsl(0,0%,50%)" fontSize="10">{en?"Dendrites":"Dendritas"}</text>
                {/* Axon */}
                <line x1="245" y1="220" x2="330" y2="220" stroke="hsl(260,70%,40%)" strokeWidth="2.5" />
                <text x="290" y="210" fill="hsl(0,0%,50%)" fontSize="10">{en?"Axon":"Axón"}</text>
              </g>

              {/* Arrow */}
              <text x="400" y="225" textAnchor="middle" fill="hsl(260,70%,50%)" fontSize="28" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>→</text>

              {/* Artificial neuron */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                <text x="600" y="125" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="13" fontWeight="600">{en ? "Artificial" : "Artificial"}</text>
                <circle cx="600" cy="220" r="45" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,45%)" strokeWidth="2.5" filter="url(#glowIndigo)">
                  <animate attributeName="r" values="43;47;43" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x="600" y="210" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">Σ + f</text>
                <text x="600" y="235" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="10">{en?"sum + activate":"suma + activa"}</text>
                {/* Inputs */}
                {[{y:170,l:"x₁"},{y:220,l:"x₂"},{y:270,l:"x₃"}].map((inp,i)=>(
                  <g key={i}>
                    <circle cx="470" cy={inp.y} r="14" fill="hsl(260,70%,18%)" stroke="hsl(260,70%,35%)" strokeWidth="1.5" />
                    <text x="470" y={inp.y+4} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{inp.l}</text>
                    <line x1="484" y1={inp.y} x2="555" y2="220" stroke="hsl(260,70%,30%)" strokeWidth="1.5" />
                  </g>
                ))}
                {/* Output */}
                <line x1="645" y1="220" x2="720" y2="220" stroke="hsl(260,70%,40%)" strokeWidth="2" />
                <circle cx="735" cy="220" r="12" fill="hsl(260,70%,18%)" stroke="hsl(260,70%,35%)" strokeWidth="1.5" />
                <text x="735" y="224" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="10">y</text>
              </g>

              {/* Bottom labels */}
              {[
                {x:200,icon:"🧬",text:en?"Receives signals":"Recibe señales"},
                {x:400,icon:"⚡",text:en?"Processes info":"Procesa info"},
                {x:600,icon:"📤",text:en?"Sends output":"Envía resultado"},
              ].map((b,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${600+i*200}ms`}}>
                  <text x={b.x} y="360" textAnchor="middle" fontSize="20">{b.icon}</text>
                  <text x={b.x} y="385" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12">{b.text}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(260,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}}>{en?"A node = digital version of a neuron":"Un nodo = versión digital de una neurona"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "Weights: The Importance Filter" : "Pesos: El Filtro de Importancia"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"They decide how much each input matters":"Deciden cuánto importa cada entrada"}</text>

              {/* Central neuron */}
              <circle cx="500" cy="250" r="50" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,45%)" strokeWidth="2.5" filter="url(#glowIndigo)" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="500" y="255" textAnchor="middle" fill="hsl(260,70%,70%)" fontSize="20" fontWeight="bold">Σ</text>

              {/* Weighted inputs */}
              {[
                {y:150, label:en?"Price":"Precio", w:"0.9", thick:5, color:"hsl(120,60%,50%)"},
                {y:250, label:en?"Color":"Color", w:"0.1", thick:1, color:"hsl(0,60%,50%)"},
                {y:350, label:en?"Brand":"Marca", w:"0.7", thick:3.5, color:"hsl(50,70%,55%)"},
              ].map((inp,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
                  <rect x="100" y={inp.y-22} width="140" height="44" rx="10" fill="hsl(0,0%,11%)" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
                  <text x="170" y={inp.y+5} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14" fontWeight="500">{inp.label}</text>
                  <line x1="240" y1={inp.y} x2="450" y2="250" stroke={inp.color} strokeWidth={inp.thick} opacity="0.7" />
                  {/* Weight badge */}
                  <rect x="310" y={inp.y-30} width="60" height="24" rx="6" fill="hsl(260,70%,15%)" stroke="hsl(260,70%,40%)" strokeWidth="1" />
                  <text x="340" y={inp.y-14} textAnchor="middle" fill="hsl(260,70%,70%)" fontSize="12" fontWeight="bold">w={inp.w}</text>
                </g>
              ))}

              {/* Legend */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1000ms"}}>
                <rect x="570" y="140" width="190" height="100" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="665" y="165" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12" fontWeight="600">{en?"Line thickness":"Grosor de línea"}</text>
                <line x1="590" y1="185" x2="640" y2="185" stroke="hsl(120,60%,50%)" strokeWidth="5" />
                <text x="660" y="189" fill="hsl(0,0%,60%)" fontSize="11">{en?"= High weight":"= Peso alto"}</text>
                <line x1="590" y1="215" x2="640" y2="215" stroke="hsl(0,60%,50%)" strokeWidth="1" />
                <text x="660" y="219" fill="hsl(0,0%,60%)" fontSize="11">{en?"= Low weight":"= Peso bajo"}</text>
              </g>

              <text x="400" y="440" textAnchor="middle" fill="hsl(260,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}}>{en?"Weights are adjusted during training":"Los pesos se ajustan durante el entrenamiento"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "Bias: The Fine Tuner" : "Sesgo (Bias): El Ajuste Fino"}</text>

              {/* Formula visualization */}
              <rect x="100" y="90" width="600" height="70" rx="12" fill="hsl(260,70%,8%)" stroke="hsl(260,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="120" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-500">y = f( x₁·w₁ + x₂·w₂ + x₃·w₃ + </text>
              <text x="400" y="145" textAnchor="middle" fill="hsl(260,70%,65%)" fontSize="18" fontFamily="monospace" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">b )</text>

              {/* Analogy: threshold slider */}
              <text x="400" y="200" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>{en?"Think of bias as a threshold slider":"Piensa en el sesgo como un control de umbral"}</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                {/* Slider track */}
                <rect x="200" y="240" width="400" height="8" rx="4" fill="hsl(0,0%,15%)" />
                <rect x="200" y="240" width="250" height="8" rx="4" fill="url(#gradIndigo)" />
                {/* Slider thumb */}
                <circle cx="450" cy="244" r="14" fill="hsl(260,70%,50%)" filter="url(#glowIndigo)">
                  <animate attributeName="cx" values="350;450;350" dur="4s" repeatCount="indefinite" />
                </circle>
                <text x="200" y="280" fill="hsl(0,0%,50%)" fontSize="11">{en?"Easy to activate":"Fácil de activar"}</text>
                <text x="600" y="280" textAnchor="end" fill="hsl(0,0%,50%)" fontSize="11">{en?"Hard to activate":"Difícil de activar"}</text>
              </g>

              {/* Examples */}
              {[
                {icon:"🔋",text:en?"bias = -2 → neuron needs strong inputs":"bias = -2 → neurona necesita entradas fuertes"},
                {icon:"⚡",text:en?"bias = +3 → neuron activates easily":"bias = +3 → neurona se activa fácilmente"},
                {icon:"🎯",text:en?"Bias shifts the decision boundary":"bias desplaza la frontera de decisión"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${700+i*250}ms`}}>
                  <text x="170" y={330+i*45} fontSize="20">{item.icon}</text>
                  <text x="210" y={330+i*45} fill="hsl(0,0%,75%)" fontSize="14">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "Activation Functions" : "Funciones de Activación"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"They decide if the neuron 'fires' or not":"Deciden si la neurona se 'enciende' o no"}</text>

              {/* ReLU graph */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"200ms"}}>
                <rect x="80" y="110" width="280" height="180" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="220" y="135" textAnchor="middle" fill="hsl(260,70%,65%)" fontSize="14" fontWeight="600">ReLU</text>
                {/* Axes */}
                <line x1="120" y1="260" x2="330" y2="260" stroke="hsl(0,0%,30%)" strokeWidth="1" />
                <line x1="220" y1="150" x2="220" y2="280" stroke="hsl(0,0%,30%)" strokeWidth="1" />
                {/* ReLU line */}
                <line x1="120" y1="260" x2="220" y2="260" stroke="hsl(0,60%,50%)" strokeWidth="2.5" />
                <line x1="220" y1="260" x2="330" y2="170" stroke="hsl(120,60%,50%)" strokeWidth="2.5" />
                <text x="160" y="255" fill="hsl(0,0%,50%)" fontSize="10">0</text>
                <text x="300" y="185" fill="hsl(120,60%,50%)" fontSize="10">{en?"Active":"Activa"}</text>
              </g>

              {/* Sigmoid graph */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                <rect x="440" y="110" width="280" height="180" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="580" y="135" textAnchor="middle" fill="hsl(260,70%,65%)" fontSize="14" fontWeight="600">Sigmoid</text>
                <line x1="480" y1="260" x2="690" y2="260" stroke="hsl(0,0%,30%)" strokeWidth="1" />
                <line x1="580" y1="150" x2="580" y2="280" stroke="hsl(0,0%,30%)" strokeWidth="1" />
                {/* Sigmoid curve approximation */}
                <path d="M480,255 Q530,250 560,230 Q580,200 600,180 Q630,165 690,160" fill="none" stroke="hsl(260,70%,55%)" strokeWidth="2.5" />
                <text x="500" y="248" fill="hsl(0,0%,50%)" fontSize="10">0</text>
                <text x="670" y="155" fill="hsl(260,70%,55%)" fontSize="10">1</text>
              </g>

              {/* Descriptions */}
              {[
                {icon:"⚡",text:en?"ReLU: most popular, fast (if x>0 → x, else 0)":"ReLU: la más popular, rápida (si x>0 → x, sino 0)"},
                {icon:"📊",text:en?"Sigmoid: outputs 0-1, good for probabilities":"Sigmoid: salida 0-1, buena para probabilidades"},
                {icon:"🎯",text:en?"Without activation, network = just linear math":"Sin activación, la red = solo matemática lineal"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${800+i*200}ms`}}>
                  <text x="130" y={340+i*42} fontSize="18">{item.icon}</text>
                  <text x="165" y={340+i*42} fill="hsl(0,0%,75%)" fontSize="13">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "A Complete Neuron in Action" : "Una Neurona Completa en Acción"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Example: Should I buy this product?":"Ejemplo: ¿Debo comprar este producto?"}</text>

              {/* Input values */}
              {[
                {y:140, label:en?"Price: 8/10":"Precio: 8/10", val:"0.8", w:"0.5"},
                {y:220, label:en?"Reviews: 9/10":"Reseñas: 9/10", val:"0.9", w:"0.8"},
                {y:300, label:en?"Shipping: 3/10":"Envío: 3/10", val:"0.3", w:"0.2"},
              ].map((inp,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
                  <rect x="50" y={inp.y-18} width="160" height="36" rx="8" fill="hsl(0,0%,11%)" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                  <text x="130" y={inp.y+5} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="12">{inp.label}</text>
                  <line x1="210" y1={inp.y} x2="370" y2="220" stroke="hsl(260,70%,35%)" strokeWidth={parseFloat(inp.w)*6} opacity="0.6" />
                  <text x="280" y={inp.y-12} textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="11" fontWeight="bold">×{inp.w}</text>
                </g>
              ))}

              {/* Neuron */}
              <circle cx="400" cy="220" r="35" fill="hsl(260,70%,12%)" stroke="hsl(260,70%,45%)" strokeWidth="2" filter="url(#glowIndigo)" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"700ms"}} />
              <text x="400" y="225" textAnchor="middle" fill="hsl(260,70%,70%)" fontSize="14" fontWeight="bold">Σ+b</text>

              {/* Computation */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>
                <rect x="480" y="140" width="280" height="160" rx="12" fill="hsl(260,70%,6%)" stroke="hsl(260,70%,20%)" strokeWidth="1" />
                <text x="620" y="168" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="12" fontWeight="600">{en?"Calculation":"Cálculo"}</text>
                <text x="620" y="195" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12" fontFamily="monospace">0.8×0.5 = 0.40</text>
                <text x="620" y="218" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12" fontFamily="monospace">0.9×0.8 = 0.72</text>
                <text x="620" y="241" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12" fontFamily="monospace">0.3×0.2 = 0.06</text>
                <line x1="520" y1="255" x2="720" y2="255" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                <text x="620" y="278" textAnchor="middle" fill="hsl(120,60%,55%)" fontSize="14" fontFamily="monospace" fontWeight="bold">Σ=1.18 +b(0.1) = 1.28</text>
              </g>

              {/* Result */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>
                <rect x="250" y="370" width="300" height="50" rx="12" fill="hsl(120,60%,10%)" stroke="hsl(120,60%,35%)" strokeWidth="1.5" />
                <text x="400" y="400" textAnchor="middle" fill="hsl(120,60%,60%)" fontSize="15" fontWeight="bold">{en?"ReLU(1.28) = 1.28 → BUY! ✓":"ReLU(1.28) = 1.28 → ¡COMPRAR! ✓"}</text>
              </g>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "From One Neuron to Millions" : "De Una Neurona a Millones"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Real neural networks have layers of neurons":"Las redes neuronales reales tienen capas de neuronas"}</text>

              {/* Layer visualization */}
              {[
                {x:120, label:en?"Input":"Entrada", nodes:3, color:"hsl(200,60%,45%)"},
                {x:300, label:en?"Hidden 1":"Oculta 1", nodes:5, color:"hsl(260,70%,50%)"},
                {x:500, label:en?"Hidden 2":"Oculta 2", nodes:4, color:"hsl(280,60%,50%)"},
                {x:680, label:en?"Output":"Salida", nodes:2, color:"hsl(120,60%,45%)"},
              ].map((layer,li)=>(
                <g key={li} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${li*300}ms`}}>
                  <text x={layer.x} y="115" textAnchor="middle" fill={layer.color} fontSize="12" fontWeight="600">{layer.label}</text>
                  {Array.from({length:layer.nodes}).map((_,ni)=>{
                    const yPos = 160 + ni * (240/layer.nodes);
                    return (
                      <g key={ni}>
                        <circle cx={layer.x} cy={yPos} r="16" fill="hsl(0,0%,10%)" stroke={layer.color} strokeWidth="1.5" />
                        {/* Connections to next layer */}
                        {li < 3 && (
                          <g opacity="0.2">
                            {Array.from({length:[5,4,2][li]||0}).map((_,ci)=>{
                              const nextNodes = [5,4,2][li];
                              const nextX = [300,500,680][li];
                              const nextY = 160 + ci * (240/nextNodes);
                              return <line key={ci} x1={layer.x+16} y1={yPos} x2={nextX-16} y2={nextY} stroke={layer.color} strokeWidth="0.8" />;
                            })}
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              ))}

              {/* Scale info */}
              {[
                {icon:"🧮",text:en?"GPT-4: ~1.8 trillion parameters (weights+biases)":"GPT-4: ~1.8 billones de parámetros (pesos+sesgos)"},
                {icon:"🧠",text:en?"Human brain: ~86 billion neurons, 100T synapses":"Cerebro humano: ~86 mil millones de neuronas"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${1200+i*250}ms`}}>
                  <text x="130" y={430+i*35} fontSize="18">{item.icon}</text>
                  <text x="165" y={430+i*35} fill="hsl(0,0%,65%)" fontSize="13">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradIndigo)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="url(#gradIndigoFade)" stroke="hsl(260,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                {icon:"🔵",text:en?"Node: receives data, processes it, sends result":"Nodo: recibe datos, los procesa y envía resultado"},
                {icon:"⚖️",text:en?"Weight: how important each input is (learned)":"Peso: qué tan importante es cada entrada (se aprende)"},
                {icon:"🎚️",text:en?"Bias: fine-tuning that controls activation threshold":"Sesgo: ajuste fino que controla el umbral de activación"},
                {icon:"⚡",text:en?"Activation: non-linear function (ReLU, Sigmoid...)":"Activación: función no lineal (ReLU, Sigmoid...)"},
                {icon:"🧮",text:en?"Formula: y = f(Σ(xᵢ·wᵢ) + b)":"Fórmula: y = f(Σ(xᵢ·wᵢ) + b)"},
                {icon:"🏗️",text:en?"Layers of neurons = deep neural network":"Capas de neuronas = red neuronal profunda"},
                {icon:"🧠",text:en?"Billions of these = GPT, DALL-E, AlphaFold...":"Miles de millones = GPT, DALL-E, AlphaFold..."},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <text x="155" y={130+i*42} fontSize="20">{item.icon}</text>
                  <text x="195" y={130+i*42} fill="hsl(0,0%,85%)" fontSize="14.5">{item.text}</text>
                </g>
              ))}
              <text x="400" y="455" textAnchor="middle" fill="hsl(260,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Mark this concept as completed! ↑":"¡Marca este concepto como completado! ↑"}</text>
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
