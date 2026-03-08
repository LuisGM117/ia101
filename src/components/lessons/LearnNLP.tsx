import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnNLP() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Natural Language Processing (NLP)" : "Procesamiento de Lenguaje Natural (NLP)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Teaching machines to read, understand, and generate human language" : "Enseñar a las máquinas a leer, comprender y generar lenguaje humano"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowBlue"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradNLP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(220,30%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="nlpCardGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(220,30%,12%)" /><stop offset="100%" stopColor="hsl(220,20%,7%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradNLP)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "What Is NLP?" : "¿Qué es NLP?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The bridge between human language and machine understanding" : "El puente entre el lenguaje humano y la comprensión de las máquinas"}</text>

              {/* Input text */}
              <rect x="100" y="120" width="280" height="70" rx="14" fill="hsl(220,20%,10%)" stroke="hsl(220,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="120" y="150" fill="hsl(0,0%,80%)" fontSize="16" fontStyle="italic" opacity={animate?1:0} className="transition-opacity duration-500">{en ? '"The restaurant was' : '"El restaurante estaba'}</text>
              <text x="120" y="175" fill="hsl(0,0%,80%)" fontSize="16" fontStyle="italic" opacity={animate?1:0} className="transition-opacity duration-500">{en ? 'absolutely amazing"' : 'absolutamente increíble"'}</text>

              {/* Arrow */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }}>
                <line x1="395" y1="155" x2="440" y2="155" stroke="hsl(220,60%,45%)" strokeWidth="2" />
                <polygon points="435,148 450,155 435,162" fill="hsl(220,60%,45%)" />
              </g>

              {/* NLP Engine */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="455" y="110" width="150" height="90" rx="16" fill="hsl(220,25%,11%)" stroke="hsl(220,60%,40%)" strokeWidth="1.5" />
                <text x="530" y="150" textAnchor="middle" fontSize="30">🧠</text>
                <text x="530" y="180" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="13" fontWeight="600">{en ? "NLP Model" : "Modelo NLP"}</text>
              </g>

              {/* Output branches */}
              {(en ? [
                { x: 200, y: 280, label: "😊 Positive", sub: "Sentiment", color: "hsl(150,50%,35%)" },
                { x: 400, y: 280, label: "🍽️ Restaurant", sub: "Topic", color: "hsl(220,50%,35%)" },
                { x: 600, y: 280, label: "🌐 English", sub: "Language", color: "hsl(280,40%,35%)" },
              ] : [
                { x: 200, y: 280, label: "😊 Positivo", sub: "Sentimiento", color: "hsl(150,50%,35%)" },
                { x: 400, y: 280, label: "🍽️ Restaurante", sub: "Tema", color: "hsl(220,50%,35%)" },
                { x: 600, y: 280, label: "🌐 Español", sub: "Idioma", color: "hsl(280,40%,35%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${800+i*250}ms` }}>
                  <line x1="530" y1="200" x2={item.x} y2={item.y-10} stroke="hsl(220,40%,30%)" strokeWidth="1" strokeDasharray="4 3" />
                  <rect x={item.x-80} y={item.y} width="160" height="55" rx="12" fill={item.color} />
                  <text x={item.x} y={item.y+25} textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="14" fontWeight="600">{item.label}</text>
                  <text x={item.x} y={item.y+44} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{item.sub}</text>
                </g>
              ))}

              <rect x="150" y="390" width="500" height="50" rx="12" fill="hsl(0,0%,8%)" stroke="hsl(220,40%,20%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }} />
              <text x="400" y="420" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "NLP extracts structured meaning from unstructured text" : "NLP extrae significado estructurado de texto no estructurado"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "Core NLP Tasks" : "Tareas Fundamentales de NLP"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The building blocks of language understanding" : "Los bloques de construcción de la comprensión del lenguaje"}</text>

              {(en ? [
                { x: 130, y: 155, icon: "😊😡", title: "Sentiment", desc: "Positive/negative?" },
                { x: 310, y: 155, icon: "🌐", title: "Translation", desc: "EN → ES → FR..." },
                { x: 490, y: 155, icon: "📝", title: "Summarization", desc: "Condense long texts" },
                { x: 670, y: 155, icon: "❓", title: "Q&A", desc: "Answer questions" },
                { x: 130, y: 310, icon: "🏷️", title: "NER", desc: "Find names, places" },
                { x: 310, y: 310, icon: "💬", title: "Chatbots", desc: "Dialogue systems" },
                { x: 490, y: 310, icon: "✍️", title: "Generation", desc: "Write new text" },
                { x: 670, y: 310, icon: "🔗", title: "Similarity", desc: "Compare meanings" },
              ] : [
                { x: 130, y: 155, icon: "😊😡", title: "Sentimiento", desc: "¿Positivo/negativo?" },
                { x: 310, y: 155, icon: "🌐", title: "Traducción", desc: "ES → EN → FR..." },
                { x: 490, y: 155, icon: "📝", title: "Resumen", desc: "Condensar textos" },
                { x: 670, y: 155, icon: "❓", title: "Q&A", desc: "Responder preguntas" },
                { x: 130, y: 310, icon: "🏷️", title: "NER", desc: "Encontrar nombres, lugares" },
                { x: 310, y: 310, icon: "💬", title: "Chatbots", desc: "Sistemas de diálogo" },
                { x: 490, y: 310, icon: "✍️", title: "Generación", desc: "Escribir texto nuevo" },
                { x: 670, y: 310, icon: "🔗", title: "Similitud", desc: "Comparar significados" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*140}ms` }}>
                  <rect x={item.x-65} y={item.y-20} width="130" height="110" rx="12" fill="url(#nlpCardGrad)" stroke="hsl(220,40%,25%)" strokeWidth="0.8" />
                  <text x={item.x} y={item.y+15} textAnchor="middle" fontSize="26">{item.icon}</text>
                  <text x={item.x} y={item.y+42} textAnchor="middle" fill="hsl(220,70%,70%)" fontSize="12" fontWeight="700">{item.title}</text>
                  <text x={item.x} y={item.y+60} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(220,60%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "NLP is the foundation of chatbots, translators, and voice assistants" : "NLP es la base de chatbots, traductores y asistentes de voz"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "The Evolution of NLP" : "La Evolución del NLP"}</text>

              <line x1="100" y1="120" x2="700" y2="120" stroke="hsl(220,40%,20%)" strokeWidth="2" />

              {(en ? [
                { x: 150, era: "Rules", period: "1960–1990", desc: 'IF "not" → negate', icon: "📜", color: "hsl(0,0%,35%)", h: 90 },
                { x: 280, era: "Statistics", period: "1990–2013", desc: "Word frequencies, n-grams", icon: "📊", color: "hsl(0,0%,45%)", h: 120 },
                { x: 420, era: "Deep Learning", period: "2013–2017", desc: "Word2Vec, LSTMs, RNNs", icon: "🧠", color: "hsl(220,50%,45%)", h: 160 },
                { x: 570, era: "Transformers", period: "2017–today", desc: "BERT, GPT, attention", icon: "⚡", color: "hsl(220,70%,55%)", h: 220 },
                { x: 690, era: "LLMs", period: "2020+", desc: "GPT-4, Claude, LLaMA", icon: "🚀", color: "hsl(150,60%,45%)", h: 260 },
              ] : [
                { x: 150, era: "Reglas", period: "1960–1990", desc: 'IF "no" → negar', icon: "📜", color: "hsl(0,0%,35%)", h: 90 },
                { x: 280, era: "Estadística", period: "1990–2013", desc: "Frecuencias, n-gramas", icon: "📊", color: "hsl(0,0%,45%)", h: 120 },
                { x: 420, era: "Deep Learning", period: "2013–2017", desc: "Word2Vec, LSTMs, RNNs", icon: "🧠", color: "hsl(220,50%,45%)", h: 160 },
                { x: 570, era: "Transformers", period: "2017–hoy", desc: "BERT, GPT, atención", icon: "⚡", color: "hsl(220,70%,55%)", h: 220 },
                { x: 690, era: "LLMs", period: "2020+", desc: "GPT-4, Claude, LLaMA", icon: "🚀", color: "hsl(150,60%,45%)", h: 260 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <circle cx={item.x} cy="120" r="6" fill={item.color} filter={i>=3?"url(#glowBlue)":""} />
                  <rect x={item.x-50} y={400-item.h} width="100" height={item.h} rx="8" fill={item.color} opacity="0.3" />
                  <rect x={item.x-50} y={400-item.h} width="100" height={item.h} rx="8" fill="none" stroke={item.color} strokeWidth="1" />
                  <text x={item.x} y={400-item.h+25} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x={item.x} y={400-item.h+50} textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="12" fontWeight="bold">{item.era}</text>
                  <text x={item.x} y={400-item.h+68} textAnchor="middle" fill={item.color} fontSize="10">{item.period}</text>
                  <text x={item.x} y="420" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="465" textAnchor="middle" fill="hsl(220,70%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1700ms" }}>{en ? "Transformers (2017) changed everything forever" : "Los Transformers (2017) lo cambiaron todo para siempre"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "How Does Tokenization Work?" : "¿Cómo funciona la Tokenización?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Text must be broken into tokens before AI can process it" : "El texto debe dividirse en tokens antes de que la IA lo procese"}</text>

              {/* Original text */}
              <rect x="100" y="110" width="600" height="45" rx="10" fill="hsl(220,20%,10%)" stroke="hsl(220,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="138" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="15" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-500">{en ? '"The cat sat on the mat"' : '"El gato se sentó en la alfombra"'}</text>

              {/* Arrow */}
              <text x="400" y="180" textAnchor="middle" fill="hsl(220,60%,50%)" fontSize="16" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }}>↓ {en ? "Tokenizer" : "Tokenizador"}</text>

              {/* Tokens */}
              {(en ? ["The", "cat", "sat", "on", "the", "mat"] : ["El", "gato", "se", "sent", "##ó", "en", "la", "alfombra"]).map((tok, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${600+i*120}ms` }}>
                  <rect x={en ? 120+i*100 : 90+i*80} y="200" width={en ? 80 : 65} height="35" rx="8" fill="hsl(220,30%,15%)" stroke="hsl(220,60%,40%)" strokeWidth="1" />
                  <text x={en ? 160+i*100 : 122+i*80} y="223" textAnchor="middle" fill="hsl(220,70%,70%)" fontSize="13" fontFamily="monospace">{tok}</text>
                </g>
              ))}

              {/* Arrow */}
              <text x="400" y="265" textAnchor="middle" fill="hsl(220,60%,50%)" fontSize="16" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>↓ {en ? "Token IDs" : "IDs de Token"}</text>

              {/* IDs */}
              {(en ? [464, 3797, 3332, 319, 262, 2603] : [1422, 9435, 384, 2116, 2634, 551, 425, 8912]).map((id, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${1400+i*120}ms` }}>
                  <rect x={en ? 120+i*100 : 90+i*80} y="285" width={en ? 80 : 65} height="35" rx="8" fill="hsl(150,25%,12%)" stroke="hsl(150,50%,30%)" strokeWidth="1" />
                  <text x={en ? 160+i*100 : 122+i*80} y="308" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="12" fontFamily="monospace">{id}</text>
                </g>
              ))}

              {/* Arrow */}
              <text x="400" y="355" textAnchor="middle" fill="hsl(220,60%,50%)" fontSize="16" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "2000ms" }}>↓ {en ? "Embeddings (vectors)" : "Embeddings (vectores)"}</text>

              <rect x="150" y="375" width="500" height="35" rx="8" fill="hsl(280,25%,12%)" stroke="hsl(280,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "2200ms" }} />
              <text x="400" y="398" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="12" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "2200ms" }}>[0.23, -0.87, 0.45, ...768 dims...] → 🧠</text>

              <text x="400" y="455" textAnchor="middle" fill="hsl(220,60%,60%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2400ms" }}>{en ? "Text → Tokens → IDs → Vectors → AI understands meaning" : "Texto → Tokens → IDs → Vectores → La IA comprende significado"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "The Transformer Revolution" : "La Revolución Transformer"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? '"Attention Is All You Need" (2017) — changed NLP forever' : '"Attention Is All You Need" (2017) — cambió el NLP para siempre'}</text>

              {/* Before vs After */}
              <rect x="60" y="100" width="320" height="140" rx="14" fill="hsl(0,15%,8%)" stroke="hsl(0,40%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="220" y="125" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="14" fontWeight="bold">{en ? "Before: RNNs / LSTMs" : "Antes: RNNs / LSTMs"}</text>
              <text x="220" y="150" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Process words one at a time (sequential)" : "Procesan palabras una a la vez (secuencial)"}</text>
              <text x="220" y="170" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Slow, forget long-range context" : "Lentas, olvidan contexto de largo alcance"}</text>
              <text x="220" y="195" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="10">{en ? "w1 → w2 → w3 → w4 → w5  (serial)" : "p1 → p2 → p3 → p4 → p5  (serial)"}</text>

              <rect x="420" y="100" width="320" height="140" rx="14" fill="hsl(220,15%,8%)" stroke="hsl(220,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "300ms" }} />
              <text x="580" y="125" textAnchor="middle" fill="hsl(220,70%,60%)" fontSize="14" fontWeight="bold">{en ? "After: Transformers" : "Después: Transformers"}</text>
              <text x="580" y="150" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{en ? "Process ALL words simultaneously (parallel)" : "Procesan TODAS las palabras simultáneamente (paralelo)"}</text>
              <text x="580" y="170" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{en ? "Fast, understand long-range context" : "Rápidas, comprenden contexto de largo alcance"}</text>
              <text x="580" y="195" textAnchor="middle" fill="hsl(220,60%,50%)" fontSize="10">{en ? "w1 ↔ w2 ↔ w3 ↔ w4 ↔ w5  (parallel)" : "p1 ↔ p2 ↔ p3 ↔ p4 ↔ p5  (paralelo)"}</text>

              {/* Key models timeline */}
              <text x="400" y="275" textAnchor="middle" fill="hsl(220,60%,55%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }}>{en ? "Models born from Transformers:" : "Modelos nacidos de los Transformers:"}</text>

              {[
                { x: 130, year: "2018", model: "BERT", sub: en ? "Bidirectional understanding" : "Comprensión bidireccional", color: "hsl(220,60%,50%)" },
                { x: 280, year: "2018", model: "GPT-1", sub: en ? "Generative pre-training" : "Pre-entrenamiento generativo", color: "hsl(220,55%,48%)" },
                { x: 430, year: "2020", model: "GPT-3", sub: "175B params", color: "hsl(220,65%,52%)" },
                { x: 580, year: "2023", model: "GPT-4", sub: en ? "Multimodal" : "Multimodal", color: "hsl(150,55%,45%)" },
                { x: 700, year: "2024", model: "Claude 3", sub: en ? "200K context" : "200K contexto", color: "hsl(150,60%,50%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${800+i*200}ms` }}>
                  <rect x={item.x-50} y="300" width="100" height="75" rx="10" fill="hsl(0,0%,9%)" stroke={item.color} strokeWidth="1" />
                  <text x={item.x} y="322" textAnchor="middle" fill={item.color} fontSize="11" fontWeight="bold">{item.year}</text>
                  <text x={item.x} y="342" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="13" fontWeight="bold">{item.model}</text>
                  <text x={item.x} y="362" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">{item.sub}</text>
                </g>
              ))}

              <text x="400" y="425" textAnchor="middle" fill="hsl(220,70%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }}>{en ? "Self-attention: every word 'looks at' every other word" : "Self-attention: cada palabra 'mira' a todas las demás"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "NLP in Your Daily Life" : "NLP en tu Vida Diaria"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "You interact with NLP dozens of times every day" : "Interactúas con NLP decenas de veces cada día"}</text>

              {(en ? [
                { y: 115, icon: "💬", app: "ChatGPT / Claude", task: "Text generation, Q&A, coding", users: "200M+" },
                { y: 170, icon: "🌐", app: "Google Translate", task: "Translation between 130+ languages", users: "500M+" },
                { y: 225, icon: "🔍", app: "Google Search", task: "Understanding search intent", users: "8.5B/day" },
                { y: 280, icon: "📧", app: "Gmail", task: "Spam filtering, smart replies", users: "1.8B" },
                { y: 335, icon: "🗣️", app: "Siri / Alexa", task: "Speech-to-text + intent recognition", users: "500M+" },
                { y: 390, icon: "📱", app: "Autocomplete", task: "Next word prediction on keyboard", users: "3B+" },
              ] : [
                { y: 115, icon: "💬", app: "ChatGPT / Claude", task: "Generación de texto, Q&A, código", users: "200M+" },
                { y: 170, icon: "🌐", app: "Google Translate", task: "Traducción entre 130+ idiomas", users: "500M+" },
                { y: 225, icon: "🔍", app: "Google Search", task: "Comprensión de intención de búsqueda", users: "8.5B/día" },
                { y: 280, icon: "📧", app: "Gmail", task: "Filtro spam, respuestas inteligentes", users: "1.8B" },
                { y: 335, icon: "🗣️", app: "Siri / Alexa", task: "Voz-a-texto + reconocimiento de intención", users: "500M+" },
                { y: 390, icon: "📱", app: "Autocompletar", task: "Predicción de siguiente palabra", users: "3B+" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*170}ms` }}>
                  <rect x="80" y={item.y-18} width="640" height="42" rx="8" fill={i%2===0?"hsl(220,10%,9%)":"hsl(220,10%,7%)"} stroke="hsl(220,20%,18%)" strokeWidth="0.5" />
                  <text x="115" y={item.y+5} fontSize="20">{item.icon}</text>
                  <text x="150" y={item.y+5} fill="hsl(220,70%,65%)" fontSize="13" fontWeight="600">{item.app}</text>
                  <text x="420" y={item.y+5} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{item.task}</text>
                  <text x="685" y={item.y+5} textAnchor="end" fill="hsl(150,50%,50%)" fontSize="11" fontWeight="bold">{item.users}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(220,60%,60%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "NLP is the most impactful AI technology for end users" : "NLP es la tecnología de IA más impactante para usuarios finales"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowBlue)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(220,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "📖", text: "NLP = teaching machines to understand human language" },
                { y: 180, icon: "🔤", text: "Text → Tokens → IDs → Embeddings → Understanding" },
                { y: 225, icon: "🔄", text: "Evolved: Rules → Statistics → DL → Transformers" },
                { y: 270, icon: "⚡", text: "Transformers (2017) enabled parallel processing + attention" },
                { y: 315, icon: "🚀", text: "GPT, BERT, Claude — all born from Transformers" },
                { y: 360, icon: "💡", text: "Powers ChatGPT, Google Translate, Siri, and more" },
              ] : [
                { y: 135, icon: "📖", text: "NLP = enseñar a máquinas a entender lenguaje humano" },
                { y: 180, icon: "🔤", text: "Texto → Tokens → IDs → Embeddings → Comprensión" },
                { y: 225, icon: "🔄", text: "Evolucionó: Reglas → Estadística → DL → Transformers" },
                { y: 270, icon: "⚡", text: "Transformers (2017) habilitaron procesamiento paralelo" },
                { y: 315, icon: "🚀", text: "GPT, BERT, Claude — todos nacieron de los Transformers" },
                { y: 360, icon: "💡", text: "Potencia ChatGPT, Google Translate, Siri y más" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(220,70%,65%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
