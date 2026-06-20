/* Phase 5 Lessons - Sistemas Complejos */
import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

function useLesson(maxSteps: number) {
  const [step, setStep] = useState(0);
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const ti = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(ti); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);
  const nav = (
    <div className="flex items-center justify-center gap-6">
      <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.previous")}</button>
      <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
      <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.next")}</button>
    </div>
  );
  return { step, animate, en, nav };
}

type I = { icon: string; es: string; en: string };
function Items({ items, animate, en, y0 = 120, dy = 55 }: { items: I[]; animate: boolean; en: boolean; y0?: number; dy?: number }) {
  return <>{items.map((item, i) => (
    <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 180}ms` }}>
      <text x="140" y={y0 + i * dy} fontSize="18">{item.icon}</text>
      <text x="180" y={y0 + i * dy} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
    </g>
  ))}</>;
}

function Summary({ items, animate, en, c }: { items: I[]; animate: boolean; en: boolean; c: string }) {
  return (
    <g>
      <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
      <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke={c.replace(/55%|50%/, "25%")} strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
      {items.map((item, i) => (
        <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 150}ms` }}>
          <text x="155" y={130 + i * 48} fontSize="22">{item.icon}</text>
          <text x="195" y={130 + i * 48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
        </g>
      ))}
      <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
    </g>
  );
}

function Shell({ title, subtitle, en, children, nav }: { title: string; subtitle: string; en: boolean; children: React.ReactNode; nav: React.ReactNode }) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground text-lg">{subtitle}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />
          {children}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   1. SEMANTIC CHUNKING
   ════════════════════════════════════════════ */
