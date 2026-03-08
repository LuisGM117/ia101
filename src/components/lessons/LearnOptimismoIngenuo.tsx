import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnOptimismoIngenuo() {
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

  const accent = "hsl(45,90%,55%)";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Naïve Optimism" : "Optimismo Ingenuo"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "They believed they could solve AI in one summer" : "Creían que en un verano resolverían la IA"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="oi-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(45,15%,8%)" />
              <stop offset="100%" stopColor="hsl(45,10%,4%)" />
            </linearGradient>
            <linearGradient id="oi-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(45,90%,55%)" />
              <stop offset="100%" stopColor="hsl(35,80%,45%)" />
            </linearGradient>
            <filter id="oi-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#oi-bg)" />

          {/* Step 0: The Bold Claim */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "The Bold Claim" : "La Promesa Audaz"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "What the Dartmouth proposal actually said" : "Lo que realmente decía la propuesta de Dartmouth"}
              </text>

              {/* Sun animation */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-1000" style={{ transitionDelay: "200ms" }}>
                <circle cx="400" cy="160" r="50" fill="hsl(45,80%,15%)" stroke="hsl(45,90%,45%)" strokeWidth="2" />
                <text x="400" y="155" textAnchor="middle" fontSize="45">☀️</text>
                <text x="400" y="185" textAnchor="middle" fill="hsl(45,90%,60%)" fontSize="10" fontWeight="600">
                  {en ? "SUMMER 1956" : "VERANO 1956"}
                </text>
              </g>

              {/* The quote */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="120" y="230" width="560" height="100" rx="16" fill="hsl(45,40%,6%)" stroke="hsl(45,70%,30%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="140" y="260" fill="hsl(45,80%,70%)" fontSize="30" fontWeight="bold">"</text>
                <text x="400" y="265" textAnchor="middle" fill="hsl(45,80%,70%)" fontSize="12" fontWeight="600" fontStyle="italic">
                  {en
                    ? "We propose that a 2-month, 10-person study of artificial intelligence"
                    : "Proponemos que un estudio de 2 meses, con 10 personas, sobre inteligencia artificial"}
                </text>
                <text x="400" y="288" textAnchor="middle" fill="hsl(45,80%,70%)" fontSize="12" fontWeight="600" fontStyle="italic">
                  {en
                    ? "be carried out... a significant advance can be made"
                    : "sea llevado a cabo... se puede lograr un avance significativo"}
                </text>
                <text x="640" y="315" fill="hsl(45,80%,70%)" fontSize="30" fontWeight="bold">"</text>
              </g>

              {/* The implication */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <text x="400" y="380" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14">
                  {en ? "They genuinely believed 10 people and 8 weeks could crack intelligence" : "Genuinamente creían que 10 personas y 8 semanas podían descifrar la inteligencia"}
                </text>
              </g>

              {/* Spoiler */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1400ms" }}>
                <rect x="230" y="420" width="340" height="40" rx="20" fill="hsl(0,40%,10%)" stroke="hsl(0,50%,30%)" strokeWidth="1" />
                <text x="400" y="445" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="12" fontWeight="600">
                  ⏳ {en ? "Spoiler: 70+ years later, still working on it" : "Spoiler: 70+ años después, aún trabajamos en ello"}
                </text>
              </g>
            </g>
          )}

          {/* Step 1: The Bold Predictions */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "Bold Predictions" : "Predicciones Audaces"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "What the pioneers promised would happen" : "Lo que los pioneros prometieron que pasaría"}
              </text>

              {(en ? [
                { year: "1957", who: "Herbert Simon", quote: '"AI will beat humans at chess within 10 years"', real: "Took 40 years (Deep Blue, 1997)", color: "hsl(200,60%,40%)" },
                { year: "1965", who: "Herbert Simon", quote: '"Machines will be capable of doing any work a man can do within 20 years"', real: "Still not achieved in 2024", color: "hsl(280,50%,40%)" },
                { year: "1967", who: "Marvin Minsky", quote: '"Within a generation, the problem of AI will be substantially solved"', real: "Multiple AI winters followed", color: "hsl(0,50%,42%)" },
                { year: "1970", who: "Marvin Minsky", quote: '"In 3 to 8 years we will have a machine with general intelligence"', real: "AGI still doesn't exist", color: "hsl(45,70%,42%)" },
              ] : [
                { year: "1957", who: "Herbert Simon", quote: '"La IA vencerá a humanos en ajedrez en 10 años"', real: "Tomó 40 años (Deep Blue, 1997)", color: "hsl(200,60%,40%)" },
                { year: "1965", who: "Herbert Simon", quote: '"Las máquinas podrán hacer cualquier trabajo humano en 20 años"', real: "Aún no se ha logrado en 2024", color: "hsl(280,50%,40%)" },
                { year: "1967", who: "Marvin Minsky", quote: '"En una generación, el problema de la IA estará sustancialmente resuelto"', real: "Siguieron múltiples inviernos de IA", color: "hsl(0,50%,42%)" },
                { year: "1970", who: "Marvin Minsky", quote: '"En 3 a 8 años tendremos una máquina con inteligencia general"', real: "La AGI aún no existe", color: "hsl(45,70%,42%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="80" y={95 + i * 100} width="640" height="82" rx="14" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="110" y={122 + i * 100} fill={item.color} fontSize="13" fontWeight="700">{item.year}</text>
                  <text x="170" y={122 + i * 100} fill="hsl(0,0%,75%)" fontSize="11" fontWeight="600">{item.who}:</text>
                  <text x="110" y={143 + i * 100} fill="hsl(150,50%,55%)" fontSize="11" fontStyle="italic">{item.quote}</text>
                  <text x="110" y={163 + i * 100} fill="hsl(0,50%,55%)" fontSize="11">❌ {item.real}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 2: Expectation vs Reality Graph */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "Expectation vs. Reality" : "Expectativa vs. Realidad"}
              </text>

              {/* Axes */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <line x1="120" y1="420" x2="700" y2="420" stroke="hsl(0,0%,25%)" strokeWidth="2" />
                <line x1="120" y1="100" x2="120" y2="420" stroke="hsl(0,0%,25%)" strokeWidth="2" />
                <text x="60" y="260" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11" transform="rotate(-90,60,260)">
                  {en ? "AI Capability" : "Capacidad de IA"}
                </text>
                <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "Time" : "Tiempo"}</text>
                {["1956", "1970", "1985", "2000", "2015", "2024"].map((y, i) => (
                  <text key={i} x={140 + i * 100} y="440" textAnchor="middle" fill="hsl(0,0%,35%)" fontSize="9">{y}</text>
                ))}
              </g>

              {/* Expected line (linear upward) */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-1000" style={{ transitionDelay: "400ms" }}>
                <line x1="140" y1="380" x2="640" y2="120" stroke="hsl(150,60%,45%)" strokeWidth="2.5" strokeDasharray="6 4" />
                <text x="650" y="120" fill="hsl(150,60%,55%)" fontSize="11" fontWeight="600">{en ? "Expected" : "Esperado"}</text>
              </g>

              {/* Actual line (bumpy, slow) */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-1000" style={{ transitionDelay: "800ms" }}>
                <path d="M 140 380 Q 200 360 240 370 Q 300 385 340 390 Q 380 395 420 380 Q 460 360 500 350 Q 540 320 580 270 Q 620 180 640 130" fill="none" stroke="hsl(0,60%,50%)" strokeWidth="2.5" />
                <text x="650" y="135" fill="hsl(0,60%,55%)" fontSize="11" fontWeight="600">{en ? "Actual" : "Real"}</text>
              </g>

              {/* AI Winters markers */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1200ms" }}>
                <rect x="220" y="365" width="80" height="25" rx="6" fill="hsl(200,40%,15%)" stroke="hsl(200,50%,30%)" strokeWidth="1" />
                <text x="260" y="382" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="8" fontWeight="600">{en ? "1st Winter" : "1er Invierno"}</text>
                <rect x="350" y="378" width="80" height="25" rx="6" fill="hsl(200,40%,15%)" stroke="hsl(200,50%,30%)" strokeWidth="1" />
                <text x="390" y="395" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="8" fontWeight="600">{en ? "2nd Winter" : "2do Invierno"}</text>
              </g>

              {/* Gap label */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1500ms" }}>
                <text x="400" y="490" textAnchor="middle" fill="hsl(45,80%,55%)" fontSize="13" fontWeight="600">
                  {en ? "The gap between promise and reality defined AI's early decades" : "La brecha entre promesa y realidad definió las primeras décadas de la IA"}
                </text>
              </g>
            </g>
          )}

          {/* Step 3: Why Were They Wrong? */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "Why Were They Wrong?" : "¿Por Qué Se Equivocaron?"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Four critical things they underestimated" : "Cuatro cosas críticas que subestimaron"}
              </text>

              {(en ? [
                { icon: "💻", title: "Hardware Power", desc: "Computers in 1956 had less power than a modern calculator", detail: "Moore's Law hadn't even been formulated yet (1965)", color: "hsl(200,60%,40%)" },
                { icon: "📊", title: "Data Availability", desc: "No internet, no digital data — everything was analog", detail: "Big Data wouldn't exist for another 50 years", color: "hsl(150,50%,35%)" },
                { icon: "🧮", title: "Algorithm Maturity", desc: "Neural networks existed in theory but couldn't be trained", detail: "Backpropagation wasn't practical until the 1980s", color: "hsl(280,50%,40%)" },
                { icon: "🧠", title: "Complexity of Intelligence", desc: "They thought intelligence was a \"simple\" problem to formalize", detail: 'Even "common sense" remains unsolved today', color: "hsl(0,55%,42%)" },
              ] : [
                { icon: "💻", title: "Poder del Hardware", desc: "Las computadoras de 1956 tenían menos poder que una calculadora moderna", detail: "La Ley de Moore ni siquiera se había formulado (1965)", color: "hsl(200,60%,40%)" },
                { icon: "📊", title: "Disponibilidad de Datos", desc: "No había internet, ni datos digitales — todo era analógico", detail: "El Big Data no existiría por otros 50 años", color: "hsl(150,50%,35%)" },
                { icon: "🧮", title: "Madurez de Algoritmos", desc: "Las redes neuronales existían en teoría pero no se podían entrenar", detail: "El backpropagation no fue práctico hasta los años 80", color: "hsl(280,50%,40%)" },
                { icon: "🧠", title: "Complejidad de la Inteligencia", desc: 'Pensaron que la inteligencia era un problema "simple" de formalizar', detail: 'Incluso el "sentido común" sigue sin resolverse hoy', color: "hsl(0,55%,42%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="80" y={100 + i * 100} width="640" height="82" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="130" cy={135 + i * 100} r="24" fill={item.color} opacity="0.12" />
                  <text x="130" y={142 + i * 100} textAnchor="middle" fontSize="26">{item.icon}</text>
                  <text x="175" y={125 + i * 100} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="175" y={147 + i * 100} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x="175" y={167 + i * 100} fill="hsl(0,0%,40%)" fontSize="10" fontStyle="italic">{item.detail}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 4: The Consequences */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "The Consequences" : "Las Consecuencias"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Overpromising led to a destructive cycle" : "Prometer de más llevó a un ciclo destructivo"}
              </text>

              {/* Cycle visualization */}
              {(en ? [
                { x: 400, y: 140, icon: "📢", label: "Hype", desc: "Bold predictions attract attention", color: "hsl(150,60%,40%)" },
                { x: 620, y: 250, icon: "💰", label: "Funding", desc: "Governments and companies invest heavily", color: "hsl(45,80%,45%)" },
                { x: 530, y: 400, icon: "😞", label: "Disappointment", desc: "Results fall short of promises", color: "hsl(0,55%,45%)" },
                { x: 270, y: 400, icon: "❄️", label: "AI Winter", desc: "Funding dries up, research stalls", color: "hsl(200,60%,45%)" },
                { x: 180, y: 250, icon: "🔄", label: "Revival", desc: "New breakthroughs reignite hope", color: "hsl(280,50%,45%)" },
              ] : [
                { x: 400, y: 140, icon: "📢", label: "Hype", desc: "Predicciones audaces atraen atención", color: "hsl(150,60%,40%)" },
                { x: 620, y: 250, icon: "💰", label: "Financiamiento", desc: "Gobiernos y empresas invierten fuerte", color: "hsl(45,80%,45%)" },
                { x: 530, y: 400, icon: "😞", label: "Decepción", desc: "Los resultados no cumplen las promesas", color: "hsl(0,55%,45%)" },
                { x: 270, y: 400, icon: "❄️", label: "Invierno IA", desc: "Se secan los fondos, se frena la investigación", color: "hsl(200,60%,45%)" },
                { x: 180, y: 250, icon: "🔄", label: "Renacimiento", desc: "Nuevos avances reavivan la esperanza", color: "hsl(280,50%,45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 300}ms` }}>
                  <circle cx={item.x} cy={item.y} r="35" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.y - 5} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x={item.x} y={item.y + 15} textAnchor="middle" fill={item.color} fontSize="9" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y + 50} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9.5">{item.desc}</text>
                </g>
              ))}

              {/* Connecting arrows (simplified) */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: "1500ms" }}>
                <path d="M 435 155 Q 540 180 595 225" fill="none" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 630 285 Q 600 340 550 380" fill="none" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 490 410 Q 400 420 310 410" fill="none" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 240 385 Q 200 340 185 290" fill="none" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d="M 205 225 Q 270 170 365 145" fill="none" stroke="hsl(0,0%,25%)" strokeWidth="1.5" strokeDasharray="4 3" />
              </g>

              <text x="400" y="490" textAnchor="middle" fill="hsl(45,80%,55%)" fontSize="12" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: "1800ms" }}>
                {en ? "This cycle repeated multiple times in AI's history" : "Este ciclo se repitió múltiples veces en la historia de la IA"}
              </text>
            </g>
          )}

          {/* Step 5: The Lesson for Today */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "The Lesson for Today" : "La Lección para Hoy"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Are we repeating history with modern AI?" : "¿Estamos repitiendo la historia con la IA moderna?"}
              </text>

              {/* Then vs Now */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="95" width="320" height="260" rx="16" fill="hsl(0,20%,6%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" />
                <rect x="55" y="95" width="320" height="38" rx="16" fill="hsl(0,30%,10%)" />
                <text x="215" y="120" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="15" fontWeight="700">
                  ⏪ {en ? "Then (1956–1970)" : "Antes (1956–1970)"}
                </text>
                {(en ? [
                  '"AI in 20 years"',
                  '"Machines will do any human work"',
                  '"A generation to solve AI"',
                  "Result: AI Winters",
                ] : [
                  '"IA en 20 años"',
                  '"Las máquinas harán cualquier trabajo"',
                  '"Una generación para resolver la IA"',
                  "Resultado: Inviernos de IA",
                ]).map((txt, i) => (
                  <text key={i} x="90" y={165 + i * 35} fill="hsl(0,0%,60%)" fontSize="12">{txt}</text>
                ))}
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="425" y="95" width="320" height="260" rx="16" fill="hsl(45,20%,6%)" stroke="hsl(45,60%,30%)" strokeWidth="1.5" />
                <rect x="425" y="95" width="320" height="38" rx="16" fill="hsl(45,30%,10%)" />
                <text x="585" y="120" textAnchor="middle" fill="hsl(45,80%,55%)" fontSize="15" fontWeight="700">
                  ⏩ {en ? "Now (2023+)" : "Ahora (2023+)"}
                </text>
                {(en ? [
                  '"AGI by 2027"',
                  '"AI will replace all jobs"',
                  '"This time is different"',
                  "Result: ???",
                ] : [
                  '"AGI para 2027"',
                  '"La IA reemplazará todos los trabajos"',
                  '"Esta vez es diferente"',
                  "Resultado: ???",
                ]).map((txt, i) => (
                  <text key={i} x="460" y={165 + i * 35} fill="hsl(0,0%,60%)" fontSize="12">{txt}</text>
                ))}
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "900ms" }}>
                <rect x="150" y="390" width="500" height="70" rx="16" fill="hsl(45,30%,7%)" stroke="hsl(45,60%,25%)" strokeWidth="1" />
                <text x="400" y="420" textAnchor="middle" fill="hsl(45,80%,65%)" fontSize="13" fontWeight="600">
                  💡 {en ? "Critical thinking is essential" : "El pensamiento crítico es esencial"}
                </text>
                <text x="400" y="445" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">
                  {en ? "Real progress is happening, but timelines are often exaggerated" : "El progreso real ocurre, pero los plazos suelen exagerarse"}
                </text>
              </g>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#oi-accent)" fontSize="20" fontWeight="bold" filter="url(#oi-glow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="75" width="600" height="380" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(45,70%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "☀️", text: "They believed AI could be solved in one summer (1956)" },
                { icon: "📢", text: "Bold predictions: human-level AI in 10–20 years" },
                { icon: "❌", text: "Every prediction was off by decades or more" },
                { icon: "💻", text: "Missing: hardware, data, algorithms, and humility" },
                { icon: "🔄", text: "Led to a cycle: hype → funding → disappointment → winter" },
                { icon: "⚖️", text: "Today's AI hype echoes the same patterns" },
                { icon: "💡", text: "Lesson: progress is real, but timelines are unreliable" },
              ] : [
                { icon: "☀️", text: "Creían resolver la IA en un verano (1956)" },
                { icon: "📢", text: "Predicciones audaces: IA humana en 10–20 años" },
                { icon: "❌", text: "Cada predicción falló por décadas o más" },
                { icon: "💻", text: "Faltaba: hardware, datos, algoritmos y humildad" },
                { icon: "🔄", text: "Llevó a un ciclo: hype → fondos → decepción → invierno" },
                { icon: "⚖️", text: "El hype actual de la IA repite los mismos patrones" },
                { icon: "💡", text: "Lección: el progreso es real, pero los plazos no son fiables" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <text x="150" y={123 + i * 46} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="180" y={123 + i * 46} fill="hsl(0,0%,85%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle key={i} cx={400 + (i - (maxSteps - 1) / 2) * 18} cy="510" r={i === step ? 4 : 2.5} fill={i === step ? accent : "hsl(0,0%,25%)"} className="transition-all duration-300" />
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
