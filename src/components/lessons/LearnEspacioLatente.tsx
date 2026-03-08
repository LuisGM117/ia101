import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnEspacioLatente() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Latent Space" : "Espacio Latente"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The 'mental world' where AI stores concepts" : "El 'mundo mental' donde la IA guarda los conceptos"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowPurple" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <radialGradient id="spaceGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(290,70%,12%)" />
              <stop offset="100%" stopColor="hsl(290,70%,3%)" />
            </radialGradient>
            <linearGradient id="gradPurple" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(290,70%,60%)" />
              <stop offset="100%" stopColor="hsl(270,70%,50%)" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "What is Latent Space?" : "¿Qué es el Espacio Latente?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "A mathematical universe where AI's 'ideas' live" : "Un universo matemático donde viven las 'ideas' de la IA"}</text>

              {/* Space background */}
              <circle cx="400" cy="270" r="150" fill="url(#spaceGrad)" stroke="hsl(290,70%,20%)" strokeWidth="1" strokeDasharray="4 4" opacity={animate?1:0} className="transition-opacity duration-500" />

              {/* Concept dots with clusters */}
              {[
                {cx:320,cy:210,label:"🐱",name:en?"cat":"gato",cluster:"animal"},
                {cx:345,cy:240,label:"🐯",name:en?"tiger":"tigre",cluster:"animal"},
                {cx:370,cy:280,label:"🐕",name:en?"dog":"perro",cluster:"animal"},
                {cx:350,cy:310,label:"🐺",name:en?"wolf":"lobo",cluster:"animal"},
                {cx:470,cy:220,label:"🚗",name:en?"car":"auto",cluster:"vehicle"},
                {cx:490,cy:255,label:"🚌",name:en?"bus":"bus",cluster:"vehicle"},
                {cx:460,cy:340,label:"🏠",name:en?"house":"casa",cluster:"place"},
                {cx:430,cy:360,label:"🏢",name:en?"building":"edificio",cluster:"place"},
              ].map((dot,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${200+i*150}ms`}}>
                  <circle cx={dot.cx} cy={dot.cy} r="5" fill="hsl(290,70%,55%)" filter="url(#glowPurple)">
                    <animate attributeName="r" values="4;6;4" dur={`${2+i*0.3}s`} repeatCount="indefinite" />
                  </circle>
                  <text x={dot.cx+12} y={dot.cy+4} fill="hsl(0,0%,70%)" fontSize="11">{dot.label} {dot.name}</text>
                </g>
              ))}

              {/* Cluster circles */}
              <ellipse cx="348" cy="260" rx="60" ry="65" fill="none" stroke="hsl(200,60%,30%)" strokeWidth="1" strokeDasharray="3 3" opacity={animate?0.5:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}} />
              <text x="280" y="200" fill="hsl(200,60%,45%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en?"Animals":"Animales"}</text>

              <ellipse cx="478" cy="240" rx="40" ry="35" fill="none" stroke="hsl(40,60%,35%)" strokeWidth="1" strokeDasharray="3 3" opacity={animate?0.5:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}} />

              <text x="400" y="450" textAnchor="middle" fill="hsl(290,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1600ms"}}>{en ? "Similar concepts are close, different ones are far" : "Conceptos similares están cerca, diferentes están lejos"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Dimensions: Beyond 3D" : "Dimensiones: Más allá del 3D"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "Latent spaces can have hundreds or thousands of dimensions" : "Los espacios latentes pueden tener cientos o miles de dimensiones"}</text>

              {/* Dimension comparison */}
              {[
                {x:130,y:160,dim:"1D",desc:en?"A line":"Una línea",visual:"line"},
                {x:300,y:160,dim:"2D",desc:en?"A plane":"Un plano",visual:"square"},
                {x:470,y:160,dim:"3D",desc:en?"A cube":"Un cubo",visual:"cube"},
                {x:640,y:160,dim:"768D",desc:en?"BERT embedding":"Embedding BERT",visual:"hyper"},
              ].map((d,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
                  <rect x={d.x-55} y={d.y} width="110" height="130" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(290,70%,20%)" strokeWidth="1" />
                  <text x={d.x} y={d.y+25} textAnchor="middle" fill="hsl(290,70%,65%)" fontSize="16" fontWeight="bold">{d.dim}</text>
                  {d.visual==="line" && <line x1={d.x-30} y1={d.y+70} x2={d.x+30} y2={d.y+70} stroke="hsl(290,70%,50%)" strokeWidth="2.5" />}
                  {d.visual==="square" && <rect x={d.x-25} y={d.y+45} width="50" height="50" fill="none" stroke="hsl(290,70%,50%)" strokeWidth="2" />}
                  {d.visual==="cube" && (
                    <g>
                      <rect x={d.x-20} y={d.y+50} width="35" height="35" fill="none" stroke="hsl(290,70%,50%)" strokeWidth="1.5" />
                      <rect x={d.x-8} y={d.y+42} width="35" height="35" fill="none" stroke="hsl(290,70%,35%)" strokeWidth="1.5" />
                      <line x1={d.x-20} y1={d.y+50} x2={d.x-8} y2={d.y+42} stroke="hsl(290,70%,40%)" strokeWidth="1" />
                      <line x1={d.x+15} y1={d.y+50} x2={d.x+27} y2={d.y+42} stroke="hsl(290,70%,40%)" strokeWidth="1" />
                    </g>
                  )}
                  {d.visual==="hyper" && (
                    <g>
                      {Array.from({length:8}).map((_,j)=>(
                        <circle key={j} cx={d.x-15+j*4.5} cy={d.y+55+Math.sin(j)*12} r="3" fill="hsl(290,70%,50%)" opacity={0.3+j*0.1}>
                          <animate attributeName="cy" values={`${d.y+55+Math.sin(j)*12};${d.y+60+Math.cos(j)*10};${d.y+55+Math.sin(j)*12}`} dur={`${2+j*0.2}s`} repeatCount="indefinite" />
                        </circle>
                      ))}
                      <text x={d.x} y={d.y+85} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">∞</text>
                    </g>
                  )}
                  <text x={d.x} y={d.y+115} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">{d.desc}</text>
                </g>
              ))}

              {/* Models and their dimensions */}
              {[
                {model:"Word2Vec",dims:"300",color:"hsl(200,60%,50%)"},
                {model:"BERT",dims:"768",color:"hsl(260,60%,50%)"},
                {model:"GPT-4",dims:"12,288",color:"hsl(290,70%,55%)"},
                {model:"DALL-E 3",dims:"~1,024",color:"hsl(330,60%,50%)"},
              ].map((m,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${1200+i*200}ms`}}>
                  <rect x={110+i*170} y="340" width="150" height="50" rx="8" fill="hsl(0,0%,10%)" stroke={m.color} strokeWidth="1.5" />
                  <text x={185+i*170} y="362" textAnchor="middle" fill={m.color} fontSize="13" fontWeight="600">{m.model}</text>
                  <text x={185+i*170} y="380" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{m.dims} dims</text>
                </g>
              ))}

              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"2000ms"}}>{en?"More dimensions = richer representation of concepts":"Más dimensiones = representación más rica de conceptos"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Compression: Reality → Latent" : "Compresión: Realidad → Latente"}</text>

              {/* Encoder-Decoder pipeline */}
              <g opacity={animate?1:0} className="transition-opacity duration-500">
                <rect x="40" y="130" width="160" height="180" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
                <text x="120" y="165" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontWeight="600">{en?"Real Data":"Datos Reales"}</text>
                <text x="120" y="210" textAnchor="middle" fontSize="28">📷🎵📝</text>
                <text x="120" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en?"High dimension":"Alta dimensión"}</text>
                <text x="120" y="275" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="10">{en?"(millions of pixels)":"(millones de píxeles)"}</text>
              </g>

              {/* Encoder arrow */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>
                <path d="M200,220 L280,220" fill="none" stroke="hsl(290,70%,40%)" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="240" y="205" textAnchor="middle" fill="hsl(290,70%,50%)" fontSize="11" fontWeight="600">{en?"Encoder":"Encoder"}</text>
              </g>

              {/* Latent space - compressed */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"600ms"}}>
                <rect x="300" y="160" width="120" height="120" rx="20" fill="url(#spaceGrad)" stroke="hsl(290,70%,45%)" strokeWidth="2" filter="url(#glowPurple)">
                  <animate attributeName="opacity" values="0.85;1;0.85" dur="3s" repeatCount="indefinite" />
                </rect>
                <text x="360" y="205" textAnchor="middle" fill="hsl(290,70%,70%)" fontSize="13" fontWeight="700">{en?"Latent":"Espacio"}</text>
                <text x="360" y="225" textAnchor="middle" fill="hsl(290,70%,70%)" fontSize="13" fontWeight="700">{en?"Space":"Latente"}</text>
                <text x="360" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{en?"Compressed":"Comprimido"}</text>
              </g>

              {/* Decoder arrow */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>
                <path d="M420,220 L500,220" fill="none" stroke="hsl(290,70%,40%)" strokeWidth="2" />
                <text x="460" y="205" textAnchor="middle" fill="hsl(290,70%,50%)" fontSize="11" fontWeight="600">{en?"Decoder":"Decoder"}</text>
              </g>

              {/* Output */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>
                <rect x="520" y="130" width="160" height="180" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(120,60%,25%)" strokeWidth="1.5" />
                <text x="600" y="165" textAnchor="middle" fill="hsl(120,60%,55%)" fontSize="13" fontWeight="600">{en?"Generated":"Generado"}</text>
                <text x="600" y="210" textAnchor="middle" fontSize="28">✨🎨💬</text>
                <text x="600" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en?"Reconstructed":"Reconstruido"}</text>
                <text x="600" y="275" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="10">{en?"(new content!)":"(¡contenido nuevo!)"}</text>
              </g>

              {/* Key insight */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1500ms"}}>
                <rect x="150" y="360" width="500" height="60" rx="12" fill="hsl(290,70%,6%)" stroke="hsl(290,70%,25%)" strokeWidth="1" />
                <text x="400" y="385" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="14" fontWeight="600">{en?"Key: The model learns WHAT MATTERS, discards the rest":"Clave: El modelo aprende LO QUE IMPORTA, descarta el resto"}</text>
                <text x="400" y="405" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">{en?"Like remembering a melody, not every sound wave":"Como recordar una melodía, no cada onda sonora"}</text>
              </g>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Navigating Latent Space" : "Navegando el Espacio Latente"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Moving through it creates new content":"Moverse por él crea nuevo contenido"}</text>

              {/* Latent space with path */}
              <circle cx="400" cy="260" r="160" fill="url(#spaceGrad)" stroke="hsl(290,70%,20%)" strokeWidth="1" strokeDasharray="4 4" opacity={animate?1:0} className="transition-opacity duration-500" />

              {/* Points */}
              {[
                {cx:310,cy:200,label:en?"😊 Happy face":"😊 Cara feliz"},
                {cx:490,cy:200,label:en?"😢 Sad face":"😢 Cara triste"},
                {cx:350,cy:340,label:en?"👨 Man":"👨 Hombre"},
                {cx:460,cy:340,label:en?"👩 Woman":"👩 Mujer"},
              ].map((pt,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${300+i*200}ms`}}>
                  <circle cx={pt.cx} cy={pt.cy} r="6" fill="hsl(290,70%,55%)" filter="url(#glowPurple)" />
                  <text x={pt.cx} y={pt.cy-15} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{pt.label}</text>
                </g>
              ))}

              {/* Interpolation path */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1100ms"}}>
                <line x1="310" y1="200" x2="490" y2="200" stroke="hsl(50,70%,50%)" strokeWidth="1.5" strokeDasharray="5 3" />
                <circle cx="400" cy="200" r="8" fill="hsl(50,70%,50%)" filter="url(#glowPurple)">
                  <animate attributeName="cx" values="340;460;340" dur="4s" repeatCount="indefinite" />
                </circle>
                <text x="400" y="180" textAnchor="middle" fill="hsl(50,70%,60%)" fontSize="11" fontWeight="600">{en?"😐 Neutral (interpolation)":"😐 Neutral (interpolación)"}</text>
              </g>

              {/* Arithmetic */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1500ms"}}>
                <rect x="140" y="400" width="520" height="50" rx="10" fill="hsl(290,70%,6%)" stroke="hsl(290,70%,25%)" strokeWidth="1" />
                <text x="400" y="420" textAnchor="middle" fill="hsl(290,70%,65%)" fontSize="14" fontFamily="monospace" fontWeight="600">{en?"king - man + woman ≈ queen":"rey - hombre + mujer ≈ reina"}</text>
                <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en?"Vector arithmetic works in latent space!":"¡La aritmética vectorial funciona en el espacio latente!"}</text>
              </g>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Real Applications" : "Aplicaciones Reales"}</text>

              {[
                {y:110,icon:"🎨",app:"DALL-E / Midjourney",desc:en?"Navigate latent space of images to create art":"Navegan el espacio latente de imágenes para crear arte"},
                {y:170,icon:"💬",app:"GPT / Claude",desc:en?"Search latent space for the best next token":"Buscan en su espacio latente el mejor siguiente token"},
                {y:230,icon:"🔍",app:en?"Semantic Search":"Búsqueda Semántica",desc:en?"Find things by meaning, not exact words":"Encuentran cosas por significado, no palabras exactas"},
                {y:290,icon:"🧬",app:"AlphaFold",desc:en?"Latent space of protein shapes":"Espacio latente de formas de proteínas"},
                {y:350,icon:"🎵",app:"MusicLM / Suno",desc:en?"Navigate latent space of sounds and melodies":"Navegan el espacio latente de sonidos y melodías"},
                {y:410,icon:"🎮",app:en?"Game AI":"IA en Juegos",desc:en?"Latent space of strategies and game states":"Espacio latente de estrategias y estados de juego"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
                  <text x="80" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="115" y={item.y-3} fill="hsl(290,70%,65%)" fontSize="14" fontWeight="600">{item.app}</text>
                  <text x="115" y={item.y+16} fill="hsl(0,0%,60%)" fontSize="12">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="470" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Every generative model works in a latent space":"Todo modelo generativo trabaja en un espacio latente"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Embeddings = Coordinates in Latent Space" : "Embeddings = Coordenadas en el Espacio Latente"}</text>

              {/* Text to embedding visualization */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                <rect x="50" y="100" width="200" height="50" rx="10" fill="hsl(0,0%,11%)" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                <text x="150" y="130" textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="14">"{en?"The cat sleeps":"El gato duerme"}"</text>
              </g>

              <text x="300" y="130" textAnchor="middle" fill="hsl(290,70%,45%)" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"300ms"}}>→</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>
                <rect x="340" y="100" width="420" height="50" rx="10" fill="hsl(290,70%,8%)" stroke="hsl(290,70%,30%)" strokeWidth="1" />
                <text x="550" y="130" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="12" fontFamily="monospace">[0.23, -0.87, 0.45, 0.12, ..., -0.34]</text>
              </g>

              {/* Similarity example */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"800ms"}}>
                <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="14" fontWeight="600">{en?"Cosine Similarity":"Similitud Coseno"}</text>

                {[
                  {a:en?"cat":"gato",b:en?"kitten":"gatito",sim:"0.92",color:"hsl(120,60%,50%)"},
                  {a:en?"cat":"gato",b:en?"dog":"perro",sim:"0.75",color:"hsl(50,70%,50%)"},
                  {a:en?"cat":"gato",b:en?"car":"auto",sim:"0.15",color:"hsl(0,60%,50%)"},
                ].map((pair,i)=>(
                  <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${1000+i*250}ms`}}>
                    <rect x="130" y={225+i*55} width="540" height="42" rx="8" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                    <text x="200" y={251+i*55} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13">{pair.a}</text>
                    <text x="310" y={251+i*55} textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="13">↔</text>
                    <text x="420" y={251+i*55} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13">{pair.b}</text>
                    {/* Similarity bar */}
                    <rect x="510" y={237+i*55} width="100" height="16" rx="4" fill="hsl(0,0%,15%)" />
                    <rect x="510" y={237+i*55} width={parseFloat(pair.sim)*100} height="16" rx="4" fill={pair.color} opacity="0.7" />
                    <text x="625" y={251+i*55} fill={pair.color} fontSize="13" fontWeight="bold">{pair.sim}</text>
                  </g>
                ))}
              </g>

              <text x="400" y="440" textAnchor="middle" fill="hsl(290,70%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1800ms"}}>{en?"Embeddings power search, recommendations, and understanding":"Los embeddings potencian búsqueda, recomendaciones y comprensión"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradPurple)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(290,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                {icon:"🌌",text:en?"Mathematical universe where AI stores concepts":"Universo matemático donde la IA guarda conceptos"},
                {icon:"📐",text:en?"Compresses complex info into coordinates":"Comprime información compleja en coordenadas"},
                {icon:"🤝",text:en?"Similar things are close in this space":"Cosas similares están cerca en este espacio"},
                {icon:"🧭",text:en?"Navigating it = generating new content":"Navegarlo = generar contenido nuevo"},
                {icon:"📊",text:en?"Embeddings = coordinates for concepts":"Embeddings = coordenadas para conceptos"},
                {icon:"➕",text:en?"Vector math works: king-man+woman=queen":"Aritmética vectorial: rey-hombre+mujer=reina"},
                {icon:"🧠",text:en?"It's the 'inner brain' of every model":"Es el 'cerebro interno' de cada modelo"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <text x="155" y={130+i*42} fontSize="20">{item.icon}</text>
                  <text x="195" y={130+i*42} fill="hsl(0,0%,85%)" fontSize="14.5">{item.text}</text>
                </g>
              ))}
              <text x="400" y="455" textAnchor="middle" fill="hsl(290,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Mark this concept as completed! ↑":"¡Marca este concepto como completado! ↑"}</text>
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