export function LearnSemanticChunking() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(0,70%,55%)";
  return (
    <Shell title={en ? "Semantic Chunking" : "Semantic Chunking"} subtitle={en ? "Splitting documents into intelligent fragments" : "Dividir documentos en fragmentos inteligentes"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Semantic Chunking?" : "¿Qué es Semantic Chunking?"}</text>
          {/* Visual: long document breaking into chunks */}
          <rect x="100" y="80" width="600" height="60" rx="8" fill="hsl(0,70%,10%)" stroke="hsl(0,70%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="115" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "PDF with 100+ pages of text..." : "PDF con 100+ páginas de texto..."}</text>
          <text x="400" y="160" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="14">↓ chunking</text>
          {[0,1,2,3,4].map(i => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
              <rect x={110+i*120} y={180} width={110} height="50" rx="10" fill="hsl(0,70%,8%)" stroke="hsl(0,70%,35%)" strokeWidth="1.5"/>
              <text x={165+i*120} y={200} textAnchor="middle" fill="hsl(0,70%,60%)" fontSize="11">Chunk {i+1}</text>
              <text x={165+i*120} y={218} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">~300 tok</text>
            </g>
          ))}
          <Items items={[
            {icon:"✂️",es:"Dividir documentos largos en fragmentos (chunks)",en:"Split long documents into fragments (chunks)"},
            {icon:"🧠",es:"Cada chunk debe tener sentido por sí solo",en:"Each chunk must make sense on its own"},
            {icon:"🔍",es:"Esencial para RAG (dar contexto a la IA)",en:"Essential for RAG (giving context to AI)"},
          ]} animate={animate} en={en} y0={280} dy={50}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Types of Chunking" : "Tipos de Chunking"}</text>
          {/* Comparison bars */}
          {[
            {label: en?"Fixed size":"Tamaño fijo", w:160, q: en?"Every 500 chars":"Cada 500 caracteres", grade:"C"},
            {label: en?"By paragraphs":"Por párrafos", w:250, q: en?"Respect line breaks":"Respetar saltos de línea", grade:"B"},
            {label: en?"By sections":"Por secciones", w:340, q: en?"Use headings":"Usar títulos/subtítulos", grade:"B+"},
            {label: en?"Semantic":"Semántico", w:420, q: en?"Detect topic changes":"Detectar cambios de tema", grade:"A"},
          ].map((t, i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
              <circle cx="105" cy={115+i*80} r="18" fill={i===3?"hsl(120,60%,12%)":"hsl(0,0%,12%)"} stroke={i===3?"hsl(120,60%,45%)":"hsl(0,0%,30%)"} strokeWidth="1.5"/>
              <text x="105" y={120+i*80} textAnchor="middle" fill={i===3?"hsl(120,60%,65%)":"hsl(0,0%,60%)"} fontSize="13" fontWeight="bold">{t.grade}</text>
              <rect x="140" y={100+i*80} width={t.w} height="30" rx="6" fill={i===3?"hsl(0,70%,15%)":"hsl(0,0%,12%)"} stroke={i===3?"hsl(0,70%,40%)":"hsl(0,0%,25%)"} strokeWidth="1.5"/>
              <text x="150" y={120+i*80} fill={i===3?"hsl(0,70%,70%)":"hsl(0,0%,70%)"} fontSize="13" fontWeight="600">{t.label}</text>
              <text x={150+t.w} y={120+i*80} fill="hsl(0,0%,52%)" fontSize="11">{t.q}</text>
            </g>
          ))}
          <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>{en ? "Semantic is best but most expensive" : "Semántico es el mejor pero más costoso"}</text>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Why Does Size Matter?" : "¿Por qué importa el tamaño?"}</text>
          {/* Goldilocks visual */}
          {[
            {icon:"📦",es:"Chunks muy grandes: demasiado ruido para la IA", en:"Chunks too large: too much noise for AI", fill:"hsl(0,60%,50%)"},
            {icon:"🔍",es:"Chunks muy pequeños: pierden contexto", en:"Chunks too small: lose context", fill:"hsl(40,60%,50%)"},
            {icon:"🎯",es:"Sweet spot: suficiente contexto, mínimo ruido", en:"Sweet spot: enough context, minimal noise", fill:"hsl(120,60%,50%)"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
              <rect x="120" y={100+i*90} width="560" height="60" rx="12" fill="hsl(0,0%,10%)" stroke={item.fill} strokeWidth="1.5"/>
              <text x="150" y={135+i*90} fontSize="20">{item.icon}</text>
              <text x="185" y={135+i*90} fill="hsl(0,0%,75%)" fontSize="14">{en?item.en:item.es}</text>
            </g>
          ))}
          <Items items={[
            {icon:"📊",es:"Overlap: chunks se superponen para no perder ideas",en:"Overlap: chunks overlap to retain ideas"},
            {icon:"💡",es:"Experimentar con tamaño es clave para buen RAG",en:"Experimenting with size is key for good RAG"},
          ]} animate={animate} en={en} y0={400} dy={45}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Overlap Strategy" : "Estrategia de Overlap"}</text>
          {/* Visual: overlapping chunks */}
          {[0,1,2].map(i => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
              <rect x={120+i*180} y={120} width={250} height="80" rx="12" fill={`hsla(0,70%,${20+i*5}%,0.3)`} stroke="hsl(0,70%,40%)" strokeWidth="1"/>
              <text x={245+i*180} y={155} textAnchor="middle" fill="hsl(0,70%,70%)" fontSize="13">Chunk {i+1}</text>
              <text x={245+i*180} y={175} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">200-500 tokens</text>
            </g>
          ))}
          {[0,1].map(i => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+3)*200}ms`}}>
              <rect x={280+i*180} y={130} width={70} height="60" rx="6" fill="hsla(0,70%,50%,0.15)" stroke="hsl(0,70%,60%)" strokeWidth="1" strokeDasharray="4,4"/>
              <text x={315+i*180} y={165} textAnchor="middle" fill="hsl(0,70%,60%)" fontSize="9">overlap</text>
            </g>
          ))}
          <Items items={[
            {icon:"🔗",es:"El overlap asegura continuidad entre chunks",en:"Overlap ensures continuity between chunks"},
            {icon:"📏",es:"Típicamente 10-20% de superposición",en:"Typically 10-20% overlap"},
            {icon:"🧩",es:"Ideas que cruzan límites no se pierden",en:"Ideas crossing boundaries aren't lost"},
            {icon:"💡",es:"Sin overlap: riesgo de partir una idea a la mitad",en:"Without overlap: risk of splitting an idea in half"},
          ]} animate={animate} en={en} y0={260} dy={50}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Embeddings + Vector DB" : "Embeddings + BD Vectorial"}</text>
          {/* Pipeline: Chunk → Embedding → Vector DB → Similarity Search */}
          {[
            {x:80, icon:"✂️", label:"Chunk", sub:""},
            {x:240, icon:"🔢", label:"Embedding", sub:"[0.23, -0.8, ...]"},
            {x:440, icon:"🗄️", label: en?"Vector DB":"BD Vectorial", sub:"Pinecone/Chroma"},
            {x:620, icon:"🔍", label: en?"Similarity":"Similitud", sub: en?"Cosine":"Coseno"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
              <rect x={item.x} y={100} width={130} height="70" rx="12" fill="hsl(0,70%,8%)" stroke="hsl(0,70%,30%)" strokeWidth="1.5"/>
              <text x={item.x+65} y={128} textAnchor="middle" fontSize="18">{item.icon}</text>
              <text x={item.x+65} y={148} textAnchor="middle" fill="hsl(0,70%,65%)" fontSize="12" fontWeight="600">{item.label}</text>
              <text x={item.x+65} y={163} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="9">{item.sub}</text>
              {i<3 && <text x={item.x+145} y={135} fill="hsl(0,70%,40%)" fontSize="16">{"→"}</text>}
            </g>
          ))}
          <Items items={[
            {icon:"📄",es:"Cada chunk se convierte en un vector numérico",en:"Each chunk becomes a numerical vector"},
            {icon:"🧠",es:"Vectores similares = significado similar",en:"Similar vectors = similar meaning"},
            {icon:"⚡",es:"Búsqueda semántica: encontrar por significado, no palabras",en:"Semantic search: find by meaning, not words"},
          ]} animate={animate} en={en} y0={230} dy={50}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "RAG Pipeline Complete" : "Pipeline RAG Completo"}</text>
          {/* Full RAG pipeline - cleaner flow with arrows */}
          {(() => {
            const nodes = [
              {x:80,  y:110, icon:"❓", label: en?"User question":"Pregunta usuario"},
              {x:300, y:110, icon:"🔍", label: en?"Search chunks":"Buscar chunks"},
              {x:520, y:110, icon:"📄", label: en?"Top 5 chunks":"Top 5 chunks"},
              {x:520, y:240, icon:"🧠", label: en?"LLM + context":"LLM + contexto"},
              {x:300, y:240, icon:"💬", label: en?"Grounded answer":"Respuesta anclada"},
            ];
            const arrows = [
              {x1:260, y1:140, x2:300, y2:140},
              {x1:480, y1:140, x2:520, y2:140},
              {x1:590, y1:170, x2:590, y2:240},
              {x1:520, y1:270, x2:480, y2:270},
            ];
            return (
              <>
                <defs>
                  <marker id="rag-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0,0 L10,5 L0,10 z" fill="hsl(0,70%,50%)"/>
                  </marker>
                </defs>
                {arrows.map((a,i) => (
                  <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="hsl(0,70%,40%)" strokeWidth="2" markerEnd="url(#rag-arrow)" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*200}ms`}}/>
                ))}
                {nodes.map((item,i) => (
                  <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
                    <rect x={item.x} y={item.y} width={180} height={60} rx="12" fill="hsl(0,70%,8%)" stroke="hsl(0,70%,40%)" strokeWidth="1.5"/>
                    <text x={item.x+30} y={item.y+38} fontSize="22" textAnchor="middle">{item.icon}</text>
                    <text x={item.x+60} y={item.y+38} fill="hsl(0,0%,78%)" fontSize="12.5" fontWeight="600">{item.label}</text>
                  </g>
                ))}
              </>
            );
          })()}
          <text x="400" y="360" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en ? "Chunking is the foundation of the entire RAG pipeline" : "El chunking es la base de todo el pipeline RAG"}</text>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"✂️",es:"Dividir documentos en fragmentos procesables",en:"Split documents into processable fragments"},
        {icon:"🧠",es:"Chunks semánticos: por significado, no por tamaño",en:"Semantic chunks: by meaning, not size"},
        {icon:"📏",es:"200-500 tokens es el rango ideal típico",en:"200-500 tokens is the typical ideal range"},
        {icon:"🔗",es:"Overlap previene pérdida de información",en:"Overlap prevents information loss"},
        {icon:"🔍",es:"Fundamental para que RAG funcione bien",en:"Fundamental for RAG to work well"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   2. GROUNDING
   ════════════════════════════════════════════ */
export function LearnGrounding() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(0,70%,55%)";
  return (
    <Shell title={en ? "Grounding (Anchoring)" : "Grounding (Anclaje)"} subtitle={en ? "Forcing AI to cite its sources" : "Forzar a la IA a citar sus fuentes"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Grounding?" : "¿Qué es Grounding?"}</text>
          <Items items={[
            {icon:"⚓",es:"Anclar la respuesta de la IA a documentos reales",en:"Anchor AI response to real documents"},
            {icon:"📎",es:"La IA debe citar el párrafo exacto de la fuente",en:"AI must cite the exact paragraph from the source"},
            {icon:"🎯",es:"Reduce alucinaciones drásticamente",en:"Reduces hallucinations drastically"},
            {icon:"📄",es:"Ejemplo: 'Según el documento X, página 5...'",en:"Example: 'According to document X, page 5...'"},
            {icon:"✅",es:"Verificable: puedes revisar la fuente original",en:"Verifiable: you can check the original source"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "How Does It Work?" : "¿Cómo funciona?"}</text>
          {/* Pipeline with numbered steps */}
          {[
            {n:"1",es:"El usuario hace una pregunta",en:"User asks a question",icon:"❓"},
            {n:"2",es:"RAG busca chunks relevantes",en:"RAG searches relevant chunks",icon:"🔍"},
            {n:"3",es:"Se envían al modelo como contexto",en:"Chunks sent to model as context",icon:"📄"},
            {n:"4",es:"El modelo DEBE basar su respuesta en esos chunks",en:"Model MUST base response on those chunks",icon:"🧠"},
            {n:"5",es:"Cita la fuente específica en su respuesta",en:"Cites specific source in its response",icon:"📎"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
              <circle cx="145" cy={120+i*70} r="16" fill="hsl(0,70%,15%)" stroke="hsl(0,70%,40%)" strokeWidth="1.5"/>
              <text x="145" y={125+i*70} textAnchor="middle" fill="hsl(0,70%,70%)" fontSize="13" fontWeight="bold">{item.n}</text>
              <text x="175" y={118+i*70} fontSize="16">{item.icon}</text>
              <text x="205" y={125+i*70} fill="hsl(0,0%,75%)" fontSize="14">{en?item.en:item.es}</text>
              {i<4 && <line x1="145" y1={140+i*70} x2="145" y2={100+(i+1)*70} stroke="hsl(0,70%,25%)" strokeWidth="1" strokeDasharray="4,3"/>}
            </g>
          ))}
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Without vs With Grounding" : "Sin Grounding vs Con Grounding"}</text>
          {/* Side by side comparison */}
          <rect x="60" y="90" width="320" height="180" rx="14" fill="hsl(0,30%,10%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="220" y="120" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">❌ {en?"Without":"Sin"} Grounding</text>
          <text x="220" y="155" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>{en?'"The company made $50M"':'"La empresa facturó $50M"'}</text>
          <text x="220" y="180" textAnchor="middle" fill="hsl(0,50%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>{en?"(Where did it get that?)":"(¿De dónde sacó eso?)"}</text>
          <text x="220" y="250" textAnchor="middle" fill="hsl(0,50%,40%)" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>🤷</text>

          <rect x="420" y="90" width="320" height="180" rx="14" fill="hsl(120,30%,8%)" stroke="hsl(120,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"400ms"}}/>
          <text x="580" y="120" textAnchor="middle" fill="hsl(120,60%,60%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>✅ {en?"With":"Con"} Grounding</text>
          <text x="580" y="155" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"700ms"}}>{en?'"Per Q3 2024 report, $47.3M [p.12]"':'"Según reporte Q3 2024, $47.3M [p.12]"'}</text>
          <text x="580" y="250" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="20" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"800ms"}}>✅</text>

          <Items items={[
            {icon:"🏢",es:"Crítico en medicina, legal, finanzas",en:"Critical in medicine, legal, finance"},
            {icon:"💡",es:"Perplexity AI es un ejemplo perfecto",en:"Perplexity AI is a perfect example"},
          ]} animate={animate} en={en} y0={330} dy={50}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Citation Formats" : "Formatos de Citación"}</text>
          <Items items={[
            {icon:"📌",es:"Inline: 'Según [fuente], párrafo 3...'",en:"Inline: 'According to [source], paragraph 3...'"},
            {icon:"📋",es:"Footnotes: respuesta + lista de fuentes al final",en:"Footnotes: answer + source list at the end"},
            {icon:"🔗",es:"Links: citas con URL clickeable",en:"Links: citations with clickable URL"},
            {icon:"📊",es:"Extractos: citar el texto original exacto",en:"Excerpts: quote the exact original text"},
            {icon:"⭐",es:"Confidence score: % de confianza por afirmación",en:"Confidence score: % confidence per claim"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Hallucination Reduction" : "Reducción de Alucinaciones"}</text>
          {/* Bar chart showing hallucination rates */}
          {[
            {label: en?"No context":"Sin contexto", pct:60, color:"hsl(0,60%,50%)"},
            {label: en?"Basic RAG":"RAG básico", pct:25, color:"hsl(40,60%,50%)"},
            {label: en?"RAG + Grounding":"RAG + Grounding", pct:5, color:"hsl(120,60%,50%)"},
          ].map((bar,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
              <text x="220" y={155+i*100} fill="hsl(0,0%,72%)" fontSize="13" textAnchor="end">{bar.label}</text>
              <rect x="230" y={135+i*100} width={bar.pct*5} height="30" rx="6" fill={bar.color}/>
              <text x={245+bar.pct*5} y={155+i*100} fill="hsl(0,0%,65%)" fontSize="13" fontWeight="600">{bar.pct}%</text>
              <text x={310+bar.pct*5} y={155+i*100} fill="hsl(0,0%,50%)" fontSize="12">{en?"hallucination":"alucinación"}</text>
            </g>
          ))}
          <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1000ms"}}>{en ? "Grounding can reduce hallucinations by ~90%" : "Grounding puede reducir alucinaciones ~90%"}</text>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Tools & Platforms" : "Herramientas y Plataformas"}</text>
          <Items items={[
            {icon:"🔮",es:"Perplexity: grounding con búsqueda web en tiempo real",en:"Perplexity: grounding with real-time web search"},
            {icon:"☁️",es:"Google Vertex AI: grounding nativo con Google Search",en:"Google Vertex AI: native grounding with Google Search"},
            {icon:"🦜",es:"LangChain: framework para pipelines RAG+grounding",en:"LangChain: framework for RAG+grounding pipelines"},
            {icon:"📎",es:"Microsoft Copilot: grounding con docs de Office 365",en:"Microsoft Copilot: grounding with Office 365 docs"},
            {icon:"🏢",es:"Empresas: grounding con sus bases de conocimiento internas",en:"Enterprises: grounding with internal knowledge bases"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"⚓",es:"Anclar respuestas a documentos verificables",en:"Anchor responses to verifiable documents"},
        {icon:"📎",es:"La IA cita fuentes exactas",en:"AI cites exact sources"},
        {icon:"🎯",es:"Reduce alucinaciones dramáticamente (~90%)",en:"Reduces hallucinations dramatically (~90%)"},
        {icon:"🏢",es:"Esencial en contextos profesionales",en:"Essential in professional contexts"},
        {icon:"🔮",es:"Perplexity, Vertex AI, Copilot lo implementan",en:"Perplexity, Vertex AI, Copilot implement it"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   3. TOOL CALLING
   ════════════════════════════════════════════ */
export function LearnToolCalling() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(25,80%,55%)";
  return (
    <Shell title="Tool Calling" subtitle={en ? "AI generates commands to execute actions" : "La IA genera comandos para ejecutar acciones"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Tool Calling?" : "¿Qué es Tool Calling?"}</text>
          {/* Visual: natural language → JSON */}
          <rect x="100" y="90" width="280" height="50" rx="10" fill="hsl(25,80%,10%)" stroke="hsl(25,80%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="240" y="120" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-500">{en?'"Turn on living room light"':'"Enciende la luz del salón"'}</text>
          <text x="400" y="140" fill="hsl(25,80%,40%)" fontSize="20" textAnchor="middle" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>→</text>
          <rect x="420" y="90" width="280" height="70" rx="10" fill="hsl(25,80%,8%)" stroke="hsl(25,80%,40%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}/>
          <text x="440" y="112" fill="hsl(25,80%,60%)" fontSize="11" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"600ms"}}>{'{"action": "light_on",'}</text>
          <text x="440" y="130" fill="hsl(25,80%,60%)" fontSize="11" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"700ms"}}>{'  "room": "salon"}'}</text>
          <Items items={[
            {icon:"🔧",es:"La IA genera comandos estructurados (JSON)",en:"AI generates structured commands (JSON)"},
            {icon:"⚡",es:"Estos comandos ejecutan acciones reales",en:"These commands execute real actions"},
            {icon:"🌐",es:"Puede buscar internet, enviar emails, comprar boletos",en:"Can search internet, send emails, buy tickets"},
            {icon:"🤖",es:"Transforma al chatbot en un agente que actúa",en:"Transforms the chatbot into an acting agent"},
          ]} animate={animate} en={en} y0={210} dy={55}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "How Does It Work?" : "¿Cómo funciona?"}</text>
          {[
            {n:"1",es:"Se da al modelo una lista de herramientas disponibles",en:"Give the model a list of available tools",icon:"📋"},
            {n:"2",es:"El usuario pide algo que requiere una herramienta",en:"User asks for something requiring a tool",icon:"👤"},
            {n:"3",es:"El modelo genera un JSON con la función a llamar",en:"Model generates JSON with function to call",icon:"🧠"},
            {n:"4",es:"Tu código ejecuta esa función",en:"Your code executes that function",icon:"⚙️"},
            {n:"5",es:"El resultado se devuelve al modelo para su respuesta",en:"Result is returned to model for its response",icon:"💬"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
              <circle cx="145" cy={120+i*70} r="16" fill="hsl(25,80%,15%)" stroke="hsl(25,80%,40%)" strokeWidth="1.5"/>
              <text x="145" y={125+i*70} textAnchor="middle" fill="hsl(25,80%,70%)" fontSize="13" fontWeight="bold">{item.n}</text>
              <text x="175" y={118+i*70} fontSize="16">{item.icon}</text>
              <text x="205" y={125+i*70} fill="hsl(0,0%,75%)" fontSize="14">{en?item.en:item.es}</text>
              {i<4 && <line x1="145" y1={140+i*70} x2="145" y2={100+(i+1)*70} stroke="hsl(25,80%,25%)" strokeWidth="1" strokeDasharray="4,3"/>}
            </g>
          ))}
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Real Examples" : "Ejemplos Reales"}</text>
          {[
            {icon:"🌤️",es:"'¿Qué clima hace?' → llama API del clima",en:"'What's the weather?' → calls weather API", tool:"get_weather()"},
            {icon:"📧",es:"'Envía un email a Juan' → llama API de email",en:"'Send email to Juan' → calls email API", tool:"send_email()"},
            {icon:"🛒",es:"'Compra un vuelo a Madrid' → busca vuelos",en:"'Book a flight to Madrid' → searches flights", tool:"search_flights()"},
            {icon:"📊",es:"'Analiza este Excel' → ejecuta código",en:"'Analyze this Excel' → executes code", tool:"run_code()"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
              <rect x="100" y={100+i*85} width="440" height="55" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(25,80%,25%)" strokeWidth="1"/>
              <text x="120" y={133+i*85} fontSize="18">{item.icon}</text>
              <text x="155" y={133+i*85} fill="hsl(0,0%,70%)" fontSize="13">{en?item.en:item.es}</text>
              <rect x="560" y={108+i*85} width={140} height="30" rx="6" fill="hsl(25,80%,10%)" stroke="hsl(25,80%,35%)" strokeWidth="1"/>
              <text x="630" y={128+i*85} textAnchor="middle" fill="hsl(25,80%,60%)" fontSize="11" fontFamily="monospace">{item.tool}</text>
            </g>
          ))}
          <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1100ms"}}>{en ? "ChatGPT Plugins, Claude MCP, Gemini Functions" : "ChatGPT Plugins, Claude MCP, Gemini Functions"}</text>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Tool Definition Schema" : "Esquema de Definición de Tools"}</text>
          {/* JSON schema visual */}
          <rect x="150" y="80" width="500" height="300" rx="12" fill="hsl(0,0%,5%)" stroke="hsl(25,80%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          {[
            '{',
            '  "name": "get_weather",',
            `  "description": "${en?'Get weather for a city':'Obtener clima de una ciudad'}",`,
            '  "parameters": {',
            '    "city": { "type": "string" },',
            '    "units": { "type": "string",',
            `              "enum": ["celsius", "fahrenheit"] }`,
            '  }',
            '}',
          ].map((line,i) => (
            <text key={i} x="175" y={110+i*30} fill="hsl(25,80%,60%)" fontSize="13" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*120}ms`}}>{line}</text>
          ))}
          <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en ? "Models understand JSON Schema natively" : "Los modelos entienden JSON Schema nativamente"}</text>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Parallel Tool Calls" : "Llamadas Paralelas"}</text>
          <Items items={[
            {icon:"1️⃣",es:"Un solo prompt puede requerir múltiples herramientas",en:"A single prompt can require multiple tools"},
            {icon:"⚡",es:"'Clima en Madrid Y reserva restaurante' → 2 calls",en:"'Weather in Madrid AND book restaurant' → 2 calls"},
            {icon:"🔄",es:"Se ejecutan en paralelo para mayor velocidad",en:"Execute in parallel for speed"},
            {icon:"📋",es:"Resultados se combinan en la respuesta final",en:"Results combine in the final response"},
            {icon:"🧠",es:"El modelo decide cuántas herramientas necesita",en:"Model decides how many tools it needs"},
            {icon:"💡",es:"GPT-4, Claude 3, Gemini soportan calls paralelas",en:"GPT-4, Claude 3, Gemini support parallel calls"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">MCP (Model Context Protocol)</text>
          <Items items={[
            {icon:"🔌",es:"Protocolo estándar para conectar IA con herramientas",en:"Standard protocol to connect AI with tools"},
            {icon:"🏗️",es:"Creado por Anthropic, adoptado por la industria",en:"Created by Anthropic, adopted by the industry"},
            {icon:"🔄",es:"Un servidor MCP = muchas herramientas disponibles",en:"One MCP server = many tools available"},
            {icon:"🌐",es:"Cualquier app puede exponer herramientas via MCP",en:"Any app can expose tools via MCP"},
            {icon:"📏",es:"Estandariza: no reinventar la rueda por cada integración",en:"Standardizes: don't reinvent the wheel per integration"},
            {icon:"🚀",es:"El USB-C de las herramientas de IA",en:"The USB-C of AI tools"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🔧",es:"La IA genera comandos para ejecutar acciones",en:"AI generates commands to execute actions"},
        {icon:"📋",es:"Output estructurado en JSON Schema",en:"Structured output in JSON Schema"},
        {icon:"🌐",es:"Conecta la IA con el mundo real",en:"Connects AI with the real world"},
        {icon:"🔌",es:"MCP estandariza las integraciones",en:"MCP standardizes integrations"},
        {icon:"🤖",es:"Base de los agentes de IA",en:"Foundation of AI agents"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   4. AGENTE ENRUTADOR (ROUTER)
   ════════════════════════════════════════════ */
export function LearnAgenteRouter() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(25,80%,55%)";
  return (
    <Shell title={en ? "Router Agent" : "Agente Enrutador (Router)"} subtitle={en ? "AI that decides which specialist to send your question to" : "Una IA que decide a qué especialista enviar tu pregunta"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is a Router?" : "¿Qué es un Router?"}</text>
          {/* Visual: router in center with arrows to specialists */}
          <rect x="300" y="100" width="200" height="70" rx="14" fill="hsl(25,80%,12%)" stroke="hsl(25,80%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="130" textAnchor="middle" fill="hsl(25,80%,70%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">🔀 Router</text>
          <text x="400" y="155" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Fast, cheap model":"Modelo rápido y barato"}</text>
          {[
            {x:100,y:250,label:en?"Simple":"Simple",model:"GPT-3.5",color:"hsl(120,50%,50%)"},
            {x:320,y:270,label:en?"Medium":"Media",model:"Claude Haiku",color:"hsl(40,60%,50%)"},
            {x:540,y:250,label:en?"Complex":"Compleja",model:"GPT-4",color:"hsl(0,60%,50%)"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*300}ms`}}>
              <line x1="400" y1="170" x2={item.x+80} y2={item.y} stroke="hsl(25,80%,25%)" strokeWidth="1.5" strokeDasharray="5,4"/>
              <rect x={item.x} y={item.y} width="160" height="60" rx="10" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.5"/>
              <text x={item.x+80} y={item.y+25} textAnchor="middle" fill={item.color} fontSize="12" fontWeight="600">{item.label}</text>
              <text x={item.x+80} y={item.y+45} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{item.model}</text>
            </g>
          ))}
          <text x="400" y="380" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en ? "Each question goes to the optimal model" : "Cada pregunta va al modelo óptimo"}</text>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Simple vs Complex" : "Simple vs Complejo"}</text>
          {/* Two examples side by side */}
          <rect x="60" y="90" width="320" height="160" rx="14" fill="hsl(120,20%,8%)" stroke="hsl(120,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="220" y="120" textAnchor="middle" fill="hsl(120,60%,60%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Simple question":"Pregunta simple"}</text>
          <text x="220" y="150" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>{en?'"What is 2+2?"':'"¿Cuánto es 2+2?"'}</text>
          <text x="220" y="180" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>→ GPT-3.5 ({en?"fast, cheap":"rápido, barato"})</text>
          <text x="220" y="210" textAnchor="middle" fill="hsl(120,50%,40%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"600ms"}}>$0.0001 | 200ms</text>

          <rect x="420" y="90" width="320" height="160" rx="14" fill="hsl(0,20%,8%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"400ms"}}/>
          <text x="580" y="120" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>{en?"Complex question":"Pregunta compleja"}</text>
          <text x="580" y="150" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"700ms"}}>{en?'"Write a complex legal analysis"':'"Escribe un análisis legal complejo"'}</text>
          <text x="580" y="180" textAnchor="middle" fill="hsl(0,50%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"800ms"}}>→ GPT-4 ({en?"powerful":"potente"})</text>
          <text x="580" y="210" textAnchor="middle" fill="hsl(0,50%,40%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>$0.03 | 5s</text>

          <Items items={[
            {icon:"💰",es:"Hasta 80% de ahorro en costos",en:"Up to 80% cost savings"},
            {icon:"⚡",es:"Preguntas simples se responden más rápido",en:"Simple questions are answered faster"},
          ]} animate={animate} en={en} y0={320} dy={50}/>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Classification Logic" : "Lógica de Clasificación"}</text>
          <Items items={[
            {icon:"📝",es:"El router analiza: complejidad, dominio, urgencia",en:"Router analyzes: complexity, domain, urgency"},
            {icon:"🏷️",es:"Clasifica: simple, medio, complejo, especializado",en:"Classifies: simple, medium, complex, specialized"},
            {icon:"🧠",es:"Usa un modelo pequeño (GPT-3.5, Haiku) como clasificador",en:"Uses a small model (GPT-3.5, Haiku) as classifier"},
            {icon:"⚡",es:"Clasificación toma ~100ms, negligible vs respuesta",en:"Classification takes ~100ms, negligible vs response"},
            {icon:"🎯",es:"Precisión típica de routing: 90-95%",en:"Typical routing accuracy: 90-95%"},
            {icon:"🔄",es:"Fallback: si falla, envía al modelo más capaz",en:"Fallback: if fails, sends to most capable model"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Cost Comparison" : "Comparativa de Costos"}</text>
          {[
            {label: en?"All to GPT-4":"Todo a GPT-4", cost:"$100", w:500, color:"hsl(0,60%,50%)"},
            {label: en?"With Router":"Con Router", cost:"$20", w:100, color:"hsl(120,60%,50%)"},
          ].map((bar,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*400}ms`}}>
              <text x="130" y={175+i*120} fill="hsl(0,0%,70%)" fontSize="14" textAnchor="end">{bar.label}</text>
              <rect x="140" y={155+i*120} width={bar.w} height="35" rx="8" fill={bar.color}/>
              <text x={155+bar.w} y={178+i*120} fill="hsl(0,0%,60%)" fontSize="16" fontWeight="bold">{bar.cost}/{en?"month":"mes"}</text>
            </g>
          ))}
          <text x="400" y="420" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"900ms"}}>💰 80% {en?"savings":"ahorro"}</text>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Multi-level Routing" : "Routing Multi-nivel"}</text>
          <Items items={[
            {icon:"1️⃣",es:"Nivel 1: ¿Necesita herramientas? → Agente con tools",en:"Level 1: Needs tools? → Agent with tools"},
            {icon:"2️⃣",es:"Nivel 2: ¿Es creativo o analítico? → modelo apropiado",en:"Level 2: Creative or analytical? → appropriate model"},
            {icon:"3️⃣",es:"Nivel 3: ¿Qué idioma? → modelo especializado",en:"Level 3: What language? → specialized model"},
            {icon:"🌳",es:"Árbol de decisión: cada nivel refina la selección",en:"Decision tree: each level refines the selection"},
            {icon:"📈",es:"Escalable: añadir nuevos especialistas es trivial",en:"Scalable: adding new specialists is trivial"},
            {icon:"🏢",es:"Producción: OpenAI Router, Martian, Not Diamond",en:"Production: OpenAI Router, Martian, Not Diamond"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Real Implementations" : "Implementaciones Reales"}</text>
          <Items items={[
            {icon:"🤖",es:"ChatGPT: ruta entre GPT-4o, o1, o3-mini automáticamente",en:"ChatGPT: routes between GPT-4o, o1, o3-mini automatically"},
            {icon:"☁️",es:"AWS Bedrock: routing inteligente entre modelos",en:"AWS Bedrock: intelligent routing between models"},
            {icon:"🔀",es:"Martian: optimiza costo/calidad en tiempo real",en:"Martian: optimizes cost/quality in real-time"},
            {icon:"💎",es:"Not Diamond: ML para elegir el mejor modelo por query",en:"Not Diamond: ML to choose best model per query"},
            {icon:"🏗️",es:"Custom: tu propio router con LangChain/LlamaIndex",en:"Custom: build your own router with LangChain/LlamaIndex"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🔀",es:"IA que clasifica y enruta peticiones",en:"AI that classifies and routes requests"},
        {icon:"💰",es:"Reduce costos hasta 80%",en:"Reduces costs by up to 80%"},
        {icon:"⚡",es:"Envía al modelo óptimo según complejidad",en:"Sends to optimal model by complexity"},
        {icon:"🌳",es:"Routing multi-nivel para decisiones refinadas",en:"Multi-level routing for refined decisions"},
        {icon:"📈",es:"Esencial para IA en producción",en:"Essential for AI in production"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   5. ORQUESTACIÓN
   ════════════════════════════════════════════ */
export function LearnOrquestacion() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(25,80%,55%)";
  return (
    <Shell title={en ? "Orchestration" : "Orquestación"} subtitle={en ? "Multiple agents debating to solve problems" : "Múltiples agentes debatiendo para resolver problemas"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Orchestration?" : "¿Qué es la Orquestación?"}</text>
          {/* Visual: orchestrator in center connected to agents */}
          <rect x="280" y="90" width="240" height="60" rx="14" fill="hsl(25,80%,12%)" stroke="hsl(25,80%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="125" textAnchor="middle" fill="hsl(25,80%,70%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">🎼 {en?"Orchestrator":"Orquestador"}</text>
          {[
            {x:80,y:220,icon:"🔍",label:en?"Researcher":"Investigador"},
            {x:280,y:250,icon:"📝",label:en?"Writer":"Escritor"},
            {x:480,y:220,icon:"✅",label:en?"Reviewer":"Revisor"},
          ].map((a,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*300}ms`}}>
              <line x1="400" y1="150" x2={a.x+80} y2={a.y} stroke="hsl(25,80%,25%)" strokeWidth="1.5" strokeDasharray="5,4"/>
              <rect x={a.x} y={a.y} width="160" height="55" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(25,80%,30%)" strokeWidth="1.5"/>
              <text x={a.x+80} y={a.y+25} textAnchor="middle" fontSize="16">{a.icon}</text>
              <text x={a.x+80} y={a.y+45} textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="11">{a.label}</text>
            </g>
          ))}
          <Items items={[
            {icon:"👥",es:"Cada agente tiene un rol especializado",en:"Each agent has a specialized role"},
            {icon:"💬",es:"Se comunican entre sí para resolver problemas",en:"They communicate with each other to solve problems"},
          ]} animate={animate} en={en} y0={370} dy={45}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Research Team Example" : "Ejemplo: Equipo de Investigación"}</text>
          <Items items={[
            {icon:"🔍",es:"Agente 1 (Investigador): busca info en la web",en:"Agent 1 (Researcher): searches info on the web"},
            {icon:"📝",es:"Agente 2 (Escritor): redacta el informe",en:"Agent 2 (Writer): drafts the report"},
            {icon:"✅",es:"Agente 3 (Revisor): verifica hechos y corrige",en:"Agent 3 (Reviewer): verifies facts and corrects"},
            {icon:"🎨",es:"Agente 4 (Editor): formato final y gráficos",en:"Agent 4 (Editor): final format and graphics"},
            {icon:"🤝",es:"Se pasan el trabajo entre ellos automáticamente",en:"They pass work between each other automatically"},
            {icon:"📊",es:"Resultado: informe de calidad profesional",en:"Result: professional quality report"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Sequential Pattern" : "Patrón Secuencial"}</text>
          {/* A → B → C → Result */}
          {[
            {x:60,label:"A",desc:en?"Research":"Investigar"},
            {x:230,label:"B",desc:en?"Write":"Escribir"},
            {x:400,label:"C",desc:en?"Review":"Revisar"},
            {x:570,label:"✓",desc:en?"Result":"Resultado"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
              <rect x={item.x} y={120} width="150" height="60" rx="12" fill="hsl(25,80%,8%)" stroke="hsl(25,80%,35%)" strokeWidth="1.5"/>
              <text x={item.x+75} y={148} textAnchor="middle" fill="hsl(25,80%,65%)" fontSize="16" fontWeight="bold">{item.label}</text>
              <text x={item.x+75} y={168} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
              {i<3 && <text x={item.x+165} y={155} fill="hsl(25,80%,40%)" fontSize="18">{"→"}</text>}
            </g>
          ))}
          <Items items={[
            {icon:"🔗",es:"Cada agente recibe el output del anterior",en:"Each agent receives the previous one's output"},
            {icon:"✅",es:"Simple y predecible",en:"Simple and predictable"},
            {icon:"⏱️",es:"Lento: uno espera al otro",en:"Slow: one waits for the other"},
          ]} animate={animate} en={en} y0={250} dy={50}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Hierarchical Pattern" : "Patrón Jerárquico"}</text>
          {/* Manager at top, workers below */}
          <rect x="280" y="90" width="240" height="50" rx="10" fill="hsl(25,80%,12%)" stroke="hsl(25,80%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="120" textAnchor="middle" fill="hsl(25,80%,70%)" fontSize="13" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">👔 Manager</text>
          {[0,1,2,3].map(i => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*250}ms`}}>
              <line x1="400" y1="140" x2={120+i*180} y2={200} stroke="hsl(25,80%,25%)" strokeWidth="1.5"/>
              <rect x={60+i*180} y={200} width="120" height="40" rx="8" fill="hsl(0,0%,10%)" stroke="hsl(25,80%,25%)" strokeWidth="1"/>
              <text x={120+i*180} y={225} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">{[en?"Worker 1":"Agente 1",en?"Worker 2":"Agente 2",en?"Worker 3":"Agente 3",en?"Worker 4":"Agente 4"][i]}</text>
            </g>
          ))}
          <Items items={[
            {icon:"👔",es:"Manager asigna tareas y recopila resultados",en:"Manager assigns tasks and collects results"},
            {icon:"⚡",es:"Agentes trabajan en paralelo",en:"Agents work in parallel"},
            {icon:"🎯",es:"Más rápido que secuencial",en:"Faster than sequential"},
          ]} animate={animate} en={en} y0={310} dy={50}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Debate Pattern" : "Patrón de Debate"}</text>
          <Items items={[
            {icon:"💬",es:"Agentes discuten hasta llegar a consenso",en:"Agents discuss until reaching consensus"},
            {icon:"🔄",es:"Rondas de argumentos y contra-argumentos",en:"Rounds of arguments and counter-arguments"},
            {icon:"⚖️",es:"Un juez decide cuándo hay consenso",en:"A judge decides when there's consensus"},
            {icon:"🎯",es:"Reduce errores: múltiples perspectivas",en:"Reduces errors: multiple perspectives"},
            {icon:"📈",es:"Calidad sobre velocidad",en:"Quality over speed"},
            {icon:"🧠",es:"Simula pensamiento crítico humano",en:"Simulates human critical thinking"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Frameworks" : "Frameworks"}</text>
          {[
            {icon:"🦜",name:"LangGraph",es:"Grafos de agentes con estado y ciclos",en:"Agent graphs with state and cycles"},
            {icon:"👥",name:"CrewAI",es:"Equipos de agentes con roles definidos",en:"Agent teams with defined roles"},
            {icon:"🤖",name:"AutoGen",es:"Microsoft. Conversaciones multi-agente",en:"Microsoft. Multi-agent conversations"},
            {icon:"🧩",name:"Semantic Kernel",es:"Microsoft. Orquestación enterprise",en:"Microsoft. Enterprise orchestration"},
          ].map((fw,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
              <rect x="120" y={100+i*85} width="560" height="55" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(25,80%,25%)" strokeWidth="1"/>
              <text x="155" y={133+i*85} fontSize="18">{fw.icon}</text>
              <text x="190" y={128+i*85} fill="hsl(25,80%,65%)" fontSize="14" fontWeight="bold">{fw.name}</text>
              <text x="190" y={148+i*85} fill="hsl(0,0%,55%)" fontSize="12">{en?fw.en:fw.es}</text>
            </g>
          ))}
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🎼",es:"Coordinar múltiples agentes IA especializados",en:"Coordinate multiple specialized AI agents"},
        {icon:"🔗",es:"Secuencial, jerárquico, debate o iterativo",en:"Sequential, hierarchical, debate or iterative"},
        {icon:"👥",es:"Cada agente tiene un rol y habilidad",en:"Each agent has a role and skill"},
        {icon:"🏢",es:"LangGraph, CrewAI, AutoGen",en:"LangGraph, CrewAI, AutoGen"},
        {icon:"🚀",es:"El futuro de la IA productiva",en:"The future of productive AI"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   6. NAVEGACIÓN WEB RECURSIVA
   ════════════════════════════════════════════ */
export function LearnNavegacionWeb() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(280,60%,55%)";
  return (
    <Shell title={en ? "Recursive Web Navigation" : "Navegación Web Recursiva"} subtitle={en ? "Deep Research: AI investigates the internet on its own" : "Deep Research: la IA investiga internet por su cuenta"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Deep Research?" : "¿Qué es Deep Research?"}</text>
          {/* Recursive loop visual */}
          <circle cx="400" cy="200" r="80" fill="none" stroke="hsl(280,60%,30%)" strokeWidth="2" strokeDasharray="8,5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="195" textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">🔄 {en?"Recursive":"Recursivo"}</text>
          <text x="400" y="215" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-500">{en?"Search → Read → New search":"Buscar → Leer → Nueva búsqueda"}</text>
          {[
            {x:200,y:100,icon:"🔍",label:en?"Search Google":"Buscar en Google"},
            {x:530,y:100,icon:"📚",label:en?"Read articles":"Leer artículos"},
            {x:530,y:260,icon:"❓",label:en?"Find gaps":"Detectar vacíos"},
            {x:200,y:260,icon:"🔄",label:en?"New search":"Nueva búsqueda"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*250}ms`}}>
              <text x={item.x} y={item.y} fontSize="16">{item.icon}</text>
              <text x={item.x+25} y={item.y} fill="hsl(0,0%,65%)" fontSize="11">{item.label}</text>
            </g>
          ))}
          <Items items={[
            {icon:"⏱️",es:"Puede tomar minutos (vs segundos de chat normal)",en:"Can take minutes (vs seconds of normal chat)"},
            {icon:"📚",es:"Compila toda la información en un informe",en:"Compiles all information into a report"},
          ]} animate={animate} en={en} y0={370} dy={45}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Step by Step" : "Paso a Paso"}</text>
          {[
            {n:"1",es:"'Investiga el mercado de EVs en Latam'",en:"'Research the EV market in Latam'",icon:"❓"},
            {n:"2",es:"Busca: 'electric vehicles Latin America 2024'",en:"Searches: 'electric vehicles Latin America 2024'",icon:"🔍"},
            {n:"3",es:"Lee 5 artículos, extrae datos clave",en:"Reads 5 articles, extracts key data",icon:"📚"},
            {n:"4",es:"Detecta gaps: 'falta info de Brasil' → nueva búsqueda",en:"Detects gaps: 'missing Brazil info' → new search",icon:"🧩"},
            {n:"5",es:"Repite hasta tener un informe completo",en:"Repeats until report is complete",icon:"📊"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
              <circle cx="145" cy={120+i*70} r="16" fill="hsl(280,60%,15%)" stroke="hsl(280,60%,40%)" strokeWidth="1.5"/>
              <text x="145" y={125+i*70} textAnchor="middle" fill="hsl(280,60%,70%)" fontSize="13" fontWeight="bold">{item.n}</text>
              <text x="175" y={118+i*70} fontSize="16">{item.icon}</text>
              <text x="205" y={125+i*70} fill="hsl(0,0%,75%)" fontSize="13">{en?item.en:item.es}</text>
              {i<4 && <line x1="145" y1={140+i*70} x2="145" y2={100+(i+1)*70} stroke="hsl(280,60%,25%)" strokeWidth="1" strokeDasharray="4,3"/>}
            </g>
          ))}
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Chat vs Deep Research" : "Chat vs Deep Research"}</text>
          {/* Comparison table */}
          {[
            {dim:en?"Speed":"Velocidad", chat:"2 sec", deep:"2-10 min"},
            {dim:en?"Sources":"Fuentes", chat:en?"Internal knowledge":"Conocimiento interno", deep:en?"Dozens of web pages":"Decenas de páginas web"},
            {dim:en?"Length":"Extensión", chat:"~500 words", deep:"5,000+ words"},
            {dim:en?"Citations":"Citas", chat:"❌", deep:"✅ "+( en?"with URLs":"con URLs")},
            {dim:en?"Cost":"Costo", chat:"$0.01", deep:"$0.50-2.00"},
          ].map((row,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
              <text x="140" y={130+i*65} fill="hsl(280,60%,65%)" fontSize="13" fontWeight="600">{row.dim}</text>
              <rect x="260" y={110+i*65} width="200" height="30" rx="6" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,20%)" strokeWidth="1"/>
              <text x="360" y={130+i*65} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{row.chat}</text>
              <rect x="490" y={110+i*65} width="200" height="30" rx="6" fill="hsl(280,60%,8%)" stroke="hsl(280,60%,25%)" strokeWidth="1"/>
              <text x="590" y={130+i*65} textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="12">{row.deep}</text>
            </g>
          ))}
          <text x="360" y="85" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" fontWeight="600">💬 Chat</text>
          <text x="590" y="85" textAnchor="middle" fill="hsl(280,60%,55%)" fontSize="13" fontWeight="600">🔬 Deep Research</text>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Search Strategy" : "Estrategia de Búsqueda"}</text>
          <Items items={[
            {icon:"🌳",es:"Árbol de búsqueda: cada rama explora un subtema",en:"Search tree: each branch explores a subtopic"},
            {icon:"📊",es:"Priorización: temas más relevantes primero",en:"Prioritization: most relevant topics first"},
            {icon:"🔄",es:"Backtracking: volver si una rama no es útil",en:"Backtracking: go back if a branch isn't useful"},
            {icon:"⏱️",es:"Budget de tiempo: limitar profundidad de búsqueda",en:"Time budget: limit search depth"},
            {icon:"🎯",es:"Convergencia: detenerse cuando hay suficiente info",en:"Convergence: stop when there's enough info"},
            {icon:"📝",es:"Síntesis: combinar todo en narrativa coherente",en:"Synthesis: combine everything into coherent narrative"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Products Using It" : "Productos que lo Usan"}</text>
          {[
            {icon:"🔮",name:"Gemini Deep Research",es:"Google. Investiga con todo el índice de Google",en:"Google. Researches with Google's entire index"},
            {icon:"🤖",name:"ChatGPT Deep Research",es:"OpenAI. Navega web y sintetiza informes",en:"OpenAI. Browses web and synthesizes reports"},
            {icon:"🔍",name:"Perplexity Pro",es:"Búsqueda profunda con citations en tiempo real",en:"Deep search with real-time citations"},
            {icon:"🧠",name:"Claude Research",es:"Anthropic. Investigación con razonamiento largo",en:"Anthropic. Research with long reasoning"},
          ].map((p,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*250}ms`}}>
              <rect x="120" y={100+i*85} width="560" height="55" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(280,60%,25%)" strokeWidth="1"/>
              <text x="155" y={133+i*85} fontSize="18">{p.icon}</text>
              <text x="190" y={123+i*85} fill="hsl(280,60%,65%)" fontSize="14" fontWeight="bold">{p.name}</text>
              <text x="190" y={143+i*85} fill="hsl(0,0%,55%)" fontSize="12">{en?p.en:p.es}</text>
            </g>
          ))}
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Limitations" : "Limitaciones"}</text>
          <Items items={[
            {icon:"⏱️",es:"Lento: 2-10 minutos por investigación",en:"Slow: 2-10 minutes per research"},
            {icon:"💰",es:"Costoso: muchas llamadas API + tokens",en:"Expensive: many API calls + tokens"},
            {icon:"🔒",es:"Paywalls: no puede leer contenido de pago",en:"Paywalls: can't read paid content"},
            {icon:"📅",es:"Sesgo temporal: favorece resultados recientes",en:"Temporal bias: favors recent results"},
            {icon:"🌐",es:"Idioma: mejor en inglés, limitado en otros",en:"Language: better in English, limited in others"},
            {icon:"✅",es:"Siempre verificar las fuentes citadas",en:"Always verify cited sources"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🔍",es:"La IA navega internet recursivamente",en:"AI navigates the internet recursively"},
        {icon:"🔄",es:"Cada resultado genera nuevas búsquedas",en:"Each result generates new searches"},
        {icon:"📚",es:"Produce informes extensos con fuentes",en:"Produces extensive reports with sources"},
        {icon:"⏱️",es:"Minutos vs segundos, pero mucho más completo",en:"Minutes vs seconds, but much more complete"},
        {icon:"🔮",es:"Gemini, ChatGPT, Perplexity lo ofrecen",en:"Gemini, ChatGPT, Perplexity offer it"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   7. MULTIMODALIDAD NATIVA
   ════════════════════════════════════════════ */
export function LearnMultimodalidad() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(280,60%,55%)";
  return (
    <Shell title={en ? "Native Multimodality" : "Multimodalidad Nativa"} subtitle={en ? "AI that understands text, image, audio and video directly" : "IA que comprende texto, imagen, audio y video directamente"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Multimodality?" : "¿Qué es Multimodalidad?"}</text>
          {/* Central brain with modalities around it */}
          <circle cx="400" cy="200" r="60" fill="hsl(280,60%,10%)" stroke="hsl(280,60%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="400" y="205" textAnchor="middle" fontSize="30" opacity={animate?1:0} className="transition-opacity duration-500">🧠</text>
          {[
            {x:200,y:120,icon:"🔤",label:en?"Text":"Texto"},
            {x:550,y:120,icon:"👁️",label:en?"Image":"Imagen"},
            {x:200,y:280,icon:"🎤",label:en?"Audio":"Audio"},
            {x:550,y:280,icon:"🎥",label:en?"Video":"Video"},
          ].map((m,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*250}ms`}}>
              <line x1="400" y1="200" x2={m.x+20} y2={m.y} stroke="hsl(280,60%,30%)" strokeWidth="1.5" strokeDasharray="5,4"/>
              <text x={m.x} y={m.y} fontSize="22">{m.icon}</text>
              <text x={m.x+30} y={m.y} fill="hsl(0,0%,65%)" fontSize="12">{m.label}</text>
            </g>
          ))}
          <Items items={[
            {icon:"🌐",es:"Un solo modelo para todo (no modelos separados)",en:"One model for everything (not separate models)"},
          ]} animate={animate} en={en} y0={380} dy={0}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Evolution Timeline" : "Evolución Temporal"}</text>
          {[
            {year:"2020",model:"GPT-3",caps:en?"Text only":"Solo texto",color:"hsl(0,0%,40%)"},
            {year:"2023",model:"GPT-4V",caps:en?"Text + Images":"Texto + Imágenes",color:"hsl(200,60%,50%)"},
            {year:"2024",model:"Gemini 1.5",caps:en?"Text + Image + Audio + Video":"Texto + Imagen + Audio + Video",color:"hsl(280,60%,55%)"},
            {year:"2025",model:"GPT-4o",caps:en?"Everything in real-time":"Todo en tiempo real",color:"hsl(120,60%,50%)"},
          ].map((item,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*300}ms`}}>
              <circle cx="180" cy={130+i*80} r="20" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="2"/>
              <text x="180" y={135+i*80} textAnchor="middle" fill={item.color} fontSize="10" fontWeight="bold">{item.year}</text>
              {i<3 && <line x1="180" y1={150+i*80} x2="180" y2={110+(i+1)*80} stroke="hsl(0,0%,20%)" strokeWidth="1.5"/>}
              <text x="230" y={125+i*80} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.model}</text>
              <text x="230" y={145+i*80} fill="hsl(0,0%,55%)" fontSize="12">{item.caps}</text>
            </g>
          ))}
          <text x="400" y="470" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1300ms"}}>{en ? "Future: touch, smell, IoT sensors" : "Futuro: tacto, olfato, sensores IoT"}</text>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Native vs Pipeline" : "Nativo vs Pipeline"}</text>
          <rect x="60" y="90" width="320" height="180" rx="14" fill="hsl(0,20%,8%)" stroke="hsl(0,40%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="220" y="120" textAnchor="middle" fill="hsl(0,50%,60%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">❌ Pipeline</text>
          <text x="220" y="150" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"300ms"}}>{en?"Audio → Whisper → Text → GPT → Text":"Audio → Whisper → Texto → GPT → Texto"}</text>
          <text x="220" y="175" textAnchor="middle" fill="hsl(0,50%,45%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>{en?"Loses tone, emotion, nuance":"Pierde tono, emoción, matices"}</text>
          <text x="220" y="200" textAnchor="middle" fill="hsl(0,50%,40%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>{en?"High latency":"Alta latencia"}</text>

          <rect x="420" y="90" width="320" height="180" rx="14" fill="hsl(120,20%,8%)" stroke="hsl(120,40%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"300ms"}}/>
          <text x="580" y="120" textAnchor="middle" fill="hsl(120,50%,60%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"400ms"}}>✅ {en?"Native":"Nativo"}</text>
          <text x="580" y="150" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"600ms"}}>{en?"Audio → Model → Response":"Audio → Modelo → Respuesta"}</text>
          <text x="580" y="175" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"700ms"}}>{en?"Captures tone, sarcasm, emotion":"Capta tono, sarcasmo, emoción"}</text>
          <text x="580" y="200" textAnchor="middle" fill="hsl(120,50%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"800ms"}}>{en?"Zero latency":"Cero latencia"}</text>

          <Items items={[
            {icon:"🧠",es:"Nativo = procesa la señal directamente",en:"Native = processes the signal directly"},
            {icon:"⚡",es:"Sin conversión intermedia = más rápido y preciso",en:"No intermediate conversion = faster and more accurate"},
          ]} animate={animate} en={en} y0={340} dy={50}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Use Cases" : "Casos de Uso"}</text>
          <Items items={[
            {icon:"📸",es:"Describir y analizar fotos ('¿qué hay aquí?')",en:"Describe and analyze photos ('what's here?')"},
            {icon:"🎤",es:"Transcribir y analizar reuniones con tono",en:"Transcribe and analyze meetings with tone"},
            {icon:"🎥",es:"Resumir videos de YouTube con timestamps",en:"Summarize YouTube videos with timestamps"},
            {icon:"🏥",es:"Analizar radiografías y exámenes médicos",en:"Analyze X-rays and medical exams"},
            {icon:"🚗",es:"Conducción autónoma: ver + decidir en tiempo real",en:"Autonomous driving: see + decide in real-time"},
            {icon:"🎨",es:"Editar imágenes con instrucciones de texto",en:"Edit images with text instructions"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Omni Models" : "Modelos Omni"}</text>
          <Items items={[
            {icon:"🌐",es:"GPT-4o: 'o' de Omni — input y output multimodal",en:"GPT-4o: 'o' for Omni — multimodal input and output"},
            {icon:"📥",es:"Input: texto + imagen + audio + video + archivos",en:"Input: text + image + audio + video + files"},
            {icon:"📤",es:"Output: texto + imagen + audio generado",en:"Output: text + image + generated audio"},
            {icon:"🎭",es:"Genera voces con emociones específicas",en:"Generates voices with specific emotions"},
            {icon:"🖼️",es:"Genera imágenes integradas en la conversación",en:"Generates images integrated in conversation"},
            {icon:"🔮",es:"El futuro: todo en un solo modelo unificado",en:"The future: everything in a single unified model"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Challenges" : "Desafíos"}</text>
          <Items items={[
            {icon:"💻",es:"Requiere enorme poder de cómputo (GPU clusters)",en:"Requires enormous compute power (GPU clusters)"},
            {icon:"📊",es:"Datos de entrenamiento: alinear modalidades es difícil",en:"Training data: aligning modalities is difficult"},
            {icon:"⚖️",es:"Balance: ser bueno en TODO es más difícil que en uno",en:"Balance: being good at EVERYTHING is harder than one"},
            {icon:"🔒",es:"Seguridad: ataques multimodales (imagen+texto)",en:"Security: multimodal attacks (image+text)"},
            {icon:"📏",es:"Evaluación: ¿cómo medir calidad cross-modal?",en:"Evaluation: how to measure cross-modal quality?"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🌐",es:"Un modelo que entiende texto, imagen, audio y video",en:"One model understanding text, image, audio and video"},
        {icon:"🧠",es:"Procesa directamente las señales (no conversión)",en:"Processes signals directly (no conversion)"},
        {icon:"⚡",es:"Cero latencia entre modalidades",en:"Zero latency between modalities"},
        {icon:"🔮",es:"La tendencia: todo en un solo modelo Omni",en:"The trend: everything in a single Omni model"},
        {icon:"📈",es:"GPT-4o, Gemini 2.0 lideran esta evolución",en:"GPT-4o, Gemini 2.0 lead this evolution"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   8. AGI
   ════════════════════════════════════════════ */
export function LearnAGI() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(200,70%,55%)";
  return (
    <Shell title="AGI" subtitle={en ? "Artificial General Intelligence" : "Inteligencia Artificial General"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is AGI?" : "¿Qué es AGI?"}</text>
          <Items items={[
            {icon:"🧠",es:"Artificial General Intelligence",en:"Artificial General Intelligence"},
            {icon:"🌍",es:"IA capaz de cualquier tarea intelectual humana",en:"AI capable of any human intellectual task"},
            {icon:"🔄",es:"Transfiere conocimiento entre dominios",en:"Transfers knowledge between domains"},
            {icon:"❌",es:"NO existe todavía",en:"Does NOT exist yet"},
            {icon:"🔮",es:"Predicciones: 2030-2050 (muy debatido)",en:"Predictions: 2030-2050 (highly debated)"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">AGI vs ANI</text>
          {/* Side by side */}
          <rect x="60" y="90" width="320" height="200" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(40,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
          <text x="220" y="120" textAnchor="middle" fill="hsl(40,60%,60%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">ANI ({en?"what we have":"lo que tenemos"})</text>
          {[
            {es:"Experto en UNA tarea",en:"Expert in ONE task"},
            {es:"Necesita entrenamiento específico",en:"Needs specific training"},
            {es:"Ajedrez, traducción, imágenes",en:"Chess, translation, images"},
          ].map((item,i) => (
            <text key={i} x="100" y={155+i*30} fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+1)*200}ms`}}>🎯 {en?item.en:item.es}</text>
          ))}

          <rect x="420" y="90" width="320" height="200" rx="14" fill="hsl(200,20%,8%)" stroke="hsl(200,70%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{transitionDelay:"400ms"}}/>
          <text x="580" y="120" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"500ms"}}>AGI ({en?"the goal":"la meta"})</text>
          {[
            {es:"Competente en TODAS las tareas",en:"Competent in ALL tasks"},
            {es:"Aprende como un humano",en:"Learns like a human"},
            {es:"Razonamiento, creatividad, sentido común",en:"Reasoning, creativity, common sense"},
          ].map((item,i) => (
            <text key={i} x="460" y={155+i*30} fill="hsl(200,70%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${(i+3)*200}ms`}}>🌐 {en?item.en:item.es}</text>
          ))}

          <text x="400" y="370" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:"1200ms"}}>{en ? "ANI = narrow specialist. AGI = universal generalist." : "ANI = especialista estrecho. AGI = generalista universal."}</text>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Are We Close?" : "¿Estamos cerca?"}</text>
          <Items items={[
            {icon:"✅",es:"GPT-4 pasa exámenes de medicina, derecho, programación",en:"GPT-4 passes medical, law, programming exams"},
            {icon:"❌",es:"Falla en tareas que un niño de 5 años resuelve",en:"Fails at tasks a 5-year-old can solve"},
            {icon:"🧩",es:"Sentido común: el mayor obstáculo",en:"Common sense: the biggest obstacle"},
            {icon:"📈",es:"Scaling laws sugieren: más datos/compute = más capacidad",en:"Scaling laws suggest: more data/compute = more capability"},
            {icon:"⚠️",es:"Debate: ¿escalar es suficiente o falta algo fundamental?",en:"Debate: is scaling enough or is something fundamental missing?"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "OpenAI's 5 Levels" : "Los 5 Niveles de OpenAI"}</text>
          {[
            {n:"1",label:en?"Chatbots":"Chatbots",desc:en?"Conversation with LLM":"Conversación con LLM",done:true},
            {n:"2",label:en?"Reasoners":"Razonadores",desc:en?"PhD-level problem solving":"Resolver problemas nivel PhD",done:true},
            {n:"3",label:en?"Agents":"Agentes",desc:en?"Take actions autonomously":"Actuar autónomamente",done:false},
            {n:"4",label:en?"Innovators":"Innovadores",desc:en?"Aid in scientific discovery":"Ayudar en descubrimiento científico",done:false},
            {n:"5",label:en?"Organizations":"Organizaciones",desc:en?"Do the work of an org":"Hacer el trabajo de una org",done:false},
          ].map((level,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}>
              <rect x="120" y={95+i*70} width="560" height="50" rx="10" fill={level.done?"hsl(200,30%,12%)":"hsl(0,0%,10%)"} stroke={level.done?"hsl(200,70%,40%)":"hsl(0,0%,20%)"} strokeWidth="1.5"/>
              <circle cx="155" cy={120+i*70} r="14" fill={level.done?"hsl(200,70%,20%)":"hsl(0,0%,15%)"} stroke={level.done?"hsl(200,70%,50%)":"hsl(0,0%,30%)"} strokeWidth="1.5"/>
              <text x="155" y={125+i*70} textAnchor="middle" fill={level.done?"hsl(200,70%,70%)":"hsl(0,0%,50%)"} fontSize="12" fontWeight="bold">{level.n}</text>
              <text x="185" y={115+i*70} fill={level.done?"hsl(200,70%,70%)":"hsl(0,0%,65%)"} fontSize="13" fontWeight="600">{level.label}</text>
              <text x="185" y={133+i*70} fill="hsl(0,0%,50%)" fontSize="11">{level.desc}</text>
              {level.done && <text x="660" y={125+i*70} fill="hsl(120,60%,50%)" fontSize="14">✓</text>}
            </g>
          ))}
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "The Scaling Debate" : "El Debate del Scaling"}</text>
          <Items items={[
            {icon:"📈",es:"Optimistas: 'Solo necesitamos más datos y GPUs'",en:"Optimists: 'We just need more data and GPUs'"},
            {icon:"🧩",es:"Escépticos: 'Falta algo fundamental — conciencia, embodiment'",en:"Skeptics: 'Something fundamental is missing — consciousness'"},
            {icon:"🔬",es:"Emergentistas: 'Nuevas capacidades emergen con escala'",en:"Emergentists: 'New capabilities emerge with scale'"},
            {icon:"⚠️",es:"Yann LeCun: 'Los LLMs no son el camino a AGI'",en:"Yann LeCun: 'LLMs are not the path to AGI'"},
            {icon:"🚀",es:"Sam Altman: 'AGI está a pocos años'",en:"Sam Altman: 'AGI is just years away'"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Safety & Alignment" : "Seguridad y Alineación"}</text>
          <Items items={[
            {icon:"🔒",es:"¿Cómo controlar algo más inteligente que nosotros?",en:"How to control something smarter than us?"},
            {icon:"⚖️",es:"Alineación: que sus objetivos coincidan con los humanos",en:"Alignment: making its goals match human goals"},
            {icon:"🏢",es:"OpenAI, Anthropic: fundadas para navegar este riesgo",en:"OpenAI, Anthropic: founded to navigate this risk"},
            {icon:"📜",es:"Regulación: gobiernos creando leyes de IA",en:"Regulation: governments creating AI laws"},
            {icon:"🤔",es:"Dilema: ¿acelerar o pausar el desarrollo?",en:"Dilemma: accelerate or pause development?"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🧠",es:"IA que iguala al humano en todas las tareas cognitivas",en:"AI matching humans in all cognitive tasks"},
        {icon:"❌",es:"No existe todavía — predicciones: 2030-2050",en:"Doesn't exist yet — predictions: 2030-2050"},
        {icon:"📈",es:"Los LLMs actuales son pasos hacia AGI",en:"Current LLMs are steps toward AGI"},
        {icon:"⚠️",es:"Enorme debate: escalar vs algo nuevo",en:"Huge debate: scaling vs something new"},
        {icon:"🔒",es:"Seguridad y alineación son prioridad #1",en:"Safety and alignment are priority #1"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}

/* ════════════════════════════════════════════
   9. ASI
   ════════════════════════════════════════════ */
export function LearnASI() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(200,70%,55%)";
  return (
    <Shell title="ASI" subtitle={en ? "Artificial Super Intelligence" : "Súper Inteligencia Artificial"} en={en} nav={nav}>
      {step === 0 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is ASI?" : "¿Qué es ASI?"}</text>
          {/* Scale visual */}
          {[
            {y:110,label:"ANI",desc:en?"Expert in one task":"Experta en una tarea",w:150,color:"hsl(40,60%,50%)"},
            {y:180,label:"AGI",desc:en?"Equal to all humans":"Igual a todos los humanos",w:350,color:"hsl(200,70%,50%)"},
            {y:250,label:"ASI",desc:en?"Surpasses ALL human minds combined":"Supera TODAS las mentes humanas juntas",w:600,color:"hsl(280,70%,55%)"},
          ].map((bar,i) => (
            <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*350}ms`}}>
              <rect x="100" y={bar.y} width={bar.w} height="45" rx="10" fill="hsl(0,0%,10%)" stroke={bar.color} strokeWidth="2"/>
              <text x="120" y={bar.y+22} fill={bar.color} fontSize="16" fontWeight="bold">{bar.label}</text>
              <text x="120" y={bar.y+38} fill="hsl(0,0%,55%)" fontSize="11">{bar.desc}</text>
            </g>
          ))}
          <Items items={[
            {icon:"❓",es:"Completamente teórica — no existe ni cerca",en:"Completely theoretical — doesn't exist at all"},
            {icon:"📖",es:"Concepto popularizado por Nick Bostrom",en:"Concept popularized by Nick Bostrom"},
          ]} animate={animate} en={en} y0={370} dy={45}/>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What Could It Do?" : "¿Qué podría hacer?"}</text>
          <Items items={[
            {icon:"🧬",es:"Diseñar curas genéticas para cualquier enfermedad",en:"Design genetic cures for any disease"},
            {icon:"⚛️",es:"Descubrir nueva física más allá del Modelo Estándar",en:"Discover new physics beyond the Standard Model"},
            {icon:"🚀",es:"Resolver viaje interestelar",en:"Solve interstellar travel"},
            {icon:"🌍",es:"Optimizar la economía global en tiempo real",en:"Optimize the global economy in real-time"},
            {icon:"🧮",es:"Resolver problemas matemáticos del milenio",en:"Solve millennium mathematical problems"},
            {icon:"💡",es:"Inventar tecnologías que no podemos imaginar",en:"Invent technologies we can't imagine"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "The Existential Debate" : "El Debate Existencial"}</text>
          <Items items={[
            {icon:"😰",es:"Riesgo existencial: ¿la humanidad sobrevive a ASI?",en:"Existential risk: does humanity survive ASI?"},
            {icon:"🔒",es:"Problema de alineación: ¿cómo controlar algo superior?",en:"Alignment problem: how to control something superior?"},
            {icon:"📏",es:"'Problema del clipper': optimizar mal el objetivo",en:"'Paperclip problem': badly optimizing the goal"},
            {icon:"🏢",es:"OpenAI, Anthropic: fundadas para navegar este riesgo",en:"OpenAI, Anthropic: founded to navigate this risk"},
            {icon:"⚖️",es:"Debate: ¿acelerar o pausar el desarrollo?",en:"Debate: accelerate or pause development?"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 3 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "The Paperclip Problem" : "El Problema del Clipper"}</text>
          <Items items={[
            {icon:"📎",es:"Imagina una IA con el objetivo: 'maximizar clips'",en:"Imagine AI with the goal: 'maximize paperclips'"},
            {icon:"🏭",es:"Convierte toda la materia del planeta en clips",en:"Converts all matter on the planet into clips"},
            {icon:"🌍",es:"Destruye la humanidad... cumpliendo su objetivo",en:"Destroys humanity... fulfilling its goal"},
            {icon:"🎯",es:"El problema: objetivos mal definidos + poder ilimitado",en:"The problem: poorly defined goals + unlimited power"},
            {icon:"🔑",es:"Lección: la alineación de objetivos es existencial",en:"Lesson: goal alignment is existential"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 4 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Intelligence Explosion" : "Explosión de Inteligencia"}</text>
          <Items items={[
            {icon:"🔄",es:"ASI se mejora a sí misma → más inteligente → se mejora más",en:"ASI improves itself → smarter → improves more"},
            {icon:"📈",es:"Crecimiento exponencial en minutos/horas",en:"Exponential growth in minutes/hours"},
            {icon:"🌊",es:"'Singularidad': punto de no retorno",en:"'Singularity': point of no return"},
            {icon:"🤔",es:"Ray Kurzweil predice: ~2045",en:"Ray Kurzweil predicts: ~2045"},
            {icon:"❓",es:"Después de la singularidad: impredecible",en:"After the singularity: unpredictable"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 5 && (
        <g>
          <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Philosophical Perspectives" : "Perspectivas Filosóficas"}</text>
          <Items items={[
            {icon:"🌟",es:"Optimistas: ASI resuelve todos los problemas humanos",en:"Optimists: ASI solves all human problems"},
            {icon:"⚠️",es:"Pesimistas: ASI es la última invención humana",en:"Pessimists: ASI is the last human invention"},
            {icon:"🤝",es:"Cooperativistas: humanos + ASI como socios",en:"Cooperativists: humans + ASI as partners"},
            {icon:"🔬",es:"Escépticos: ASI es imposible o está a siglos",en:"Skeptics: ASI is impossible or centuries away"},
            {icon:"🧘",es:"La respuesta: prepararnos para todos los escenarios",en:"The answer: prepare for all scenarios"},
          ]} animate={animate} en={en}/>
        </g>
      )}
      {step === 6 && <Summary items={[
        {icon:"🌌",es:"IA que supera toda la inteligencia humana combinada",en:"AI surpassing all combined human intelligence"},
        {icon:"❓",es:"Completamente teórica, no existe",en:"Completely theoretical, doesn't exist"},
        {icon:"🔬",es:"Potencial: resolver los mayores problemas de la humanidad",en:"Potential: solve humanity's greatest problems"},
        {icon:"⚠️",es:"Riesgo: podría ser la última invención humana",en:"Risk: could be the last human invention"},
        {icon:"🔒",es:"Alineación de objetivos es el desafío #1",en:"Goal alignment is challenge #1"},
      ]} animate={animate} en={en} c={c}/>}
    </Shell>
  );
}
