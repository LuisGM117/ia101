import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { LessonNav } from "./LessonNav";

/* ─── shared hook ─── */
function useLesson(maxSteps: number) {
  const [step, setStep] = useState(0);
  const [animate, setAnimate] = useState(false);
  const { lang } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const ti = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(ti); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);
  const nav = (
    <LessonNav step={step} maxSteps={maxSteps} setStep={setStep} />
  );
  return { step, animate, en, nav };
}

/* ════════════════════════════════════════════
   1. TOKENIZACIÓN
   ════════════════════════════════════════════ */
export function LearnTokenizacion() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(330,70%,55%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">{en ? "Tokenization" : "Tokenización"}</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "Breaking words into processable fragments" : "Romper palabras en fragmentos procesables"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowPink"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is Tokenization?" : "¿Qué es la Tokenización?"}</text>
              {/* Visual: word breaking apart */}
              <text x="400" y="120" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="20" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-500">{en ? '"artificial intelligence"' : '"inteligencia artificial"'}</text>
              <text x="400" y="150" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="14">↓ {en ? "tokenizer" : "tokenizador"}</text>
              {(en ? ['"art"','"ificial"','" intel"','"ligence"'] : ['"int"','"elig"','"encia"','" art"','"ificial"']).map((tok, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x={en ? 180+i*115 : 120+i*115} y={175} width={100} height="36" rx="8" fill="hsl(330,70%,10%)" stroke="hsl(330,70%,40%)" strokeWidth="1.5"/>
                  <text x={en ? 230+i*115 : 170+i*115} y={198} textAnchor="middle" fill="hsl(330,70%,70%)" fontSize="13" fontWeight="600">{tok}</text>
                  <text x={en ? 230+i*115 : 170+i*115} y={228} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">ID: {1200+i*347}</text>
                </g>
              ))}
              {[
                { icon: "🔢", es: "Cada token se convierte en un número único", en: "Each token becomes a unique number" },
                { icon: "🧠", es: "El modelo solo entiende números, no letras", en: "The model only understands numbers, not letters" },
                { icon: "📊", es: "GPT-4 usa ~100,000 tokens en su vocabulario", en: "GPT-4 uses ~100,000 tokens in its vocabulary" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+4)*200}ms` }}>
                  <text x="160" y={290+i*40} fontSize="18">{item.icon}</text>
                  <text x="195" y={290+i*40} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "How BPE Works" : "Cómo funciona BPE"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Byte Pair Encoding — {en ? "the most used method" : "el método más usado"}</text>
              {[
                { step: "1", es: "Empieza con caracteres individuales: h,o,l,a", en: 'Start with individual characters: h,e,l,l,o' },
                { step: "2", es: 'Encuentra par más frecuente: "h"+"o" → "ho"', en: 'Find most frequent pair: "h"+"e" → "he"' },
                { step: "3", es: 'Repite: "ho"+"la" → "hola" (1 token)', en: 'Repeat: "he"+"llo" → "hello" (1 token)' },
                { step: "4", es: "Palabras comunes = 1 token", en: "Common words = 1 token" },
                { step: "5", es: "Palabras raras = múltiples tokens", en: "Rare words = multiple tokens" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*220}ms` }}>
                  <circle cx="130" cy={125+i*65} r="16" fill="hsl(330,70%,12%)" stroke="hsl(330,70%,40%)" strokeWidth="1.5"/>
                  <text x="130" y={130+i*65} textAnchor="middle" fill="hsl(330,70%,65%)" fontSize="13" fontWeight="bold">{item.step}</text>
                  <text x="165" y={130+i*65} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The vocabulary is built by merging frequent pairs" : "El vocabulario se construye fusionando pares frecuentes"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Tokens in Practice" : "Tokens en la Práctica"}</text>
              {[
                { text: '"Hello world"', tokens: "2 tokens", color: "hsl(140,60%,40%)" },
                { text: '"Hola mundo"', tokens: "3 tokens", color: "hsl(45,80%,45%)" },
                { text: '"こんにちは"', tokens: "5 tokens", color: "hsl(0,60%,45%)" },
                { text: '"🤖"', tokens: "2 tokens", color: "hsl(270,60%,45%)" },
                { text: '"def hello():"', tokens: "5 tokens", color: "hsl(200,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="100" y={95+i*65} width="600" height="48" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="140" y={125+i*65} fill="hsl(0,0%,85%)" fontSize="15" fontWeight="500">{item.text}</text>
                  <rect x="530" y={105+i*65} width="120" height="28" rx="8" fill="hsl(330,70%,8%)" stroke={item.color} strokeWidth="1.5"/>
                  <text x="590" y={125+i*65} textAnchor="middle" fill={item.color} fontSize="13" fontWeight="700">{item.tokens}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill={c} fontSize="13" fontWeight="600">{en ? "1 token ≈ ¾ of a word in English" : "1 token ≈ ¾ de una palabra en inglés"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Language Matters" : "El Idioma Importa"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Same meaning, different token count" : "Mismo significado, diferente número de tokens"}</text>
              {[
                { lang: "English", text: '"The cat sat on the mat"', tokens: 6, w: 120 },
                { lang: "Español", text: '"El gato se sentó en la alfombra"', tokens: 9, w: 180 },
                { lang: "Deutsch", text: '"Die Katze saß auf der Matte"', tokens: 11, w: 220 },
                { lang: "日本語", text: '"猫がマットの上に座った"', tokens: 15, w: 300 },
                { lang: "العربية", text: '"جلست القطة على السجادة"', tokens: 18, w: 360 },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="100" y={130+i*65} fill="hsl(330,70%,60%)" fontSize="13" fontWeight="600">{item.lang}</text>
                  <text x="200" y={130+i*65} fill="hsl(0,0%,70%)" fontSize="13">{item.text}</text>
                  <rect x="560" y={115+i*65} width={animate ? Math.min(item.w * 0.5, 140) : 0} height="22" rx="4" fill="hsl(330,70%,25%)" className="transition-all duration-1000" style={{ transitionDelay: `${i*200+300}ms` }}/>
                  <text x="720" y={131+i*65} textAnchor="end" fill="hsl(0,0%,60%)" fontSize="12" fontWeight="600">{item.tokens} tokens</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Non-English languages cost more tokens (and $)" : "Idiomas no-inglés cuestan más tokens (y $)"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Tokenizers Compared" : "Tokenizadores Comparados"}</text>
              {[
                { name: "GPT-4 (cl100k)", vocab: "100K", method: "BPE", company: "OpenAI" },
                { name: "Claude", vocab: en ? "Undisclosed" : "No publicado", method: "BPE", company: "Anthropic" },
                { name: "Llama 3 (tiktoken)", vocab: "128K", method: "BPE", company: "Meta" },
                { name: "Gemini (SentencePiece)", vocab: "256K", method: "BPE+Unigram", company: "Google" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={100+i*80} width="640" height="60" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(330,70%,18%)" strokeWidth="1"/>
                  <text x="120" y={130+i*80} fill="hsl(0,0%,85%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="120" y={150+i*80} fill="hsl(0,0%,45%)" fontSize="11">{item.company}</text>
                  <text x="500" y={130+i*80} fill="hsl(330,70%,55%)" fontSize="13" fontWeight="600">{en ? "Vocab" : "Vocab"}: {item.vocab}</text>
                  <text x="500" y={150+i*80} fill="hsl(0,0%,50%)" fontSize="11">{item.method}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Larger vocab = fewer tokens per text = faster" : "Mayor vocabulario = menos tokens por texto = más rápido"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Why Tokens = Money" : "Por qué Tokens = Dinero"}</text>
              {[
                { icon: "💰", es: "APIs cobran por token (input + output)", en: "APIs charge per token (input + output)" },
                { icon: "📊", es: "Se cobra por millón de tokens (GPT-4 en 2023: $30)", en: "Billed per million tokens (GPT-4 in 2023: $30)" },
                { icon: "📝", es: "Un libro promedio = ~100K tokens", en: "An average book = ~100K tokens" },
                { icon: "🌍", es: "Texto en español cuesta ~1.5x más que inglés", en: "Spanish text costs ~1.5x more than English" },
                { icon: "💡", es: "Tip: prompts concisos ahorran dinero", en: "Tip: concise prompts save money" },
                { icon: "⚡", es: "Menos tokens = respuestas más rápidas", en: "Fewer tokens = faster responses" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="140" y={120+i*55} fontSize="20">{item.icon}</text>
                  <text x="180" y={120+i*55} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(330,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "✂️", es: "Dividir texto en fragmentos numéricos", en: "Split text into numeric fragments" },
                { icon: "🔢", es: "Cada token tiene un ID único en el vocabulario", en: "Each token has a unique ID in the vocabulary" },
                { icon: "📊", es: "BPE: el método más usado (fusionar pares frecuentes)", en: "BPE: most used method (merge frequent pairs)" },
                { icon: "🌍", es: "El idioma afecta cuántos tokens se usan", en: "Language affects how many tokens are used" },
                { icon: "💰", es: "Más tokens = más costo y tiempo", en: "More tokens = more cost and time" },
                { icon: "⚡", es: "Vocabularios más grandes = menos tokens = más rápido", en: "Larger vocabularies = fewer tokens = faster" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   2. K-V CACHE
   ════════════════════════════════════════════ */
export function LearnKVCache() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(330,70%,55%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">K-V Cache</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "The model's working memory while it writes" : "La memoria de trabajo del modelo mientras escribe"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="glowMag"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is K-V Cache?" : "¿Qué es el K-V Cache?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Key-Value Cache</text>
              {/* Key-Value visual */}
              <rect x="200" y="110" width="180" height="80" rx="14" fill="hsl(330,70%,8%)" stroke="hsl(330,70%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="290" y="145" textAnchor="middle" fill="hsl(330,70%,65%)" fontSize="16" fontWeight="bold">🔑 Key</text>
              <text x="290" y="172" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? '"What is this about?"' : '"¿De qué se trata?"'}</text>

              <rect x="420" y="110" width="180" height="80" rx="14" fill="hsl(280,60%,8%)" stroke="hsl(280,60%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="510" y="145" textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="16" fontWeight="bold">📦 Value</text>
              <text x="510" y="172" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{en ? '"The actual content"' : '"El contenido real"'}</text>

              {[
                { icon: "💾", es: "Memoria temporal mientras genera la respuesta", en: "Temporary memory while generating the answer" },
                { icon: "⚡", es: "Evita recalcular K y V de los tokens anteriores", en: "Avoids recomputing K and V for previous tokens" },
                { icon: "🧠", es: "Sin cache, cada token nuevo repetiría todo el trabajo", en: "Without it, every new token would redo all the work" },
                { icon: "📈", es: "Crece con cada token del contexto", en: "Grows with every token in the context" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*200}ms` }}>
                  <text x="160" y={240+i*50} fontSize="18">{item.icon}</text>
                  <text x="195" y={240+i*50} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Without Cache (Slow)" : "Sin Cache (Lento)"}</text>
              {[1,2,3].map((msg, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*400}ms` }}>
                  <rect x="100" y={95+i*120} width="600" height="95" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,40%,25%)" strokeWidth="1"/>
                  <text x="130" y={125+i*120} fill="hsl(0,0%,70%)" fontSize="13" fontWeight="600">{en ? `New token ${msg}` : `Token nuevo ${msg}`}</text>
                  <text x="130" y={150+i*120} fill="hsl(0,0%,50%)" fontSize="12">{en ? "Must recompute K and V for ALL previous tokens" : "Debe recalcular K y V de TODOS los tokens anteriores"}</text>
                  {Array.from({length: msg}).map((_, j) => (
                    <rect key={j} x={130+j*100} y={160+i*120} width={80} height="16" rx="4" fill="hsl(0,50%,20%)" stroke="hsl(0,50%,35%)" strokeWidth="0.8"/>
                  ))}
                </g>
              ))}
              <text x="400" y="465" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="14" fontWeight="600">{en ? "Total work grows with the square of the length!" : "¡El trabajo total crece con el cuadrado de la longitud!"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "With Cache (Fast)" : "Con Cache (Rápido)"}</text>
              {[1,2,3].map((msg, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*400}ms` }}>
                  <rect x="100" y={95+i*120} width="600" height="95" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(140,60%,25%)" strokeWidth="1"/>
                  <text x="130" y={125+i*120} fill="hsl(0,0%,70%)" fontSize="13" fontWeight="600">{en ? `New token ${msg}` : `Token nuevo ${msg}`}</text>
                  <text x="130" y={150+i*120} fill="hsl(0,0%,50%)" fontSize="12">{en ? "Reuse cache → only compute K and V for the new token" : "Reutiliza cache → solo calcula K y V del token nuevo"}</text>
                  {Array.from({length: msg}).map((_, j) => (
                    <rect key={j} x={130+j*100} y={160+i*120} width={80} height="16" rx="4" fill={j < msg-1 ? "hsl(0,0%,15%)" : "hsl(140,60%,20%)"} stroke={j < msg-1 ? "hsl(0,0%,25%)" : "hsl(140,60%,40%)"} strokeWidth="0.8"/>
                  ))}
                  {i > 0 && <text x="688" y={125+i*120} textAnchor="end" fill="hsl(140,60%,50%)" fontSize="11" fontWeight="bold">{en ? "CACHED ✓" : "EN CACHE ✓"}</text>}
                </g>
              ))}
              <text x="400" y="465" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="14" fontWeight="600">{en ? "Much faster (though attention still grows with the context)" : "Mucho más rápido (aunque la atención sigue creciendo con el contexto)"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Cache Memory Cost" : "Costo de Memoria del Cache"}</text>
              {[
                { model: "Llama 3.1 8B (128K)", cache: "~16 GB", color: "hsl(160,60%,40%)" },
                { model: "Llama 3.1 70B (128K)", cache: "~40 GB", color: "hsl(30,70%,45%)" },
                { model: "Llama 3.1 405B (128K)", cache: "~63 GB", color: "hsl(0,60%,45%)" },
                { model: en ? "405B @ 1M (hypothetical)" : "405B a 1M (hipotético)", cache: "~500 GB", color: "hsl(270,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="100" y={100+i*80} width="600" height="60" rx="12" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.2"/>
                  <text x="140" y={137+i*80} fill="hsl(0,0%,85%)" fontSize="15" fontWeight="600">{item.model}</text>
                  <text x="450" y={137+i*80} fill={item.color} fontSize="14" fontWeight="700">{en ? "Cache at max:" : "Cache al máximo:"} {item.cache}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "This is why GPU memory (VRAM) is so expensive" : "Por eso la memoria GPU (VRAM) es tan cara"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "When the Window Fills Up" : "Cuando se Llena la Ventana"}</text>
              {/* Visual: memory bar filling up */}
              <rect x="150" y="100" width="500" height="40" rx="8" fill="hsl(0,0%,12%)" stroke="hsl(0,0%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <rect x="150" y="100" width={animate ? 480 : 0} height="40" rx="8" fill="hsl(0,60%,25%)" className="transition-all duration-2000"/>
              <text x="400" y="125" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="12" fontWeight="600">{en ? "CONTEXT WINDOW FULL" : "VENTANA DE CONTEXTO LLENA"}</text>
              <text x="660" y="125" fill="hsl(0,60%,55%)" fontSize="12" fontWeight="bold">💥</text>

              {[
                { icon: "🙈", es: "Lo que no cabe en la ventana, el modelo no lo ve", en: "Whatever doesn't fit in the window, the model can't see" },
                { icon: "📉", es: "Las apps suelen recortar los mensajes más viejos", en: "Apps usually drop the oldest messages" },
                { icon: "🔄", es: "Por eso los chats tienen límite de longitud", en: "That's why chats have length limits" },
                { icon: "✂️", es: "Solución: resumir o truncar mensajes viejos", en: "Solution: summarize or truncate old messages" },
                { icon: "🪟", es: "Esto define la 'Ventana de Contexto'", en: "This defines the 'Context Window'" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200+500}ms` }}>
                  <text x="160" y={195+i*50} fontSize="18">{item.icon}</text>
                  <text x="200" y={195+i*50} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Optimization Techniques" : "Técnicas de Optimización"}</text>
              {[
                { icon: "📄", label: en?"Prompt Caching":"Prompt Caching", es: "Reutilizar cache entre requests similares", en: "Reuse cache across similar requests" },
                { icon: "🔑", label: en?"MQA/GQA":"MQA/GQA", es: "Compartir Keys y Values entre cabezas de atención", en: "Share Keys and Values across attention heads" },
                { icon: "📦", label: en?"Paged Attention":"Paged Attention", es: "Gestionar memoria como un sistema operativo", en: "Manage memory like an operating system" },
                { icon: "✂️", label: en?"Sliding Window":"Ventana Deslizante", es: "Solo cachear los últimos N tokens", en: "Only cache the last N tokens" },
                { icon: "🗜️", label: en?"Quantized KV":"KV Cuantizado", es: "Comprimir cache con menor precisión", en: "Compress cache with lower precision" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={90+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(330,70%,18%)" strokeWidth="1"/>
                  <text x="130" y={120+i*68} fontSize="18">{item.icon}</text>
                  <text x="165" y={114+i*68} fill="hsl(330,70%,60%)" fontSize="13" fontWeight="700">{item.label}</text>
                  <text x="165" y={133+i*68} fill="hsl(0,0%,60%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(330,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "💾", es: "Cache de Keys y Values para no recalcular", en: "Cache of Keys and Values to avoid recalculation" },
                { icon: "⚡", es: "Hace las respuestas mucho más rápidas", en: "Makes responses much faster" },
                { icon: "📏", es: "Crece con cada token → más memoria GPU", en: "Grows with each token → more GPU memory" },
                { icon: "✂️", es: "Al llenarse la ventana → hay que recortar", en: "When the window fills up → context gets cut" },
                { icon: "🔧", es: "Técnicas: MQA, Paged Attention, Sliding Window", en: "Techniques: MQA, Paged Attention, Sliding Window" },
                { icon: "💰", es: "Gran parte de la memoria al servir LLMs", en: "A big share of memory when serving LLMs" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   3. SELF-ATTENTION
   ════════════════════════════════════════════ */
export function LearnSelfAttention() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(280,60%,55%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">{en ? "Self-Attention Mechanism" : "Mecanismo de Auto-Atención"}</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "How AI understands the context of each word" : "Cómo la IA entiende el contexto de cada palabra"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="glowViolet"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "The Key Idea" : "La Idea Clave"}</text>
              {/* Two sentences with "banco" */}
              <rect x="80" y="100" width="640" height="70" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(280,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="400" y="135" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16">{en ? '"The bank of the river was green"' : '"El banco del río estaba verde"'}</text>
              <text x="400" y="158" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="12" fontWeight="600">{en ? 'bank → connected to "river" → riverbank' : 'banco → conectado a "río" → ribera'}</text>

              <rect x="80" y="200" width="640" height="70" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(280,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="400" y="235" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16">{en ? '"I went to the bank to get money"' : '"Fui al banco a sacar dinero"'}</text>
              <text x="400" y="258" textAnchor="middle" fill="hsl(45,80%,50%)" fontSize="12" fontWeight="600">{en ? 'bank → connected to "money" → financial bank' : 'banco → conectado a "dinero" → entidad financiera'}</text>

              {[
                { icon: "👀", es: "La IA revisa TODA la frase para entender cada palabra", en: "AI reviews the ENTIRE sentence to understand each word" },
                { icon: "📊", es: "Asigna 'puntuación de importancia' entre palabras", en: "Assigns 'importance scores' between words" },
                { icon: "💡", es: "Misma palabra, diferente significado según contexto", en: "Same word, different meaning based on context" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*250}ms` }}>
                  <text x="140" y={325+i*45} fontSize="18">{item.icon}</text>
                  <text x="180" y={325+i*45} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">Query, Key, Value</text>
              {[
                { y: 100, icon: "🔍", name: "Query (Q)", es: "¿Qué estoy buscando?", en: "What am I looking for?", desc: en?"The current word asking":"La palabra actual preguntando", color: "hsl(280,60%,45%)" },
                { y: 210, icon: "🔑", name: "Key (K)", es: "¿Qué ofrezco?", en: "What do I offer?", desc: en?"Each other word advertising":"Cada otra palabra ofreciéndose", color: "hsl(330,70%,45%)" },
                { y: 320, icon: "📦", name: "Value (V)", es: "Mi contenido real", en: "My actual content", desc: en?"The real information to retrieve":"La información real a recuperar", color: "hsl(200,60%,45%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="100" y={item.y} width="600" height="80" rx="16" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.5"/>
                  <text x="140" y={item.y+35} fontSize="24">{item.icon}</text>
                  <text x="180" y={item.y+30} fill={item.color} fontSize="18" fontWeight="bold">{item.name}</text>
                  <text x="380" y={item.y+30} fill="hsl(0,0%,80%)" fontSize="14">"{en ? item.en : item.es}"</text>
                  <text x="180" y={item.y+55} fill="hsl(0,0%,50%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill={c} fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">Score = Q × K → {en ? "how much attention to pay" : "cuánta atención prestar"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Attention Scores" : "Puntuaciones de Atención"}</text>
              {/* Attention matrix visualization */}
              {(en ? ["The","cat","sat","on","mat"] : ["El","gato","se","sentó","alfombra"]).map((word, i) => (
                <g key={i}>
                  <text x={200+i*100} y="100" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="12" fontWeight="600">{word}</text>
                  <text x="130" y={140+i*50} textAnchor="end" fill="hsl(280,60%,60%)" fontSize="12" fontWeight="600">{word}</text>
                </g>
              ))}
              {/* Matrix cells */}
              {[
                [0.9,0.3,0.1,0.2,0.1],[0.2,0.8,0.1,0.1,0.4],
                [0.1,0.3,0.7,0.5,0.1],[0.2,0.1,0.4,0.8,0.3],
                [0.1,0.5,0.1,0.3,0.9]
              ].map((row, i) => row.map((val, j) => (
                <g key={`${i}-${j}`} opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i*5+j)*40}ms` }}>
                  <rect x={155+j*100} y={115+i*50} width="85" height="38" rx="6" fill={`hsla(280,60%,${20+val*40}%,${0.3+val*0.7})`} stroke="hsl(280,60%,20%)" strokeWidth="0.5"/>
                  <text x={197+j*100} y={140+i*50} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="11">{val.toFixed(1)}</text>
                </g>
              )))}
              <text x="400" y="410" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">{en ? "Higher score = more attention between words" : "Mayor score = más atención entre palabras"}</text>
              <text x="400" y="440" textAnchor="middle" fill={c} fontSize="13" fontWeight="600">{en ? "Each row: how much attention that word pays to the others" : "Cada fila: cuánta atención presta esa palabra a las demás"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Multi-Head Attention" : "Atención Multi-Cabeza"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Multiple 'heads' look at different patterns" : "Múltiples 'cabezas' buscan patrones diferentes"}</text>
              {[
                { head: "H1", es: "Gramática (sujeto-verbo)", en: "Grammar (subject-verb)", color: "hsl(280,60%,45%)" },
                { head: "H2", es: "Semántica (significado)", en: "Semantics (meaning)", color: "hsl(330,70%,45%)" },
                { head: "H3", es: "Posición (distancia)", en: "Position (distance)", color: "hsl(200,60%,45%)" },
                { head: "H4", es: "Co-referencia (pronombres)", en: "Co-reference (pronouns)", color: "hsl(140,60%,40%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="100" y={105+i*80} width="600" height="60" rx="14" fill="hsl(0,0%,10%)" stroke={item.color} strokeWidth="1.5"/>
                  <circle cx="145" cy={135+i*80} r="18" fill={item.color} opacity="0.2" stroke={item.color} strokeWidth="1.5"/>
                  <text x="145" y={140+i*80} textAnchor="middle" fill={item.color} fontSize="13" fontWeight="bold">{item.head}</text>
                  <text x="185" y={130+i*80} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{en ? item.en : item.es}</text>
                  <text x="185" y={150+i*80} fill="hsl(0,0%,50%)" fontSize="11">{en ? "Parallel computation" : "Cálculo en paralelo"}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">{en ? "GPT-3 has 96 attention heads per layer" : "GPT-3 tiene 96 cabezas de atención por capa"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Attention is O(n²)" : "La Atención es O(n²)"}</text>
              {[
                { tokens: "1K", ops: "1M", time: "~1ms" },
                { tokens: "8K", ops: "64M", time: "~10ms" },
                { tokens: "32K", ops: "1B", time: "~100ms" },
                { tokens: "128K", ops: "16B", time: "~1.6s" },
                { tokens: "1M", ops: "1T", time: "~100s" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="180" y={127+i*68} textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="14" fontWeight="700">{item.tokens} tokens</text>
                  <text x="400" y={127+i*68} textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="13">{item.ops} {en ? "operations" : "operaciones"}</text>
                  <text x="620" y={127+i*68} textAnchor="middle" fill={i > 2 ? "hsl(0,60%,55%)" : "hsl(140,60%,50%)"} fontSize="13" fontWeight="600">{item.time}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Doubling tokens = 4x computation → this is the bottleneck" : "Duplicar tokens = 4x computación → este es el cuello de botella"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Solutions to O(n²)" : "Soluciones al O(n²)"}</text>
              {[
                { icon: "🪟", label: en?"Sliding Window":"Ventana Deslizante", es: "Solo atender tokens cercanos", en: "Only attend to nearby tokens" },
                { icon: "⚡", label: "Flash Attention", es: "Optimizar uso de memoria GPU", en: "Optimize GPU memory usage" },
                { icon: "🔄", label: "Ring Attention", es: "Distribuir atención entre GPUs", en: "Distribute attention across GPUs" },
                { icon: "📊", label: "Sparse Attention", es: "Atender solo posiciones relevantes", en: "Attend only to relevant positions" },
                { icon: "🔬", label: "Mamba / SSM", es: "Alternativas sin atención cuadrática", en: "Alternatives without quadratic attention" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*65} width="600" height="48" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(280,60%,18%)" strokeWidth="1"/>
                  <text x="135" y={125+i*65} fontSize="18">{item.icon}</text>
                  <text x="170" y={118+i*65} fill="hsl(280,60%,60%)" fontSize="13" fontWeight="700">{item.label}</text>
                  <text x="170" y={135+i*65} fill="hsl(0,0%,60%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(280,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "👀", es: "Cada palabra 'mira' a todas las demás", en: "Each word 'looks at' all others" },
                { icon: "🔑", es: "Query-Key-Value: el mecanismo central", en: "Query-Key-Value: the core mechanism" },
                { icon: "📊", es: "Scores determinan cuánta atención prestar", en: "Scores determine how much attention to pay" },
                { icon: "👥", es: "Multi-Head: múltiples patrones en paralelo", en: "Multi-Head: multiple patterns in parallel" },
                { icon: "⚠️", es: "Complejidad O(n²) es el cuello de botella", en: "O(n²) complexity is the bottleneck" },
                { icon: "⚡", es: "Flash Attention y SSMs son soluciones activas", en: "Flash Attention and SSMs are active solutions" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   4. VENTANA DE CONTEXTO
   ════════════════════════════════════════════ */
export function LearnVentanaContexto() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(200,70%,55%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">{en ? "Context Window" : "Ventana de Contexto"}</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "The limit of how much the AI can remember" : "El límite de cuánto puede recordar la IA"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is the Context Window?" : "¿Qué es la Ventana de Contexto?"}</text>
              {/* Window visual */}
              <rect x="100" y="100" width="600" height="60" rx="10" fill="hsl(0,0%,12%)" stroke="hsl(200,70%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <rect x="105" y="105" width={animate ? 400 : 0} height="50" rx="8" fill="hsl(200,70%,15%)" className="transition-all duration-1000"/>
              <text x="200" y="135" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="12" fontWeight="600">Prompt + {en?"History":"Historial"}</text>
              <rect x={animate ? 510 : 105} y="105" width={animate ? 185 : 0} height="50" rx="8" fill="hsl(140,60%,15%)" className="transition-all duration-1000" style={{ transitionDelay: "500ms" }}/>
              <text x="600" y="135" textAnchor="middle" fill="hsl(140,60%,55%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>{en?"Response":"Respuesta"}</text>

              {[
                { icon: "🪟", es: "Cantidad máxima de tokens procesables", en: "Maximum number of processable tokens" },
                { icon: "📏", es: "La 'memoria de trabajo' de la IA", en: "The AI's 'working memory'" },
                { icon: "📖", es: "Incluye TODO: prompt + historial + respuesta", en: "Includes ALL: prompt + history + response" },
                { icon: "✂️", es: "Si se excede → se recorta o se rechaza", en: "If exceeded → it gets cut or rejected" },
                { icon: "🙈", es: "Lo que queda fuera, el modelo no lo ve", en: "Whatever is left out, the model can't see" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*200}ms` }}>
                  <text x="140" y={210+i*48} fontSize="18">{item.icon}</text>
                  <text x="180" y={210+i*48} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Window Sizes" : "Tamaños de Ventana"}</text>
              {[
                { model: "GPT-3.5", tokens: "4K", words: "~3,000", w: 20, color: "hsl(200,60%,35%)" },
                { model: "GPT-4 Turbo", tokens: "128K", words: "~96,000", w: 100, color: "hsl(200,65%,40%)" },
                { model: "Claude 3.5", tokens: "200K", words: "~150,000", w: 160, color: "hsl(200,70%,45%)" },
                { model: "Llama 3.1", tokens: "128K", words: "~96,000", w: 100, color: "hsl(200,65%,40%)" },
                { model: "Gemini 1.5 Pro", tokens: "2M", words: "~1.5M", w: 500, color: "hsl(200,80%,55%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="100" y={125+i*68} fill="hsl(0,0%,75%)" fontSize="14" fontWeight="500">{item.model}</text>
                  <rect x="240" y={110+i*68} width={animate ? item.w : 0} height="28" rx="6" fill={item.color} opacity="0.7" className="transition-all duration-1000" style={{ transitionDelay: `${i*200+200}ms` }}/>
                  <text x={250+item.w+10} y={129+i*68} fill={item.color} fontSize="13" fontWeight="700">{item.tokens}</text>
                  <text x="700" y={129+i*68} textAnchor="end" fill="hsl(0,0%,50%)" fontSize="11">{item.words} {en?"words":"palabras"}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Trend: windows are getting bigger every year" : "Tendencia: las ventanas crecen cada año"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What Fits in Each Window?" : "¿Qué cabe en cada ventana?"}</text>
              {[
                { tokens: "4K", icon: "📄", es: "~3 páginas de texto", en: "~3 pages of text" },
                { tokens: "32K", icon: "📝", es: "Un ensayo largo o artículo", en: "A long essay or article" },
                { tokens: "128K", icon: "📖", es: "Un libro corto (~300 páginas)", en: "A short book (~300 pages)" },
                { tokens: "200K", icon: "📚", es: "Una novela completa", en: "A complete novel" },
                { tokens: "2M", icon: "🏛️", es: "~10 libros o un codebase entero", en: "~10 books or an entire codebase" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(200,70%,18%)" strokeWidth="1"/>
                  <rect x="110" y={102+i*68} width="80" height="36" rx="8" fill="hsl(200,70%,10%)" stroke="hsl(200,70%,30%)" strokeWidth="1"/>
                  <text x="150" y={126+i*68} textAnchor="middle" fill={c} fontSize="12" fontWeight="700">{item.tokens}</text>
                  <text x="210" y={126+i*68} fontSize="18">{item.icon}</text>
                  <text x="245" y={126+i*68} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Lost in the Middle" : "Perdido en el Medio"}</text>
              {/* Attention curve */}
              <rect x="100" y="100" width="600" height="200" rx="12" fill="hsl(0,0%,9%)" stroke="hsl(0,0%,18%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="150" y="130" fill={c} fontSize="12" fontWeight="600">{en ? "Attention Level" : "Nivel de Atención"}</text>
              {/* U-shaped curve */}
              <polyline points="150,170 200,180 250,220 300,250 350,260 400,265 450,260 500,250 550,220 600,180 650,170" fill="none" stroke={c} strokeWidth="2.5" opacity={animate?1:0} className="transition-opacity duration-1000"/>
              <text x="150" y="285" fill="hsl(140,60%,50%)" fontSize="11">{en?"Start":"Inicio"} ↑</text>
              <text x="400" y="285" textAnchor="middle" fill="hsl(0,60%,50%)" fontSize="11">↓ {en?"Middle":"Medio"}</text>
              <text x="650" y="285" textAnchor="end" fill="hsl(140,60%,50%)" fontSize="11">{en?"End":"Final"} ↑</text>

              {[
                { icon: "⚠️", es: "Información en el medio se puede perder", en: "Information in the middle can be lost" },
                { icon: "🔬", es: "Demostrado empíricamente (2023)", en: "Empirically demonstrated (2023)" },
                { icon: "💡", es: "Tip: pon lo importante al inicio o final", en: "Tip: put important info at start or end" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250+500}ms` }}>
                  <text x="140" y={345+i*45} fontSize="18">{item.icon}</text>
                  <text x="180" y={345+i*45} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Bigger ≠ Always Better" : "Más grande ≠ Siempre mejor"}</text>
              {[
                { icon: "💰", es: "Más tokens = más costo por request", en: "More tokens = more cost per request" },
                { icon: "🐌", es: "Ventanas grandes son más lentas", en: "Large windows are slower" },
                { icon: "📉", es: "La calidad decae con textos muy largos", en: "Quality degrades with very long texts" },
                { icon: "🧠", es: "Lost in the Middle empeora con más tokens", en: "Lost in the Middle worsens with more tokens" },
                { icon: "⚡", es: "A veces es mejor RAG que ventana enorme", en: "Sometimes RAG is better than a huge window" },
                { icon: "🎯", es: "El sweet spot depende del caso de uso", en: "The sweet spot depends on the use case" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={115+i*55} fontSize="18">{item.icon}</text>
                  <text x="180" y={115+i*55} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Extending Context" : "Extender el Contexto"}</text>
              {[
                { icon: "🔄", label: "RAG", es: "Solo enviar fragmentos relevantes", en: "Only send relevant chunks" },
                { icon: "📝", label: en?"Summarization":"Resumen", es: "Resumir historial viejo", en: "Summarize old history" },
                { icon: "🧬", label: "RoPE Scaling", es: "Extender ventana sin re-entrenar", en: "Extend window without retraining" },
                { icon: "🪟", label: en?"Sliding Window":"Ventana Deslizante", es: "Solo los últimos N tokens en atención completa", en: "Only last N tokens in full attention" },
                { icon: "💾", label: en?"Memory Systems":"Sistemas de Memoria", es: "Bases de datos externas como memoria", en: "External databases as memory" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={90+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(200,70%,18%)" strokeWidth="1"/>
                  <text x="130" y={122+i*68} fontSize="18">{item.icon}</text>
                  <text x="165" y={114+i*68} fill={c} fontSize="13" fontWeight="700">{item.label}</text>
                  <text x="165" y={133+i*68} fill="hsl(0,0%,60%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(200,70%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "🪟", es: "Límite de tokens procesables a la vez", en: "Token processing limit at once" },
                { icon: "📏", es: "De 4K (GPT-3.5, 2022) a 2M (Gemini 1.5 Pro, 2024)", en: "From 4K (GPT-3.5, 2022) to 2M (Gemini 1.5 Pro, 2024)" },
                { icon: "⚠️", es: "Lost in the Middle: atención en U", en: "Lost in the Middle: U-shaped attention" },
                { icon: "💡", es: "Info clave al inicio o final del prompt", en: "Key info at start or end of prompt" },
                { icon: "💰", es: "Más grande = más lento y caro", en: "Bigger = slower and more expensive" },
                { icon: "🔄", es: "RAG es a menudo mejor que ventana enorme", en: "RAG is often better than a huge window" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   5. SYSTEM 1
   ════════════════════════════════════════════ */
export function LearnSystem1() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(45,90%,55%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">System 1 ({en ? "Fast Thinking" : "Pensamiento Rápido"})</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "Models that respond by statistical intuition" : "Modelos que responden por intuición estadística"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is System 1?" : "¿Qué es System 1?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Daniel Kahneman: Thinking, Fast and Slow" : "Daniel Kahneman: Pensar, Rápido y Lento"}</text>
              {/* Lightning bolt */}
              <text x="400" y="180" textAnchor="middle" fontSize="60" opacity={animate?1:0} className="transition-opacity duration-500">⚡</text>
              <text x="400" y="220" textAnchor="middle" fill={c} fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "INSTANT RESPONSE" : "RESPUESTA INSTANTÁNEA"}</text>
              {[
                { icon: "🎯", es: "Predice el siguiente token más probable", en: "Predicts the most likely next token" },
                { icon: "🧠", es: "Como la intuición: rápido pero impreciso", en: "Like intuition: fast but imprecise" },
                { icon: "💬", es: "Ej.: GPT-4o o Claude 3.5 Sonnet (sin razonamiento)", en: "E.g. GPT-4o or Claude 3.5 Sonnet (no reasoning)" },
                { icon: "📊", es: "Basado en patrones estadísticos aprendidos", en: "Based on learned statistical patterns" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*200}ms` }}>
                  <text x="160" y={280+i*45} fontSize="18">{item.icon}</text>
                  <text x="200" y={280+i*45} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "How It Works" : "¿Cómo funciona?"}</text>
              {/* Pipeline */}
              {[
                { x: 130, icon: "📝", label: en?"Your prompt":"Tu prompt" },
                { x: 300, icon: "📊", label: en?"Probabilities":"Probabilidades" },
                { x: 470, icon: "🎲", label: en?"Choose token":"Elegir token" },
                { x: 640, icon: "✅", label: en?"Output":"Salida" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={item.x-55} y={100} width="110" height="70" rx="12" fill="hsl(45,90%,6%)" stroke="hsl(45,90%,30%)" strokeWidth="1.5"/>
                  <text x={item.x} y={130} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x={item.x} y={155} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="11">{item.label}</text>
                  {i < 3 && <line x1={item.x+58} y1={135} x2={item.x+110} y2={135} stroke="hsl(45,90%,30%)" strokeWidth="1.5"/>}
                </g>
              ))}

              {/* Token probabilities */}
              <text x="400" y="220" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">{en ? 'Input: "The cat sat on the..."' : 'Input: "El gato se sentó en la..."'}</text>
              {[
                { token: en?"mat":"alfombra", prob: "45%", w: 200 },
                { token: en?"floor":"silla", prob: "25%", w: 110 },
                { token: en?"chair":"mesa", prob: "15%", w: 65 },
                { token: en?"bed":"cama", prob: "8%", w: 35 },
                { token: "...", prob: "7%", w: 30 },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+4)*150}ms` }}>
                  <text x="140" y={265+i*38} fill="hsl(0,0%,70%)" fontSize="13">{item.token}</text>
                  <rect x="280" y={250+i*38} width={animate ? item.w : 0} height="22" rx="4" fill="hsl(45,90%,25%)" className="transition-all duration-800" style={{ transitionDelay: `${(i+4)*150+200}ms` }}/>
                  <text x={290+item.w+8} y={267+i*38} fill="hsl(45,90%,55%)" fontSize="12" fontWeight="600">{item.prob}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Strengths" : "Fortalezas"}</text>
              {[
                { icon: "⚡", es: "Respuesta en milisegundos por token", en: "Response in milliseconds per token" },
                { icon: "💰", es: "Barato computacionalmente", en: "Computationally cheap" },
                { icon: "📝", es: "Excelente para escritura y resumen", en: "Excellent for writing and summarization" },
                { icon: "🌍", es: "Traducción fluida y natural", en: "Fluent and natural translation" },
                { icon: "💬", es: "Conversación casual perfecta", en: "Perfect casual conversation" },
                { icon: "🔄", es: "Puede procesar muchos requests en paralelo", en: "Can process many requests in parallel" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x="100" y={90+i*58} width="600" height="44" rx="10" fill="hsl(140,60%,5%)" stroke="hsl(140,60%,20%)" strokeWidth="1"/>
                  <text x="135" y={118+i*58} fontSize="18">{item.icon}</text>
                  <text x="175" y={118+i*58} fill="hsl(0,0%,78%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Weaknesses" : "Debilidades"}</text>
              {[
                { icon: "❌", es: "Falla en matemáticas complejas", en: "Fails at complex math" },
                { icon: "❌", es: "No verifica su propio razonamiento", en: "Doesn't verify its own reasoning" },
                { icon: "❌", es: "'Alucina' con confianza cuando no sabe", en: "'Hallucinates' confidently when it doesn't know" },
                { icon: "❌", es: "Pobre en lógica multi-paso", en: "Poor at multi-step logic" },
                { icon: "❌", es: "No puede 'pensar más' si le das más tiempo", en: "Can't 'think harder' given more time" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={100+i*68} width="600" height="52" rx="12" fill="hsl(0,50%,6%)" stroke="hsl(0,50%,20%)" strokeWidth="1"/>
                  <text x="135" y={132+i*68} fontSize="18">{item.icon}</text>
                  <text x="175" y={132+i*68} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "This is why System 2 models were created" : "Por eso se crearon los modelos System 2"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Hallucination Problem" : "El Problema de la Alucinación"}</text>
              <rect x="100" y="100" width="600" height="120" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="130" y="130" fill="hsl(0,0%,60%)" fontSize="13">👤 {en ? '"Who invented the telephone?"' : '"¿Quién inventó el teléfono?"'}</text>
              <text x="130" y="160" fill="hsl(45,90%,55%)" fontSize="13">🤖 "{en ? 'Alexander Graham Bell in 1876' : 'Alexander Graham Bell en 1876'}" ✅</text>
              <text x="130" y="190" fill="hsl(0,0%,45%)" fontSize="11">{en ? "Correct! Pattern matches training data" : "¡Correcto! El patrón coincide con los datos"}</text>

              <rect x="100" y="250" width="600" height="120" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="130" y="280" fill="hsl(0,0%,60%)" fontSize="13">👤 {en ? '"What happened on March 15, 2027?"' : '"¿Qué pasó el 15 de marzo de 2027?"'}</text>
              <text x="130" y="310" fill="hsl(0,50%,55%)" fontSize="13">🤖 "{en ? 'The Global Summit on...' : 'La Cumbre Global de...'}" ❌</text>
              <text x="130" y="340" fill="hsl(0,0%,45%)" fontSize="11">{en ? "HALLUCINATION: invents plausible-sounding facts" : "ALUCINACIÓN: inventa hechos que suenan plausibles"}</text>

              <text x="400" y="420" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "It doesn't 'know' — it predicts the next likely token" : "No 'sabe' — predice el siguiente token probable"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "When to Use System 1" : "Cuándo usar System 1"}</text>
              {[
                { icon: "✅", task: en?"Summarize a document":"Resumir un documento", reason: en?"Pattern matching":"Coincidencia de patrones" },
                { icon: "✅", task: en?"Translate text":"Traducir texto", reason: en?"Learned patterns":"Patrones aprendidos" },
                { icon: "✅", task: en?"Write marketing copy":"Escribir copy de marketing", reason: en?"Creative language":"Lenguaje creativo" },
                { icon: "✅", task: en?"Simple Q&A":"Preguntas simples", reason: en?"Factual recall":"Recuperación factual" },
                { icon: "⚠️", task: en?"Complex math":"Matemáticas complejas", reason: en?"Use System 2":"Usar System 2" },
                { icon: "⚠️", task: en?"Multi-step reasoning":"Razonamiento multi-paso", reason: en?"Use System 2":"Usar System 2" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x="100" y={90+i*58} width="600" height="44" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="130" y={118+i*58} fontSize="16">{item.icon}</text>
                  <text x="165" y={118+i*58} fill="hsl(0,0%,80%)" fontSize="14">{item.task}</text>
                  <text x="680" y={118+i*58} textAnchor="end" fill="hsl(0,0%,50%)" fontSize="11">{item.reason}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(45,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "⚡", es: "Respuesta instantánea por predicción de tokens", en: "Instant response via token prediction" },
                { icon: "🎯", es: "Basado en intuición estadística", en: "Based on statistical intuition" },
                { icon: "✅", es: "Ideal para escritura, traducción, resumen", en: "Ideal for writing, translation, summarization" },
                { icon: "❌", es: "Falla en razonamiento complejo y matemáticas", en: "Fails at complex reasoning and math" },
                { icon: "🤥", es: "Puede alucinar con confianza", en: "Can hallucinate confidently" },
                { icon: "💡", es: "Rápido y barato, pero no piensa", en: "Fast and cheap, but doesn't think" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   6. SYSTEM 2
   ════════════════════════════════════════════ */
export function LearnSystem2() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(260,60%,60%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">System 2 ({en ? "Slow Thinking" : "Pensamiento Lento"})</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "Models that pause to think before responding" : "Modelos que pausan para pensar antes de responder"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "What is System 2?" : "¿Qué es System 2?"}</text>
              <text x="400" y="160" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-500">🧠</text>
              <text x="400" y="200" textAnchor="middle" fill={c} fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "THINK BEFORE RESPONDING" : "PENSAR ANTES DE RESPONDER"}</text>
              {[
                { icon: "⏱️", es: "Tarda más pero es mucho más preciso", en: "Takes longer but is much more precise" },
                { icon: "🔍", es: "Verifica su propio razonamiento paso a paso", en: "Verifies its own reasoning step by step" },
                { icon: "💭", es: "o1, o3, DeepSeek R1, Claude con thinking", en: "o1, o3, DeepSeek R1, Claude with thinking" },
                { icon: "📈", es: "Mejor en matemáticas, lógica, programación", en: "Better at math, logic, programming" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*200}ms` }}>
                  <text x="160" y={260+i*48} fontSize="18">{item.icon}</text>
                  <text x="200" y={260+i*48} fill="hsl(0,0%,70%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "How It Works" : "¿Cómo funciona?"}</text>
              {[
                { num: "1", es: "Recibe tu pregunta", en: "Receives your question", icon: "📝" },
                { num: "2", es: "Genera cadena de pensamiento interna", en: "Generates internal chain of thought", icon: "💭" },
                { num: "3", es: "Explora múltiples caminos de solución", en: "Explores multiple solution paths", icon: "🌳" },
                { num: "4", es: "Se corrige a sí mismo", en: "Self-corrects", icon: "🔄" },
                { num: "5", es: "Muestra solo la respuesta final refinada", en: "Shows only the refined final answer", icon: "✅" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="100" y={95+i*68} width="600" height="52" rx="12" fill="hsl(260,60%,6%)" stroke="hsl(260,60%,25%)" strokeWidth="1.5"/>
                  <circle cx="140" cy={121+i*68} r="16" fill="hsl(260,60%,15%)" stroke={c} strokeWidth="1.5"/>
                  <text x="140" y={126+i*68} textAnchor="middle" fill={c} fontSize="13" fontWeight="bold">{item.num}</text>
                  <text x="175" y={121+i*68} fontSize="16">{item.icon}</text>
                  <text x="205" y={125+i*68} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Uses many more tokens (and costs more)" : "Usa muchos más tokens (y cuesta más)"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">System 1 vs System 2</text>
              <rect x="50" y="90" width="330" height="300" rx="16" fill="hsl(45,90%,4%)" stroke="hsl(45,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="215" y="125" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="17" fontWeight="bold">⚡ System 1</text>
              {[
                { es: "Rápido (segundos)", en: "Fast (seconds)" },
                { es: "Barato (pocos tokens)", en: "Cheap (few tokens)" },
                { es: "Intuitivo", en: "Intuitive" },
                { es: "Ideal: escritura, chat", en: "Ideal: writing, chat" },
              ].map((item, i) => (
                <text key={i} x="105" y={165+i*40} fill="hsl(0,0%,65%)" fontSize="13">{en ? item.en : item.es}</text>
              ))}

              <rect x="420" y="90" width="330" height="300" rx="16" fill="hsl(260,60%,4%)" stroke="hsl(260,60%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="585" y="125" textAnchor="middle" fill={c} fontSize="17" fontWeight="bold">🧠 System 2</text>
              {[
                { es: "Lento (segundos a minutos)", en: "Slow (seconds to minutes)" },
                { es: "Caro (muchos tokens extra)", en: "Expensive (many extra tokens)" },
                { es: "Razonado", en: "Reasoned" },
                { es: "Ideal: math, código", en: "Ideal: math, code" },
              ].map((item, i) => (
                <text key={i} x="475" y={165+i*40} fill="hsl(0,0%,65%)" fontSize="13">{en ? item.en : item.es}</text>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "The future: models that choose when to think deeply" : "El futuro: modelos que eligen cuándo pensar profundo"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Reasoning Models" : "Modelos de Razonamiento"}</text>
              {[
                { name: "o1 (OpenAI)", date: "Sep 2024", es: "Primer reasoning model comercial", en: "First commercial reasoning model", color: "hsl(140,60%,45%)" },
                { name: "o3 (OpenAI)", date: "2025", es: "Sucesor mejorado de o1", en: "Improved successor to o1", color: "hsl(140,60%,50%)" },
                { name: "DeepSeek R1", date: "Jan 2025", es: "Open weights, MoE + reasoning", en: "Open weights, MoE + reasoning", color: "hsl(0,0%,55%)" },
                { name: "Claude 3.7 Sonnet", date: "Feb 2025", es: "Pensamiento extendido opcional", en: "Optional extended thinking", color: "hsl(270,60%,50%)" },
                { name: "Gemini 2.0 Flash Thinking", date: "Dec 2024", es: "Razonamiento rápido de Google", en: "Google's fast reasoning", color: "hsl(210,70%,50%)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="80" y={90+i*68} width="640" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="120" y={120+i*68} fill={item.color} fontSize="14" fontWeight="700">{item.name}</text>
                  <text x="370" y={120+i*68} fill="hsl(0,0%,50%)" fontSize="11">{item.date}</text>
                  <text x="450" y={120+i*68} fill="hsl(0,0%,65%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Thinking Tokens" : "Tokens de Pensamiento"}</text>
              <rect x="100" y="100" width="600" height="150" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(260,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="130" y="130" fill="hsl(0,0%,60%)" fontSize="13">👤 "{en ? 'Solve: 127 × 83' : 'Resuelve: 127 × 83'}"</text>
              <text x="130" y="165" fill="hsl(260,60%,50%)" fontSize="12" fontStyle="italic">💭 {en ? '"Let me break this down: 127×80=10,160, 127×3=381..."' : '"Voy a desglosar: 127×80=10,160, 127×3=381..."'}</text>
              <text x="130" y="190" fill="hsl(0,0%,45%)" fontSize="10">{en ? "(hidden thinking — 500+ tokens)" : "(pensamiento oculto — 500+ tokens)"}</text>
              <text x="130" y="225" fill="hsl(140,60%,50%)" fontSize="13">🤖 "10,541 ✅"</text>

              {[
                { icon: "💭", es: "Puede usar muchas veces más tokens internamente", en: "It can use many times more tokens internally" },
                { icon: "💰", es: "Esos tokens ocultos TAMBIÉN cuestan dinero", en: "Those hidden tokens ALSO cost money" },
                { icon: "⏱️", es: "Por eso tarda más: está 'pensando'", en: "That's why it takes longer: it's 'thinking'" },
                { icon: "📈", es: "Más pensamiento = mejor respuesta (generalmente)", en: "More thinking = better answer (usually)" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200+500}ms` }}>
                  <text x="140" y={295+i*42} fontSize="16">{item.icon}</text>
                  <text x="175" y={295+i*42} fill="hsl(0,0%,70%)" fontSize="13">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Test-Time Compute" : "Cómputo en Tiempo de Inferencia"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The revolutionary idea behind System 2" : "La idea revolucionaria detrás de System 2"}</text>
              {[
                { icon: "💡", es: "Idea clave: usar más cómputo AL RESPONDER, no al entrenar", en: "Key idea: use more compute WHEN ANSWERING, not when training" },
                { icon: "📈", es: "Más tiempo pensando = mejor respuesta", en: "More time thinking = better answer" },
                { icon: "🔄", es: "Escala horizontalmente: no necesitas modelo más grande", en: "Scales horizontally: don't need a bigger model" },
                { icon: "💰", es: "Puedes gastar más solo en preguntas difíciles", en: "You can spend more only on hard questions" },
                { icon: "🔮", es: "El futuro: modelos que adaptan esfuerzo por pregunta", en: "The future: models that adapt effort per question" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={100+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(260,60%,15%)" strokeWidth="1"/>
                  <text x="130" y={132+i*68} fontSize="18">{item.icon}</text>
                  <text x="165" y={132+i*68} fill="hsl(0,0%,75%)" fontSize="13">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(260,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "🧠", es: "Modelos que piensan antes de responder", en: "Models that think before responding" },
                { icon: "⏱️", es: "Más lentos pero mucho más precisos", en: "Slower but much more precise" },
                { icon: "🔍", es: "Auto-verifican su razonamiento", en: "Self-verify their reasoning" },
                { icon: "💭", es: "Usan tokens ocultos de pensamiento", en: "Use hidden thinking tokens" },
                { icon: "💰", es: "Más caros (más tokens = más costo)", en: "More expensive (more tokens = more cost)" },
                { icon: "🔮", es: "Test-time compute: el nuevo paradigma", en: "Test-time compute: the new paradigm" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}

/* ════════════════════════════════════════════
   7. CHAIN OF THOUGHT
   ════════════════════════════════════════════ */
export function LearnCoT() {
  const { step, animate, en, nav } = useLesson(7);
  const c = "hsl(170,60%,50%)";
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Chain of Thought (CoT)</h2>
        <p className="text-muted-foreground text-lg md:text-xl">{en ? "Reasoning step by step" : "Razonar paso a paso"}</p>
      </div>
      <div className="lesson-canvas">
        <svg viewBox="0 0 800 500" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "The Key Insight" : "La Idea Clave"}</text>

              <rect x="80" y="100" width="640" height="130" rx="14" fill="hsl(0,50%,6%)" stroke="hsl(0,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="115" y="130" fill="hsl(0,50%,55%)" fontSize="14" fontWeight="600">❌ {en ? "Without CoT" : "Sin CoT"}</text>
              <text x="115" y="160" fill="hsl(0,0%,60%)" fontSize="13">👤 "{en ? 'What is 15 × 27?' : '¿Cuánto es 15 × 27?'}"</text>
              <text x="115" y="190" fill="hsl(0,50%,55%)" fontSize="13">🤖 "385" ← {en ? "WRONG" : "INCORRECTO"}</text>

              <rect x="80" y="260" width="640" height="160" rx="14" fill="hsl(170,60%,4%)" stroke="hsl(170,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700"/>
              <text x="115" y="290" fill={c} fontSize="14" fontWeight="600">✅ {en ? "With CoT" : "Con CoT"}</text>
              <text x="115" y="320" fill="hsl(0,0%,60%)" fontSize="13">👤 "{en ? 'What is 15 × 27? Think step by step.' : '¿Cuánto es 15 × 27? Piensa paso a paso.'}"</text>
              <text x="115" y="350" fill="hsl(0,0%,55%)" fontSize="12" fontStyle="italic">🤖 "15×20 = 300, 15×7 = 105, 300+105 = ..."</text>
              <text x="115" y="380" fill={c} fontSize="13" fontWeight="600">🤖 "405" ← {en ? "CORRECT" : "CORRECTO"} ✓</text>

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "Forcing intermediate steps dramatically reduces errors" : "Forzar pasos intermedios reduce dramáticamente los errores"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Why Does It Work?" : "¿Por qué funciona?"}</text>
              {[
                { icon: "🧠", es: "Los LLMs fueron entrenados con texto paso a paso", en: "LLMs were trained on step-by-step text" },
                { icon: "📝", es: "Al generar pasos, cada uno es un 'prompt' para el siguiente", en: "Each step generates context for the next one" },
                { icon: "🔗", es: "Cada token generado condiciona los siguientes", en: "Each generated token conditions the next ones" },
                { icon: "🎯", es: "Descomponer = sub-problemas más simples", en: "Decomposing = simpler sub-problems" },
                { icon: "🔍", es: "Permite detectar y corregir errores intermedios", en: "Allows detecting and correcting intermediate errors" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={100+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(170,60%,15%)" strokeWidth="1"/>
                  <text x="135" y={132+i*68} fontSize="18">{item.icon}</text>
                  <text x="175" y={132+i*68} fill="hsl(0,0%,75%)" fontSize="14">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Types of CoT" : "Tipos de CoT"}</text>
              {[
                { label: "Zero-shot CoT", es: 'Solo dices "piensa paso a paso"', en: 'Just say "think step by step"', icon: "🎯" },
                { label: "Few-shot CoT", es: "Das ejemplos de razonamiento", en: "Give reasoning examples", icon: "📚" },
                { label: en?"Visible CoT":"CoT Visible", es: "Puedes ver los pasos (ChatGPT)", en: "You can see the steps (ChatGPT)", icon: "👁️" },
                { label: en?"Hidden CoT":"CoT Oculto", es: "El modelo piensa internamente (o1)", en: "Model thinks internally (o1)", icon: "🙈" },
                { label: "Tree of Thought", es: "Explora múltiples caminos", en: "Explores multiple paths", icon: "🌳" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="100" y={95+i*68} width="600" height="52" rx="12" fill="hsl(0,0%,10%)" stroke="hsl(170,60%,20%)" strokeWidth="1.5"/>
                  <text x="130" y={127+i*68} fontSize="18">{item.icon}</text>
                  <text x="165" y={118+i*68} fill={c} fontSize="14" fontWeight="700">{item.label}</text>
                  <text x="165" y={136+i*68} fill="hsl(0,0%,60%)" fontSize="12">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">Tree of Thought</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Explore multiple reasoning paths" : "Explorar múltiples caminos de razonamiento"}</text>
              
              {/* Tree visualization */}
              <circle cx="400" cy="135" r="38" fill="hsl(170,60%,10%)" stroke={c} strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500"/>
              <text x="400" y="140" textAnchor="middle" fill={c} fontSize="12" fontWeight="bold">{en?"Problem":"Problema"}</text>
              
              {[
                { x: 180, y: 240, label: en?"Path A":"Camino A", good: false },
                { x: 400, y: 240, label: en?"Path B":"Camino B", good: true },
                { x: 620, y: 240, label: en?"Path C":"Camino C", good: false },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*300}ms` }}>
                  <line x1="400" y1="173" x2={item.x} y2={item.y-36} stroke={item.good ? c : "hsl(0,0%,25%)"} strokeWidth={item.good ? 2 : 1}/>
                  <circle cx={item.x} cy={item.y} r="36" fill={item.good ? "hsl(170,60%,10%)" : "hsl(0,0%,12%)"} stroke={item.good ? c : "hsl(0,0%,25%)"} strokeWidth="1.5"/>
                  <text x={item.x} y={item.y+5} textAnchor="middle" fill={item.good ? c : "hsl(0,0%,40%)"} fontSize="12" fontWeight="600">{item.label}</text>
                  {!item.good && <text x={item.x} y={item.y+58} textAnchor="middle" fill="hsl(0,50%,50%)" fontSize="14">✗</text>}
                </g>
              ))}
              
              <circle cx="400" cy="350" r="40" fill="hsl(140,60%,10%)" stroke="hsl(140,60%,45%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}/>
              <text x="400" y="355" textAnchor="middle" fill="hsl(140,60%,50%)" fontSize="12" fontWeight="bold">✓ {en?"Answer":"Respuesta"}</text>
              <line x1="400" y1="276" x2="400" y2="310" stroke={c} strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}/>

              <text x="400" y="425" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "Evaluates and prunes bad paths automatically" : "Evalúa y poda caminos malos automáticamente"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Impact on Performance" : "Impacto en Rendimiento"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">{en ? "PaLM 540B, Wei et al. (2022) — percentage points" : "PaLM 540B, Wei et al. (2022) — puntos porcentuales"}</text>
              {[
                { task: en?"GSM8K (math)":"GSM8K (matemáticas)", without: "17.9%", with: "56.9%", delta: "+39" },
                { task: en?"MAWPS (math)":"MAWPS (matemáticas)", without: "79.2%", with: "93.3%", delta: "+14" },
                { task: "SVAMP", without: "69.4%", with: "79.0%", delta: "+10" },
                { task: en?"StrategyQA (reasoning)":"StrategyQA (razonamiento)", without: "68.6%", with: "77.8%", delta: "+9" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={100+i*82} width="640" height="65" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(0,0%,18%)" strokeWidth="1"/>
                  <text x="120" y={130+i*82} fill="hsl(0,0%,80%)" fontSize="14" fontWeight="600">{item.task}</text>
                  <text x="350" y={125+i*82} fill="hsl(0,50%,50%)" fontSize="12">{en?"Without":"Sin"} CoT: {item.without}</text>
                  <text x="350" y={150+i*82} fill={c} fontSize="12">{en?"With":"Con"} CoT: {item.with}</text>
                  <rect x="600" y={115+i*82} width="80" height="30" rx="8" fill="hsl(170,60%,10%)" stroke={c} strokeWidth="1"/>
                  <text x="640" y={136+i*82} textAnchor="middle" fill={c} fontSize="14" fontWeight="bold">{item.delta}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Practical Tips" : "Tips Prácticos"}</text>
              {[
                { icon: "💬", es: 'Añadir "piensa paso a paso" al prompt', en: 'Add "think step by step" to your prompt' },
                { icon: "📋", es: "Pedir formato: 1) Analiza, 2) Razona, 3) Responde", en: "Ask format: 1) Analyze, 2) Reason, 3) Answer" },
                { icon: "🧮", es: "Para math: siempre pedir que muestre el trabajo", en: "For math: always ask to show work" },
                { icon: "🔄", es: "Si falla: usar \"verifica tu respuesta\"", en: 'If fails: use "verify your answer"' },
                { icon: "⚡", es: "No todos los problemas necesitan CoT", en: "Not all problems need CoT" },
                { icon: "💡", es: "CoT + System 2 = combo más poderoso", en: "CoT + System 2 = most powerful combo" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x="100" y={90+i*58} width="600" height="44" rx="10" fill="hsl(0,0%,10%)" stroke="hsl(170,60%,15%)" strokeWidth="1"/>
                  <text x="130" y={118+i*58} fontSize="16">{item.icon}</text>
                  <text x="165" y={118+i*58} fill="hsl(0,0%,75%)" fontSize="13">{en ? item.en : item.es}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill={c} fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(170,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500"/>
              {[
                { icon: "🔗", es: "Razonar paso a paso mejora la precisión", en: "Reasoning step by step improves accuracy" },
                { icon: "📝", es: "El modelo escribe sus pasos lógicos", en: "The model writes its logical steps" },
                { icon: "💬", es: 'Tip: "piensa paso a paso" en tu prompt', en: 'Tip: "think step by step" in your prompt' },
                { icon: "🌳", es: "Tree of Thought: explorar múltiples caminos", en: "Tree of Thought: explore multiple paths" },
                { icon: "📈", es: "Hasta ~3x de aciertos en matemáticas (GSM8K)", en: "Up to ~3x accuracy on math (GSM8K)" },
                { icon: "🧮", es: "Esencial para matemáticas, lógica y código", en: "Essential for math, logic, and code" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <text x="155" y={130+i*48} fontSize="22">{item.icon}</text>
                  <text x="195" y={130+i*48} fill="hsl(0,0%,85%)" fontSize="15">{en ? item.en : item.es}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill={c} fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
            </g>
          )}
        </svg>
      </div>
      {nav}
    </div>
  );
}
