import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnNLP() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Natural Language Processing (NLP)" : "Procesamiento de Lenguaje Natural (NLP)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Teaching machines to read and understand human text" : "Enseñar a las máquinas a leer y comprender texto humano"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr5" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "What Is NLP?" : "¿Qué es NLP?"}</text>
              <text x="400" y="140" textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="18" opacity={animate ? 1 : 0} className="transition-opacity duration-500">{en ? '"The restaurant was amazing"' : '"El restaurante estaba increíble"'}</text>
              <line x1="400" y1="160" x2="400" y2="200" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr5)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <rect x="250" y="210" width="300" height="70" rx="14" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="400" y="240" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{en ? "🧠 NLP Model" : "🧠 Modelo NLP"}</text>
              <text x="400" y="265" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? "Analyzes grammar and meaning" : "Analiza gramática y significado"}</text>
              <line x1="400" y1="290" x2="400" y2="330" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr5)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              {(en ? [
                { x: 200, label: "Sentiment: 😊 Positive", color: "hsl(120, 50%, 35%)" },
                { x: 400, label: "Topic: Restaurant", color: "hsl(200, 50%, 35%)" },
                { x: 600, label: "Language: English", color: "hsl(280, 40%, 35%)" },
              ] : [
                { x: 200, label: "Sentimiento: 😊 Positivo", color: "hsl(120, 50%, 35%)" },
                { x: 400, label: "Tema: Restaurante", color: "hsl(200, 50%, 35%)" },
                { x: 600, label: "Idioma: Español", color: "hsl(280, 40%, 35%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 3) * 200}ms` }}>
                  <rect x={item.x - 90} y="340" width="180" height="45" rx="10" fill={item.color} />
                  <text x={item.x} y="368" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="13">{item.label}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "AI extracts meaning from human text" : "La IA extrae significado del texto humano"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "NLP Tasks" : "Tareas de NLP"}</text>
              {(en ? [
                { x: 200, y: 170, icon: "😊😡", title: "Sentiment Analysis", desc: "Positive or negative?" },
                { x: 600, y: 170, icon: "🌐", title: "Translation", desc: "English → Spanish" },
                { x: 200, y: 290, icon: "📝", title: "Summarization", desc: "Condense long texts" },
                { x: 600, y: 290, icon: "❓", title: "Q&A", desc: "Answer questions" },
              ] : [
                { x: 200, y: 170, icon: "😊😡", title: "Análisis de Sentimiento", desc: "¿Positivo o negativo?" },
                { x: 600, y: 170, icon: "🌐", title: "Traducción", desc: "Español → Inglés" },
                { x: 200, y: 290, icon: "📝", title: "Resumen", desc: "Condensar textos largos" },
                { x: 600, y: 290, icon: "❓", title: "Q&A", desc: "Responder preguntas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 45} width="220" height="90" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 5} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y={item.y + 18} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 38} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "NLP is the foundation of chatbots, translators, and voice assistants" : "NLP es la base de chatbots, traductores y asistentes de voz"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "The Evolution of NLP" : "La Evolución del NLP"}</text>
              {(en ? [
                { x: 130, y: 250, label: "Rules", sub: "1960–1990", desc: 'IF "no" → negative', color: "hsl(0, 0%, 30%)" },
                { x: 310, y: 250, label: "Statistics", sub: "1990–2013", desc: "Word frequency", color: "hsl(0, 0%, 40%)" },
                { x: 490, y: 250, label: "Deep Learning", sub: "2013–2017", desc: "Word2Vec, RNNs", color: "hsl(25, 60%, 40%)" },
                { x: 670, y: 250, label: "Transformers", sub: "2017–today", desc: "GPT, BERT, etc.", color: "hsl(25, 100%, 45%)" },
              ] : [
                { x: 130, y: 250, label: "Reglas", sub: "1960-1990", desc: 'IF "no" → negativo', color: "hsl(0, 0%, 30%)" },
                { x: 310, y: 250, label: "Estadística", sub: "1990-2013", desc: "Frecuencia de palabras", color: "hsl(0, 0%, 40%)" },
                { x: 490, y: 250, label: "Deep Learning", sub: "2013-2017", desc: "Word2Vec, RNNs", color: "hsl(25, 60%, 40%)" },
                { x: 670, y: 250, label: "Transformers", sub: "2017-hoy", desc: "GPT, BERT, etc.", color: "hsl(25, 100%, 45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x={item.x - 75} y={item.y - 70} width="150" height="140" rx="14" fill="hsl(0, 0%, 10%)" stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.y - 30} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="15" fontWeight="bold">{item.label}</text>
                  <text x={item.x} y={item.y - 5} textAnchor="middle" fill="hsl(25, 100%, 60%)" fontSize="11">{item.sub}</text>
                  <text x={item.x} y={item.y + 25} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{item.desc}</text>
                  {i < 3 && <line x1={item.x + 75} y1={item.y} x2={item.x + 105} y2={item.y} stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr5)" />}
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Transformers revolutionized NLP in 2017" : "Los Transformers revolucionaron el NLP en 2017"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "📖", text: "NLP = teaching machines to understand human text" },
                { y: 210, icon: "🔤", text: "Includes translation, summarization, Q&A, sentiment" },
                { y: 260, icon: "🔄", text: "Evolved from rules → statistics → deep learning" },
                { y: 310, icon: "⚡", text: "Transformers (2017) revolutionized everything" },
                { y: 360, icon: "💡", text: "Foundation of ChatGPT, Siri, Google Translate" },
              ] : [
                { y: 160, icon: "📖", text: "NLP = enseñar a máquinas a entender texto humano" },
                { y: 210, icon: "🔤", text: "Incluye traducción, resumen, Q&A, sentimiento" },
                { y: 260, icon: "🔄", text: "Evolucionó de reglas → estadística → deep learning" },
                { y: 310, icon: "⚡", text: "Los Transformers (2017) lo revolucionaron todo" },
                { y: 360, icon: "💡", text: "Es la base de ChatGPT, Siri, Google Translate" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0, 0%, 85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="15" fontWeight="600">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.previous")}</button>
        <div className="flex gap-2">
          {Array.from({ length: maxSteps }).map((_, i) => (
            <button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />
          ))}
        </div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{t("btn.next")}</button>
      </div>
    </div>
  );
}
