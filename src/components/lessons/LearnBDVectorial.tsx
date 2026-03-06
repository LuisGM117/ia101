import { useState, useEffect } from "react";

export function LearnBDVectorial() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Base de Datos Vectorial</h2>
        <p className="text-muted-foreground text-lg">Almacenar y buscar coordenadas de significado</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="22" fontWeight="bold">BD Tradicional vs BD Vectorial</text>
              <rect x="50" y="100" width="320" height="250" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="16" fontWeight="bold">BD Tradicional (SQL)</text>
              <text x="210" y="170" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">Busca por coincidencia exacta</text>
              <text x="210" y="210" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13" fontFamily="monospace">WHERE nombre = "gato"</text>
              <text x="210" y="260" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="12">❌ No encuentra "felino" ni "gatito"</text>

              <rect x="430" y="100" width="320" height="250" rx="16" fill="hsl(170,70%,5%)" stroke="hsl(170,70%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(170,70%,60%)" fontSize="16" fontWeight="bold">BD Vectorial</text>
              <text x="590" y="170" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">Busca por significado similar</text>
              <text x="590" y="210" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13" fontFamily="monospace">similar_to("gato")</text>
              <text x="590" y="260" textAnchor="middle" fill="hsl(120,50%,55%)" fontSize="12">✅ Encuentra "felino", "gatito", "minino"</text>

              <text x="400" y="420" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">Busca por cercanía en el espacio, no por texto exacto</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="22" fontWeight="bold">¿Cómo funciona?</text>
              {[
                { y: 120, step: "1", text: "Tu texto se convierte en un vector (lista de números)" },
                { y: 180, step: "2", text: "El vector se almacena en la base de datos" },
                { y: 240, step: "3", text: "Al buscar, tu pregunta también se vuelve vector" },
                { y: 300, step: "4", text: "Se buscan los vectores más cercanos al tuyo" },
                { y: 360, step: "5", text: "Se devuelven los resultados más similares" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <circle cx="140" cy={item.y-4} r="14" fill="hsl(170,70%,15%)" stroke="hsl(170,70%,40%)" strokeWidth="1.5" />
                  <text x="140" y={item.y} textAnchor="middle" fill="hsl(170,70%,65%)" fontSize="12" fontWeight="bold">{item.step}</text>
                  <text x="175" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Es como un GPS de conceptos</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="22" fontWeight="bold">Ejemplos Reales</text>
              {[
                { y: 130, icon: "🔍", name: "Pinecone", use: "Búsqueda semántica en documentos" },
                { y: 200, icon: "🧠", name: "Weaviate", use: "RAG para chatbots con IA" },
                { y: 270, icon: "💾", name: "ChromaDB", use: "Base vectorial open source popular" },
                { y: 340, icon: "🚀", name: "pgvector", use: "Extensión de PostgreSQL para vectores" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="130" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="175" y={item.y-5} fill="hsl(170,70%,65%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="175" y={item.y+18} fill="hsl(0,0%,60%)" fontSize="13">{item.use}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Esenciales para RAG y búsqueda con IA</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(170,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "📊", text: "Almacenan datos como coordenadas numéricas" },
                { y: 200, icon: "🔍", text: "Buscan por significado, no por texto exacto" },
                { y: 250, icon: "⚡", text: "Optimizadas para búsqueda rápida de similitud" },
                { y: 300, icon: "🤖", text: "Esenciales para RAG, chatbots y búsqueda IA" },
                { y: 350, icon: "💡", text: "Pinecone, Weaviate, ChromaDB, pgvector" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(170,70%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">← Anterior</button>
        <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">Siguiente →</button>
      </div>
    </div>
  );
}
