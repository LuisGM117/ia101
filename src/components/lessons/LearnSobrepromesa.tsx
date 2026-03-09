import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSobrepromesa() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const timer = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(timer); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Overpromising" : "Sobrepromesa"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "When expectations far exceeded reality" : "Cuando las expectativas superaron con creces la realidad"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(0,0%,10%)" />
              <stop offset="100%" stopColor="hsl(0,0%,5%)" />
            </linearGradient>
            <linearGradient id="sp-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(0,70%,55%)" />
              <stop offset="100%" stopColor="hsl(20,80%,50%)" />
            </linearGradient>
            <linearGradient id="sp-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(45,90%,60%)" />
              <stop offset="100%" stopColor="hsl(35,80%,50%)" />
            </linearGradient>
            <filter id="sp-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="sp-glow-sm">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#sp-bg)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "The Promise Machine" : "La Máquina de Promesas"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "What AI pioneers predicted vs. what happened" : "Lo que los pioneros de IA predijeron vs. lo que pasó"}</text>

              {/* Megaphone visual */}
              <g opacity={animate?1:0} className="transition-all duration-1000">
                <polygon points="200,180 320,140 320,260 200,220" fill="hsl(0,70%,15%)" stroke="hsl(0,70%,40%)" strokeWidth="2" />
                <rect x="170" y="185" width="35" height="30" rx="4" fill="hsl(0,70%,20%)" stroke="hsl(0,70%,40%)" strokeWidth="1.5" />
                <text x="188" y="205" textAnchor="middle" fontSize="16">📢</text>
              </g>

              {/* Promises flying out */}
              {(en ? [
                { x: 360, y: 150, text: '"Intelligent robots by 1970"', w: 230, delay: 200 },
                { x: 370, y: 195, text: '"Machines will think like humans"', w: 260, delay: 400 },
                { x: 360, y: 240, text: '"Perfect translation in 5 years"', w: 250, delay: 600 },
                { x: 370, y: 280, text: '"AI will solve everything"', w: 210, delay: 800 },
              ] : [
                { x: 360, y: 150, text: '"Robots inteligentes para 1970"', w: 250, delay: 200 },
                { x: 370, y: 195, text: '"Máquinas pensarán como humanos"', w: 270, delay: 400 },
                { x: 360, y: 240, text: '"Traducción perfecta en 5 años"', w: 260, delay: 600 },
                { x: 370, y: 280, text: '"La IA resolverá todo"', w: 200, delay: 800 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${item.delay}ms` }}>
                  <rect x={item.x - 10} y={item.y - 16} width={item.w} height="24" rx="12" fill="hsl(45,80%,12%)" stroke="hsl(45,70%,35%)" strokeWidth="1" />
                  <text x={item.x + 5} y={item.y + 1} fill="hsl(45,80%,70%)" fontSize="11" fontWeight="500">{item.text}</text>
                </g>
              ))}

              <rect x="150" y="370" width="500" height="70" rx="16" fill="hsl(0,0%,8%)" stroke="hsl(0,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1000ms" }} />
              <text x="400" y="395" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1000ms" }}>{en ? "After Dartmouth (1956), optimism was at its peak." : "Tras Dartmouth (1956), el optimismo estaba en su punto máximo."}</text>
              <text x="400" y="418" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "But reality had other plans..." : "Pero la realidad tenía otros planes..."}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "The Hype Cycle" : "El Ciclo del Hype"}</text>

              {/* Axes */}
              <line x1="100" y1="380" x2="720" y2="380" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
              <line x1="100" y1="380" x2="100" y2="80" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
              <text x="50" y="230" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11" transform="rotate(-90,50,230)">{en ? "Expectations" : "Expectativas"}</text>
              <text x="400" y="420" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11">{en ? "Time →" : "Tiempo →"}</text>

              {/* Curve */}
              <path d="M110,370 C180,365 200,340 240,180 C260,100 270,90 280,95 C310,120 340,240 380,300 C420,340 460,355 500,340 C540,325 580,315 640,310 C680,305 710,300 720,298" fill="none" stroke="hsl(0,70%,50%)" strokeWidth="3" opacity={animate?1:0} className="transition-opacity duration-1000" filter="url(#sp-glow-sm)" />

              {/* Labels on curve */}
              {(en ? [
                { x: 130, y: 365, label: "Innovation\nTrigger", color: "hsl(200,60%,55%)" },
                { x: 275, y: 72, label: "Peak of Inflated\nExpectations", color: "hsl(45,80%,60%)" },
                { x: 385, y: 325, label: "Trough of\nDisillusionment", color: "hsl(0,60%,55%)" },
                { x: 520, y: 330, label: "Slope of\nEnlightenment", color: "hsl(30,60%,55%)" },
                { x: 680, y: 285, label: "Plateau of\nProductivity", color: "hsl(120,40%,55%)" },
              ] : [
                { x: 130, y: 365, label: "Detonante\nTecnológico", color: "hsl(200,60%,55%)" },
                { x: 275, y: 72, label: "Pico de\nExpectativas", color: "hsl(45,80%,60%)" },
                { x: 385, y: 325, label: "Valle de\nDecepción", color: "hsl(0,60%,55%)" },
                { x: 520, y: 330, label: "Rampa de\nConsolidación", color: "hsl(30,60%,55%)" },
                { x: 680, y: 285, label: "Meseta de\nProductividad", color: "hsl(120,40%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  {item.label.split("\n").map((line, li) => (
                    <text key={li} x={item.x} y={item.y + li * 14} textAnchor="middle" fill={item.color} fontSize="11" fontWeight="600">{line}</text>
                  ))}
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "AI has gone through this cycle at least twice" : "La IA ha pasado por este ciclo al menos dos veces"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "Promise vs. Reality" : "Promesa vs. Realidad"}</text>

              {/* Table header */}
              <rect x="80" y="80" width="300" height="36" rx="8" fill="hsl(45,80%,12%)" />
              <text x="230" y="104" textAnchor="middle" fill="hsl(45,80%,65%)" fontSize="14" fontWeight="bold">{en ? "🎤 The Promise" : "🎤 La Promesa"}</text>
              <rect x="420" y="80" width="300" height="36" rx="8" fill="hsl(0,60%,12%)" />
              <text x="570" y="104" textAnchor="middle" fill="hsl(0,60%,65%)" fontSize="14" fontWeight="bold">{en ? "😬 The Reality" : "😬 La Realidad"}</text>

              {(en ? [
                { promise: "Smart domestic robots (70s)", reality: "Roomba (2002): only vacuums", icon: "🤖" },
                { promise: "Perfect machine translation", reality: "60 years later, still imperfect", icon: "🗣️" },
                { promise: "Common sense in machines", reality: "GPT-4 still hallucinates", icon: "🧠" },
                { promise: "Self-driving cars (2020)", reality: "2026: still not fully autonomous", icon: "🚗" },
                { promise: "Solve chess = solve intelligence", reality: "Deep Blue won but didn't think", icon: "♟️" },
              ] : [
                { promise: "Robots domésticos inteligentes (70s)", reality: "Roomba (2002): solo aspira", icon: "🤖" },
                { promise: "Traducción perfecta automática", reality: "60 años después, aún imperfecta", icon: "🗣️" },
                { promise: "Sentido común en máquinas", reality: "GPT-4 aún alucina", icon: "🧠" },
                { promise: "Autos autónomos para 2020", reality: "2026: aún no son 100% autónomos", icon: "🚗" },
                { promise: "Resolver ajedrez = resolver inteligencia", reality: "Deep Blue ganó pero no pensaba", icon: "♟️" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="80" y={130 + i * 62} width="300" height="50" rx="10" fill="hsl(45,70%,6%)" stroke="hsl(45,50%,20%)" strokeWidth="0.8" />
                  <text x="100" y={160 + i * 62} fontSize="18">{item.icon}</text>
                  <text x="130" y={160 + i * 62} fill="hsl(45,70%,70%)" fontSize="12">{item.promise}</text>

                  <text x="395" y={160 + i * 62} fill="hsl(0,0%,40%)" fontSize="16">→</text>

                  <rect x="420" y={130 + i * 62} width="300" height="50" rx="10" fill="hsl(0,50%,6%)" stroke="hsl(0,40%,20%)" strokeWidth="0.8" />
                  <text x="440" y={160 + i * 62} fill="hsl(0,50%,60%)" fontSize="12">❌ {item.reality}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "Who Made the Promises?" : "¿Quién Hizo las Promesas?"}</text>

              {(en ? [
                { x: 200, y: 170, name: "Herbert Simon", year: "1957", quote: '"In 10 years a computer will be world chess champion"', icon: "🧑‍🔬", color: "hsl(200,60%,50%)" },
                { x: 600, y: 170, name: "Marvin Minsky", year: "1967", quote: '"In one generation, AI will be solved"', icon: "🧠", color: "hsl(280,50%,55%)" },
                { x: 200, y: 340, name: "John McCarthy", year: "1958", quote: '"We\'ll need a few months to create thinking programs"', icon: "💻", color: "hsl(45,70%,50%)" },
                { x: 600, y: 340, name: "DARPA", year: "1970s", quote: '"Automatic translation will replace interpreters"', icon: "🏛️", color: "hsl(0,60%,50%)" },
              ] : [
                { x: 200, y: 170, name: "Herbert Simon", year: "1957", quote: '"En 10 años una computadora será campeona de ajedrez"', icon: "🧑‍🔬", color: "hsl(200,60%,50%)" },
                { x: 600, y: 170, name: "Marvin Minsky", year: "1967", quote: '"En una generación, la IA estará resuelta"', icon: "🧠", color: "hsl(280,50%,55%)" },
                { x: 200, y: 340, name: "John McCarthy", year: "1958", quote: '"Necesitaremos unos meses para crear programas pensantes"', icon: "💻", color: "hsl(45,70%,50%)" },
                { x: 600, y: 340, name: "DARPA", year: "1970s", quote: '"La traducción automática reemplazará a los intérpretes"', icon: "🏛️", color: "hsl(0,60%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x={item.x - 130} y={item.y - 50} width="260" height="120" rx="16" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x={item.x - 100} y={item.y - 18} fontSize="24">{item.icon}</text>
                  <text x={item.x - 70} y={item.y - 18} fill={item.color} fontSize="14" fontWeight="bold">{item.name}</text>
                  <text x={item.x - 70} y={item.y} fill="hsl(0,0%,45%)" fontSize="11">{item.year}</text>
                  <text x={item.x - 110} y={item.y + 25} fill="hsl(0,0%,65%)" fontSize="10">{item.quote.slice(0, 45)}</text>
                  {item.quote.length > 45 && <text x={item.x - 110} y={item.y + 40} fill="hsl(0,0%,65%)" fontSize="10">{item.quote.slice(45)}</text>}
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "All brilliant scientists — but terrible forecasters" : "Todos científicos brillantes — pero terribles pronosticadores"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "The Domino Effect" : "El Efecto Dominó"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "How overpromising destroyed the field" : "Cómo la sobrepromesa destruyó el campo"}</text>

              {(en ? [
                { x: 140, icon: "📢", label: "Exaggerated\npromises", color: "hsl(45,70%,55%)" },
                { x: 270, icon: "💰", label: "Massive\nfunding", color: "hsl(120,40%,50%)" },
                { x: 400, icon: "😤", label: "No real\nresults", color: "hsl(30,70%,50%)" },
                { x: 530, icon: "📉", label: "Disappointment\n& anger", color: "hsl(0,60%,50%)" },
                { x: 660, icon: "❄️", label: "Funding\ncut = Winter", color: "hsl(200,60%,55%)" },
              ] : [
                { x: 140, icon: "📢", label: "Promesas\nexageradas", color: "hsl(45,70%,55%)" },
                { x: 270, icon: "💰", label: "Inversión\nmasiva", color: "hsl(120,40%,50%)" },
                { x: 400, icon: "😤", label: "Sin resultados\nreales", color: "hsl(30,70%,50%)" },
                { x: 530, icon: "📉", label: "Decepción\ne ira", color: "hsl(0,60%,50%)" },
                { x: 660, icon: "❄️", label: "Corte de\nfondos = Invierno", color: "hsl(200,60%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x={item.x - 50} y="130" width="100" height="110" rx="16" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x={item.x} y="170" textAnchor="middle" fontSize="28">{item.icon}</text>
                  {item.label.split("\n").map((line, li) => (
                    <text key={li} x={item.x} y={200 + li * 16} textAnchor="middle" fill={item.color} fontSize="11" fontWeight="600">{line}</text>
                  ))}
                  {i < 4 && <text x={item.x + 60} y="185" fill="hsl(0,0%,30%)" fontSize="20">→</text>}
                </g>
              ))}

              <rect x="120" y="290" width="560" height="100" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(0,50%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }} />
              <text x="400" y="325" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "This cycle repeated in the 1970s and again in the late 1980s." : "Este ciclo se repitió en los 70s y de nuevo a fines de los 80s."}</text>
              <text x="400" y="350" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }}>{en ? "Each time, progress was delayed by ~10 years" : "Cada vez, el progreso se retrasó ~10 años"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "Are We Repeating It?" : "¿Lo Estamos Repitiendo?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "The GenAI era: lessons from the past" : "La era de GenAI: lecciones del pasado"}</text>

              {/* Then vs Now comparison */}
              <rect x="60" y="100" width="320" height="280" rx="16" fill="hsl(0,50%,6%)" stroke="hsl(0,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="220" y="130" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="16" fontWeight="bold">{en ? "🔴 Then (1960s-80s)" : "🔴 Antes (1960s-80s)"}</text>
              {(en ? [
                '"AI will think like us"',
                "Millions invested on hype",
                "No tangible results",
                "Governments pulled out",
              ] : [
                '"La IA pensará como nosotros"',
                "Millones invertidos por hype",
                "Sin resultados tangibles",
                "Gobiernos se retiraron",
              ]).map((text, i) => (
                <text key={i} x="100" y={165 + i * 45} fill="hsl(0,0%,65%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200}ms` }}>• {text}</text>
              ))}

              <rect x="420" y="100" width="320" height="280" rx="16" fill="hsl(45,50%,6%)" stroke="hsl(45,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }} />
              <text x="580" y="130" textAnchor="middle" fill="hsl(45,70%,60%)" fontSize="16" fontWeight="bold">{en ? "🟡 Now (2023+)" : "🟡 Ahora (2023+)"}</text>
              {(en ? [
                '"AGI is right around the corner"',
                "Billions invested on hype",
                "Impressive but limited results",
                "Will investors pull out too?",
              ] : [
                '"La AGI está a la vuelta de la esquina"',
                "Billones invertidos por hype",
                "Resultados impresionantes pero limitados",
                "¿Los inversores se retirarán también?",
              ]).map((text, i) => (
                <text key={i} x="460" y={165 + i * 45} fill="hsl(0,0%,65%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+2)*200}ms` }}>• {text}</text>
              ))}

              <text x="400" y="430" textAnchor="middle" fill="hsl(45,70%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>⚠️ {en ? "History doesn't repeat, but it rhymes" : "La historia no se repite, pero rima"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#sp-red)" fontSize="24" fontWeight="bold" filter="url(#sp-glow-sm)">{en ? "Key Takeaways" : "Conclusiones Clave"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(0,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { icon: "📢", text: "Exaggerated promises create unsustainable expectations", color: "hsl(45,70%,60%)" },
                { icon: "📉", text: "When reality doesn't match, the backlash is severe", color: "hsl(0,60%,55%)" },
                { icon: "❄️", text: "Funding cuts can freeze an entire field for a decade", color: "hsl(200,60%,55%)" },
                { icon: "🔄", text: "This pattern has repeated at least twice in AI history", color: "hsl(30,60%,55%)" },
                { icon: "🧠", text: "Critical thinking about AI claims is essential", color: "hsl(280,50%,55%)" },
                { icon: "⚠️", text: "Today with GenAI: be excited, but skeptical", color: "hsl(0,70%,55%)" },
              ] : [
                { icon: "📢", text: "Las promesas exageradas crean expectativas insostenibles", color: "hsl(45,70%,60%)" },
                { icon: "📉", text: "Cuando la realidad no cumple, la reacción es severa", color: "hsl(0,60%,55%)" },
                { icon: "❄️", text: "Los cortes de fondos pueden congelar un campo por una década", color: "hsl(200,60%,55%)" },
                { icon: "🔄", text: "Este patrón se ha repetido al menos dos veces en la historia de la IA", color: "hsl(30,60%,55%)" },
                { icon: "🧠", text: "El pensamiento crítico sobre las afirmaciones de IA es esencial", color: "hsl(280,50%,55%)" },
                { icon: "⚠️", text: "Hoy con GenAI: entusiasmo sí, pero con escepticismo", color: "hsl(0,70%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={140 + i * 46} fontSize="22">{item.icon}</text>
                  <text x="180" y={140 + i * 46} fill={item.color} fontSize="14" fontWeight="500">{item.text}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
