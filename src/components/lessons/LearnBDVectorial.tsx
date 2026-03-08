import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnBDVectorial() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Vector Database" : "Base de Datos Vectorial"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Store and search by meaning, not keywords" : "Almacenar y buscar por significado, no por palabras"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowTeal" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="gradTeal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(170,70%,50%)" />
              <stop offset="100%" stopColor="hsl(190,70%,40%)" />
            </linearGradient>
            <linearGradient id="gradTealFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(170,70%,15%)" />
              <stop offset="100%" stopColor="hsl(170,70%,3%)" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "Traditional DB vs Vector DB" : "BD Tradicional vs BD Vectorial"}</text>

              {/* Traditional DB */}
              <g opacity={animate?1:0} className="transition-opacity duration-500">
                <rect x="40" y="90" width="340" height="280" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,30%)" strokeWidth="1.5" />
                <text x="210" y="125" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="16" fontWeight="bold">{en ? "Traditional (SQL)" : "Tradicional (SQL)"}</text>
                {/* Table mockup */}
                <rect x="70" y="145" width="280" height="30" rx="4" fill="hsl(0,0%,15%)" />
                <text x="120" y="165" fill="hsl(0,0%,50%)" fontSize="11">ID</text>
                <text x="180" y="165" fill="hsl(0,0%,50%)" fontSize="11">{en?"Name":"Nombre"}</text>
                <text x="270" y="165" fill="hsl(0,0%,50%)" fontSize="11">{en?"Category":"Categoría"}</text>
                {[
                  {id:"1",name:en?"cat":"gato",cat:en?"animal":"animal"},
                  {id:"2",name:en?"dog":"perro",cat:en?"animal":"animal"},
                  {id:"3",name:en?"car":"auto",cat:en?"vehicle":"vehículo"},
                ].map((row,i)=>(
                  <g key={i}>
                    <rect x="70" y={180+i*28} width="280" height="28" rx="0" fill={i%2===0?"hsl(0,0%,11%)":"hsl(0,0%,9%)"} />
                    <text x="120" y={198+i*28} fill="hsl(0,0%,55%)" fontSize="11">{row.id}</text>
                    <text x="180" y={198+i*28} fill="hsl(0,0%,55%)" fontSize="11">{row.name}</text>
                    <text x="270" y={198+i*28} fill="hsl(0,0%,55%)" fontSize="11">{row.cat}</text>
                  </g>
                ))}
                <text x="210" y="300" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12" fontFamily="monospace">WHERE name = "{en?"cat":"gato"}"</text>
                <rect x="80" y="320" width="260" height="30" rx="6" fill="hsl(0,50%,12%)" stroke="hsl(0,50%,30%)" strokeWidth="1" />
                <text x="210" y="340" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="12">❌ {en?'Can\'t find "feline" or "kitten"':'No encuentra "felino" ni "gatito"'}</text>
              </g>

              {/* Vector DB */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>
                <rect x="420" y="90" width="340" height="280" rx="16" fill="hsl(170,70%,4%)" stroke="hsl(170,70%,35%)" strokeWidth="1.5" />
                <text x="590" y="125" textAnchor="middle" fill="hsl(170,70%,60%)" fontSize="16" fontWeight="bold">{en ? "Vector DB" : "BD Vectorial"}</text>
                {/* Vector space mockup */}
                <circle cx="590" cy="230" r="90" fill="hsl(170,70%,3%)" stroke="hsl(170,70%,15%)" strokeWidth="1" strokeDasharray="3 3" />
                {[
                  {cx:555,cy:195,l:en?"cat":"gato",e:"🐱"},
                  {cx:570,cy:215,l:en?"feline":"felino",e:"🐈"},
                  {cx:545,cy:230,l:en?"kitten":"gatito",e:"🐾"},
                  {cx:640,cy:270,l:en?"car":"auto",e:"🚗"},
                ].map((pt,i)=>(
                  <g key={i}>
                    <circle cx={pt.cx} cy={pt.cy} r="4" fill="hsl(170,70%,50%)" filter="url(#glowTeal)">
                      <animate attributeName="r" values="3;5;3" dur={`${2+i*0.3}s`} repeatCount="indefinite" />
                    </circle>
                    <text x={pt.cx+10} y={pt.cy+4} fill="hsl(0,0%,60%)" fontSize="10">{pt.e} {pt.l}</text>
                  </g>
                ))}
                <text x="590" y="345" textAnchor="middle" fill="hsl(120,50%,55%)" fontSize="12">✅ {en?'Finds "feline", "kitten", "kitty"':'Encuentra "felino", "gatito", "minino"'}</text>
              </g>

              <text x="400" y="430" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"800ms"}}>{en?"Search by proximity in space, not exact text":"Busca por cercanía en el espacio, no por texto exacto"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "How Does It Work?" : "¿Cómo Funciona?"}</text>

              {/* Pipeline */}
              {[
                {x:80,y:110,icon:"📝",title:en?"Text":"Texto",desc:en?'"How to train a dog?"':'"¿Cómo entrenar un perro?"'},
                {x:260,y:110,icon:"🧠",title:en?"Embedding Model":"Modelo Embedding",desc:en?"Converts to numbers":"Convierte a números"},
                {x:440,y:110,icon:"📊",title:en?"Vector":"Vector",desc:"[0.23, -0.87, ...]"},
                {x:620,y:110,icon:"💾",title:en?"Store":"Almacenar",desc:en?"Indexed in DB":"Indexado en BD"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
                  <rect x={item.x} y={item.y} width="140" height="100" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(170,70%,20%)" strokeWidth="1" />
                  <text x={item.x+70} y={item.y+30} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x={item.x+70} y={item.y+55} textAnchor="middle" fill="hsl(170,70%,60%)" fontSize="12" fontWeight="600">{item.title}</text>
                  <text x={item.x+70} y={item.y+75} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{item.desc}</text>
                  {i < 3 && <text x={item.x+155} y={item.y+50} fill="hsl(170,70%,40%)" fontSize="18">→</text>}
                </g>
              ))}

              {/* Search pipeline */}
              <text x="400" y="255" textAnchor="middle" fill="hsl(170,70%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en?"Search Process:":"Proceso de Búsqueda:"}</text>

              {[
                {n:"1",text:en?"Your question becomes a vector":"Tu pregunta se convierte en vector",icon:"🔍"},
                {n:"2",text:en?"Compare against all stored vectors":"Compara contra todos los vectores almacenados",icon:"📏"},
                {n:"3",text:en?"Find the closest ones (nearest neighbors)":"Encuentra los más cercanos (vecinos más próximos)",icon:"🎯"},
                {n:"4",text:en?"Return the most similar results":"Devuelve los resultados más similares",icon:"✅"},
              ].map((s,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${1400+i*200}ms`}}>
                  <circle cx="130" cy={290+i*45} r="14" fill="hsl(170,70%,12%)" stroke="hsl(170,70%,40%)" strokeWidth="1.5" />
                  <text x="130" y={295+i*45} textAnchor="middle" fill="hsl(170,70%,65%)" fontSize="12" fontWeight="bold">{s.n}</text>
                  <text x="160" y={295+i*45} fill="hsl(0,0%,75%)" fontSize="13">{s.icon} {s.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "Indexing Algorithms" : "Algoritmos de Indexación"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"How to search fast among millions of vectors":"Cómo buscar rápido entre millones de vectores"}</text>

              {[
                {name:"HNSW",full:en?"Hierarchical Navigable Small World":"Mundo Pequeño Navegable Jerárquico",
                 speed:"⚡⚡⚡",accuracy:"🎯🎯🎯",desc:en?"Graph-based, most popular":"Basado en grafos, el más popular"},
                {name:"IVF",full:en?"Inverted File Index":"Índice de Archivo Invertido",
                 speed:"⚡⚡",accuracy:"🎯🎯",desc:en?"Clusters vectors, good balance":"Agrupa vectores, buen balance"},
                {name:"PQ",full:en?"Product Quantization":"Cuantización de Producto",
                 speed:"⚡⚡⚡",accuracy:"🎯",desc:en?"Compresses vectors, saves memory":"Comprime vectores, ahorra memoria"},
                {name:en?"Flat":"Plano",full:en?"Brute Force":"Fuerza Bruta",
                 speed:"⚡",accuracy:"🎯🎯🎯🎯",desc:en?"Compares all, perfect but slow":"Compara todos, perfecto pero lento"},
              ].map((algo,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
                  <rect x="80" y={110+i*85} width="640" height="72" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(170,70%,15%)" strokeWidth="1" />
                  <rect x="95" y={120+i*85} width="80" height="28" rx="6" fill="hsl(170,70%,10%)" stroke="hsl(170,70%,35%)" strokeWidth="1" />
                  <text x="135" y={139+i*85} textAnchor="middle" fill="hsl(170,70%,65%)" fontSize="13" fontWeight="bold">{algo.name}</text>
                  <text x="200" y={139+i*85} fill="hsl(0,0%,60%)" fontSize="11">{algo.full}</text>
                  <text x="200" y={162+i*85} fill="hsl(0,0%,50%)" fontSize="11">{algo.desc}</text>
                  <text x="530" y={139+i*85} fill="hsl(0,0%,55%)" fontSize="11">{en?"Speed":"Velocidad"}: {algo.speed}</text>
                  <text x="530" y={162+i*85} fill="hsl(0,0%,55%)" fontSize="11">{en?"Accuracy":"Precisión"}: {algo.accuracy}</text>
                </g>
              ))}

              <text x="400" y="470" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}}>{en?"HNSW is the industry standard for most use cases":"HNSW es el estándar de la industria para la mayoría de casos"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "RAG: The Killer Use Case" : "RAG: El Caso de Uso Estrella"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Retrieval-Augmented Generation":"Generación Aumentada por Recuperación"}</text>

              {/* RAG pipeline */}
              {[
                {x:60,y:120,w:150,icon:"👤",title:en?"User":"Usuario",desc:en?'"How do I return\na product?"':'"¿Cómo devuelvo\nun producto?"'},
                {x:250,y:120,w:150,icon:"🔍",title:en?"Vector Search":"Búsqueda Vectorial",desc:en?"Find relevant\ndocuments":"Busca documentos\nrelevantes"},
                {x:440,y:120,w:150,icon:"📄",title:en?"Context":"Contexto",desc:en?"Returns policy\nfound!":"¡Política de\ndevoluciones!"},
                {x:630,y:120,w:130,icon:"🤖",title:"LLM",desc:en?"Generates answer\nwith context":"Genera respuesta\ncon contexto"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
                  <rect x={item.x} y={item.y} width={item.w} height="110" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(170,70%,20%)" strokeWidth="1.5" />
                  <text x={item.x+item.w/2} y={item.y+30} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x={item.x+item.w/2} y={item.y+55} textAnchor="middle" fill="hsl(170,70%,60%)" fontSize="12" fontWeight="600">{item.title}</text>
                  {item.desc.split("\n").map((line,li)=>(
                    <text key={li} x={item.x+item.w/2} y={item.y+75+li*15} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{line}</text>
                  ))}
                  {i<3 && <text x={item.x+item.w+15} y={item.y+55} fill="hsl(170,70%,40%)" fontSize="20">→</text>}
                </g>
              ))}

              {/* Benefits */}
              {[
                {icon:"✅",text:en?"AI answers with YOUR data, not hallucinations":"La IA responde con TUS datos, no alucinaciones"},
                {icon:"📚",text:en?"No need to retrain the model":"No necesita reentrenar el modelo"},
                {icon:"🔄",text:en?"Data stays fresh (just update the DB)":"Los datos se mantienen frescos (solo actualiza la BD)"},
                {icon:"🔒",text:en?"Keep sensitive data private":"Mantiene datos sensibles privados"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${1200+i*200}ms`}}>
                  <text x="130" y={290+i*42} fontSize="18">{item.icon}</text>
                  <text x="165" y={290+i*42} fill="hsl(0,0%,75%)" fontSize="13">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "Popular Vector Databases" : "Bases de Datos Vectoriales Populares"}</text>

              {[
                {name:"Pinecone",icon:"🌲",type:en?"Managed Cloud":"Cloud gestionado",feat:en?"Serverless, scalable, enterprise":"Serverless, escalable, empresarial",color:"hsl(170,70%,50%)"},
                {name:"Weaviate",icon:"🧠",type:en?"Open Source + Cloud":"Open Source + Cloud",feat:en?"GraphQL API, multimodal":"API GraphQL, multimodal",color:"hsl(200,70%,55%)"},
                {name:"ChromaDB",icon:"🎨",type:en?"Open Source":"Open Source",feat:en?"Simple, Python-first, local dev":"Simple, Python-first, dev local",color:"hsl(40,70%,55%)"},
                {name:"pgvector",icon:"🐘",type:en?"PostgreSQL Extension":"Extensión PostgreSQL",feat:en?"Use your existing Postgres!":"¡Usa tu Postgres existente!",color:"hsl(220,60%,55%)"},
                {name:"Qdrant",icon:"🔷",type:en?"Open Source + Cloud":"Open Source + Cloud",feat:en?"Rust-based, very fast":"Basado en Rust, muy rápido",color:"hsl(260,60%,55%)"},
                {name:"Milvus",icon:"🐋",type:en?"Open Source":"Open Source",feat:en?"Billion-scale, GPU support":"Escala billones, soporte GPU",color:"hsl(300,50%,55%)"},
              ].map((db,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <rect x="80" y={90+i*62} width="640" height="52" rx="10" fill="hsl(0,0%,10%)" stroke={db.color} strokeWidth="1" opacity="0.8" />
                  <text x="115" y={122+i*62} textAnchor="middle" fontSize="22">{db.icon}</text>
                  <text x="150" y={112+i*62} fill={db.color} fontSize="14" fontWeight="bold">{db.name}</text>
                  <text x="150" y={130+i*62} fill="hsl(0,0%,50%)" fontSize="11">{db.type}</text>
                  <text x="450" y={122+i*62} fill="hsl(0,0%,65%)" fontSize="12">{db.feat}</text>
                </g>
              ))}

              <text x="400" y="470" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1200ms"}}>{en?"pgvector is the easiest start if you already use PostgreSQL":"pgvector es la opción más fácil si ya usas PostgreSQL"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "When To Use a Vector DB?" : "¿Cuándo Usar una BD Vectorial?"}</text>

              {/* Use cases grid */}
              {[
                {icon:"✅",title:en?"YES: Semantic search":"SÍ: Búsqueda semántica",desc:en?"Find docs by meaning":"Buscar docs por significado",use:true},
                {icon:"✅",title:en?"YES: RAG / AI chatbots":"SÍ: RAG / chatbots IA",desc:en?"Ground LLMs with your data":"Fundamentar LLMs con tus datos",use:true},
                {icon:"✅",title:en?"YES: Recommendations":"SÍ: Recomendaciones",desc:en?"Similar products/content":"Productos/contenido similar",use:true},
                {icon:"✅",title:en?"YES: Deduplication":"SÍ: Deduplicación",desc:en?"Find near-duplicate content":"Encontrar contenido casi duplicado",use:true},
                {icon:"❌",title:en?"NO: Simple lookups":"NO: Búsquedas simples",desc:en?"Exact match → use SQL":"Coincidencia exacta → usa SQL",use:false},
                {icon:"❌",title:en?"NO: Transactions":"NO: Transacciones",desc:en?"ACID needed → use RDBMS":"Necesitas ACID → usa RDBMS",use:false},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
                  <rect x={i<4? 80 : 80} y={95+i*62} width="640" height="50" rx="10" fill={item.use?"hsl(170,70%,4%)":"hsl(0,50%,5%)"} stroke={item.use?"hsl(170,70%,20%)":"hsl(0,40%,20%)"} strokeWidth="1" />
                  <text x="110" y={125+i*62} fontSize="18">{item.icon}</text>
                  <text x="145" y={118+i*62} fill={item.use?"hsl(170,70%,60%)":"hsl(0,50%,55%)"} fontSize="13" fontWeight="600">{item.title}</text>
                  <text x="145" y={136+i*62} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="475" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Often combined: SQL for structure + Vector DB for meaning":"A menudo se combinan: SQL para estructura + BD Vectorial para significado"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#gradTeal)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="url(#gradTealFade)" stroke="hsl(170,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                {icon:"📊",text:en?"Store data as numerical coordinates (embeddings)":"Almacenan datos como coordenadas numéricas (embeddings)"},
                {icon:"🔍",text:en?"Search by meaning, not exact text match":"Buscan por significado, no por texto exacto"},
                {icon:"⚡",text:en?"HNSW algorithm enables fast similarity search":"Algoritmo HNSW permite búsqueda rápida de similitud"},
                {icon:"🤖",text:en?"Essential for RAG: AI + your private data":"Esenciales para RAG: IA + tus datos privados"},
                {icon:"🌲",text:en?"Pinecone, Weaviate, ChromaDB, pgvector, Qdrant":"Pinecone, Weaviate, ChromaDB, pgvector, Qdrant"},
                {icon:"🔗",text:en?"Often paired with traditional SQL databases":"Frecuentemente combinadas con bases SQL tradicionales"},
                {icon:"🚀",text:en?"The backbone of modern AI applications":"La columna vertebral de las apps de IA modernas"},
              ].map((item,i)=>(
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*180}ms`}}>
                  <text x="155" y={130+i*42} fontSize="20">{item.icon}</text>
                  <text x="195" y={130+i*42} fill="hsl(0,0%,85%)" fontSize="14.5">{item.text}</text>
                </g>
              ))}
              <text x="400" y="455" textAnchor="middle" fill="hsl(170,70%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{transitionDelay:"1400ms"}}>{en?"Mark this concept as completed! ↑":"¡Marca este concepto como completado! ↑"}</text>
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
