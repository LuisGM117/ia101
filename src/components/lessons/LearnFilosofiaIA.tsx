import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnFilosofiaIA() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const [pulse, setPulse] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";

  useEffect(() => {
    setAnimate(false);
    setPulse(false);
    const t1 = setTimeout(() => setAnimate(true), 200);
    const t2 = setTimeout(() => setPulse(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Philosophy of AI" : "Filosofía de la IA"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Is it real intelligence or just simulation?" : "¿Es inteligencia real o solo simulación?"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="phil-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(280,15%,8%)" />
              <stop offset="100%" stopColor="hsl(280,20%,4%)" />
            </linearGradient>
            <linearGradient id="phil-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(280,70%,55%)" />
              <stop offset="100%" stopColor="hsl(300,60%,50%)" />
            </linearGradient>
            <linearGradient id="phil-green" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(150,60%,40%)" />
              <stop offset="100%" stopColor="hsl(170,50%,35%)" />
            </linearGradient>
            <linearGradient id="phil-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(0,60%,45%)" />
              <stop offset="100%" stopColor="hsl(15,55%,40%)" />
            </linearGradient>
            <linearGradient id="phil-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(40,80%,50%)" />
              <stop offset="100%" stopColor="hsl(30,70%,40%)" />
            </linearGradient>
            <filter id="phil-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="phil-softglow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id="phil-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0,8 3,0 6" fill="hsl(40,80%,50%)" />
            </marker>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#phil-bg)" />

          {/* Step 0: The Big Question */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "The Big Question" : "La Gran Pregunta"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "A question that has haunted thinkers for decades" : "Una pregunta que ha perseguido a los pensadores por décadas"}
              </text>

              {/* Brain vs Computer visual */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-1000">
                <circle cx="270" cy="200" r="70" fill="hsl(280,30%,10%)" stroke="hsl(280,50%,35%)" strokeWidth="2" />
                <text x="270" y="195" textAnchor="middle" fontSize="50">🧠</text>
                <text x="270" y="235" textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="12" fontWeight="600">{en ? "MIND" : "MENTE"}</text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <text x="400" y="195" textAnchor="middle" fill="hsl(280,60%,50%)" fontSize="28" fontWeight="bold">vs</text>
                <text x="400" y="220" textAnchor="middle" fill="hsl(0,0%,35%)" fontSize="11">{en ? "or the same?" : "¿o lo mismo?"}</text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-1000" style={{ transitionDelay: "300ms" }}>
                <circle cx="530" cy="200" r="70" fill="hsl(200,30%,10%)" stroke="hsl(200,50%,35%)" strokeWidth="2" />
                <text x="530" y="195" textAnchor="middle" fontSize="50">💻</text>
                <text x="530" y="235" textAnchor="middle" fill="hsl(200,60%,65%)" fontSize="12" fontWeight="600">{en ? "MACHINE" : "MÁQUINA"}</text>
              </g>

              {/* Central question */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="175" y="310" width="450" height="55" rx="27" fill="hsl(280,50%,8%)" stroke="hsl(280,60%,30%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="400" y="342" textAnchor="middle" fill="hsl(280,70%,75%)" fontSize="16" fontWeight="600" fontStyle="italic">
                  {en ? '"Can a machine truly think?"' : '"¿Puede una máquina realmente pensar?"'}
                </text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1200ms" }}>
                <text x="400" y="410" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">
                  {en ? "Or does it only manipulate symbols without understanding?" : "¿O solo manipula símbolos sin comprender nada?"}
                </text>
              </g>

              <text x="400" y="480" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1500ms" }}>
                {en ? "The oldest and deepest debate in Artificial Intelligence" : "El debate más antiguo y profundo de la Inteligencia Artificial"}
              </text>
            </g>
          )}

          {/* Step 1: The Chinese Room - Setup */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "The Chinese Room" : "La Habitación China"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "John Searle's famous thought experiment (1980)" : "El famoso experimento mental de John Searle (1980)"}
              </text>

              {/* Room */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="230" y="100" width="340" height="280" rx="8" fill="hsl(0,0%,9%)" stroke="hsl(40,70%,35%)" strokeWidth="2.5" />
                <rect x="230" y="100" width="340" height="35" rx="8" fill="hsl(40,40%,12%)" />
                <text x="400" y="124" textAnchor="middle" fill="hsl(40,80%,60%)" fontSize="13" fontWeight="700">
                  {en ? "🔒 SEALED ROOM" : "🔒 HABITACIÓN SELLADA"}
                </text>
              </g>

              {/* Person inside */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }}>
                <text x="400" y="200" textAnchor="middle" fontSize="45">🧑</text>
                <text x="400" y="235" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12" fontWeight="500">
                  {en ? "English speaker only" : "Solo habla español"}
                </text>
              </g>

              {/* Rulebook */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="330" y="260" width="140" height="50" rx="8" fill="hsl(40,50%,12%)" stroke="hsl(40,60%,30%)" strokeWidth="1" />
                <text x="400" y="282" textAnchor="middle" fontSize="18">📖</text>
                <text x="400" y="302" textAnchor="middle" fill="hsl(40,70%,60%)" fontSize="10" fontWeight="500">
                  {en ? "Translation rulebook" : "Manual de reglas"}
                </text>
              </g>

              {/* Input arrow */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1100ms" }}>
                <rect x="80" y="210" width="120" height="40" rx="8" fill="hsl(0,50%,12%)" stroke="hsl(0,50%,30%)" strokeWidth="1" />
                <text x="140" y="225" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="10">{en ? "Question in" : "Pregunta en"}</text>
                <text x="140" y="242" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">中文</text>
                <line x1="200" y1="230" x2="228" y2="230" stroke="hsl(40,80%,50%)" strokeWidth="2" markerEnd="url(#phil-arrow)" />
              </g>

              {/* Output arrow */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1400ms" }}>
                <line x1="572" y1="230" x2="600" y2="230" stroke="hsl(40,80%,50%)" strokeWidth="2" markerEnd="url(#phil-arrow)" />
                <rect x="605" y="210" width="120" height="40" rx="8" fill="hsl(150,40%,12%)" stroke="hsl(150,40%,30%)" strokeWidth="1" />
                <text x="665" y="225" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="10">{en ? "Perfect answer in" : "Respuesta perfecta en"}</text>
                <text x="665" y="242" textAnchor="middle" fill="hsl(150,50%,70%)" fontSize="13" fontWeight="700">中文 ✅</text>
              </g>

              {/* Bottom insight */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1700ms" }}>
                <rect x="160" y="420" width="480" height="45" rx="22" fill="hsl(280,50%,8%)" stroke="hsl(280,50%,25%)" strokeWidth="1" />
                <text x="400" y="448" textAnchor="middle" fill="hsl(280,70%,75%)" fontSize="13" fontWeight="600">
                  {en ? "Perfect answers... without understanding a single word" : "Respuestas perfectas... sin entender una sola palabra"}
                </text>
              </g>
            </g>
          )}

          {/* Step 2: Chinese Room - The Argument */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "Searle's Argument" : "El Argumento de Searle"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "What does this tell us about AI?" : "¿Qué nos dice esto sobre la IA?"}
              </text>

              {/* Analogy arrows */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="80" y="100" width="280" height="100" rx="14" fill="hsl(40,30%,8%)" stroke="hsl(40,60%,30%)" strokeWidth="1.5" />
                <text x="120" y="135" fontSize="28">🧑📖</text>
                <text x="170" y="135" fill="hsl(40,70%,65%)" fontSize="14" fontWeight="600">{en ? "Person + Rulebook" : "Persona + Manual"}</text>
                <text x="120" y="165" fill="hsl(0,0%,55%)" fontSize="12">{en ? "Follows rules → correct output" : "Sigue reglas → resultado correcto"}</text>
                <text x="120" y="185" fill="hsl(0,60%,50%)" fontSize="12" fontWeight="600">{en ? "❌ Does NOT understand Chinese" : "❌ NO entiende chino"}</text>
              </g>

              <text x="400" y="170" textAnchor="middle" fill="hsl(280,60%,50%)" fontSize="22" fontWeight="bold" opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: "500ms" }}>=</text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="440" y="100" width="280" height="100" rx="14" fill="hsl(200,30%,8%)" stroke="hsl(200,50%,30%)" strokeWidth="1.5" />
                <text x="480" y="135" fontSize="28">🤖⚙️</text>
                <text x="530" y="135" fill="hsl(200,60%,65%)" fontSize="14" fontWeight="600">{en ? "AI + Algorithm" : "IA + Algoritmo"}</text>
                <text x="480" y="165" fill="hsl(0,0%,55%)" fontSize="12">{en ? "Processes data → correct output" : "Procesa datos → resultado correcto"}</text>
                <text x="480" y="185" fill="hsl(0,60%,50%)" fontSize="12" fontWeight="600">{en ? "❌ Does NOT understand meaning" : "❌ NO entiende significado"}</text>
              </g>

              {/* Conclusion */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <line x1="400" y1="210" x2="400" y2="250" stroke="hsl(280,50%,30%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <rect x="130" y="255" width="540" height="80" rx="16" fill="hsl(280,40%,7%)" stroke="hsl(280,50%,30%)" strokeWidth="1.5" />
                <text x="400" y="285" textAnchor="middle" fill="hsl(280,70%,70%)" fontSize="15" fontWeight="700">
                  {en ? "Conclusion: Syntax ≠ Semantics" : "Conclusión: Sintaxis ≠ Semántica"}
                </text>
                <text x="400" y="310" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">
                  {en ? "Manipulating symbols correctly doesn't mean understanding them" : "Manipular símbolos correctamente no significa comprenderlos"}
                </text>
              </g>

              {/* Counter-arguments teaser */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1400ms" }}>
                <text x="400" y="390" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">
                  {en ? "But not everyone agrees..." : "Pero no todos están de acuerdo..."}
                </text>
                {(en ? [
                  { x: 200, icon: "🔄", label: "Systems Reply" },
                  { x: 400, icon: "🤖", label: "Robot Reply" },
                  { x: 600, icon: "🧠", label: "Brain Simulator Reply" },
                ] : [
                  { x: 200, icon: "🔄", label: "Réplica del Sistema" },
                  { x: 400, icon: "🤖", label: "Réplica del Robot" },
                  { x: 600, icon: "🧠", label: "Réplica del Simulador" },
                ]).map((item, i) => (
                  <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${1600 + i * 250}ms` }}>
                    <rect x={item.x - 70} y="415" width="140" height="55" rx="12" fill="hsl(0,0%,9%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                    <text x={item.x} y="440" textAnchor="middle" fontSize="18">{item.icon}</text>
                    <text x={item.x} y="460" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="10" fontWeight="500">{item.label}</text>
                  </g>
                ))}
              </g>
            </g>
          )}

          {/* Step 3: Strong AI vs Weak AI */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "Strong AI vs. Weak AI" : "IA Fuerte vs. IA Débil"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Two fundamentally different philosophical positions" : "Dos posturas filosóficas fundamentalmente diferentes"}
              </text>

              {/* Strong AI */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="95" width="320" height="310" rx="16" fill="hsl(150,20%,6%)" stroke="url(#phil-green)" strokeWidth="2" />
                <rect x="55" y="95" width="320" height="40" rx="16" fill="hsl(150,30%,10%)" />
                <text x="215" y="121" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="700">
                  💪 {en ? "Strong AI" : "IA Fuerte"}
                </text>
                <text x="215" y="160" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontStyle="italic">
                  {en ? '"Machines CAN truly think"' : '"Las máquinas SÍ pueden pensar"'}
                </text>

                {(en ? [
                  "• Consciousness can emerge",
                  "  from computation",
                  "• Mind = software pattern",
                  "• Advocates: Kurzweil, Hofstadter",
                ] : [
                  "• La conciencia puede emerger",
                  "  de la computación",
                  "• Mente = patrón de software",
                  "• Defensores: Kurzweil, Hofstadter",
                ]).map((txt, i) => (
                  <text key={i} x="85" y={195 + i * 24} fill="hsl(0,0%,65%)" fontSize="12">{txt}</text>
                ))}

                <rect x="85" y="310" width="260" height="40" rx="10" fill="hsl(150,30%,10%)" stroke="hsl(150,40%,25%)" strokeWidth="1" />
                <text x="215" y="335" textAnchor="middle" fill="hsl(150,50%,60%)" fontSize="11" fontWeight="600">
                  {en ? "🎯 Goal: AGI / Superintelligence" : "🎯 Meta: AGI / Superinteligencia"}
                </text>

                <text x="215" y="385" textAnchor="middle" fill="hsl(150,40%,45%)" fontSize="11">
                  {en ? "\"Sufficient complexity → consciousness\"" : "\"Suficiente complejidad → conciencia\""}
                </text>
              </g>

              {/* VS */}
              <text x="400" y="260" textAnchor="middle" fill="hsl(280,60%,50%)" fontSize="22" fontWeight="bold" opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: "500ms" }}>VS</text>

              {/* Weak AI */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <rect x="425" y="95" width="320" height="310" rx="16" fill="hsl(0,20%,6%)" stroke="url(#phil-red)" strokeWidth="2" />
                <rect x="425" y="95" width="320" height="40" rx="16" fill="hsl(0,30%,10%)" />
                <text x="585" y="121" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="700">
                  🔧 {en ? "Weak AI" : "IA Débil"}
                </text>
                <text x="585" y="160" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontStyle="italic">
                  {en ? '"It only simulates intelligence"' : '"Solo simula inteligencia"'}
                </text>

                {(en ? [
                  "• Processes symbols without",
                  "  understanding meaning",
                  "• Useful tool, not a mind",
                  "• Advocates: Searle, Dreyfus",
                ] : [
                  "• Procesa símbolos sin",
                  "  comprender su significado",
                  "• Herramienta útil, no una mente",
                  "• Defensores: Searle, Dreyfus",
                ]).map((txt, i) => (
                  <text key={i} x="455" y={195 + i * 24} fill="hsl(0,0%,65%)" fontSize="12">{txt}</text>
                ))}

                <rect x="455" y="310" width="260" height="40" rx="10" fill="hsl(0,30%,10%)" stroke="hsl(0,40%,25%)" strokeWidth="1" />
                <text x="585" y="335" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="11" fontWeight="600">
                  {en ? "🎯 Goal: Practical tools" : "🎯 Meta: Herramientas prácticas"}
                </text>

                <text x="585" y="385" textAnchor="middle" fill="hsl(0,40%,45%)" fontSize="11">
                  {en ? "\"Behavior ≠ understanding\"" : "\"Comportamiento ≠ comprensión\""}
                </text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="200" y="430" width="400" height="35" rx="17" fill="hsl(280,40%,8%)" stroke="hsl(280,40%,25%)" strokeWidth="1" />
                <text x="400" y="452" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">
                  {en ? "Most current AI research operates under the Weak AI paradigm" : "La mayoría de la investigación actual en IA opera bajo el paradigma de IA Débil"}
                </text>
              </g>
            </g>
          )}

          {/* Step 4: Key Philosophers */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "Key Thinkers" : "Pensadores Clave"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The minds behind the AI philosophy debate" : "Las mentes detrás del debate filosófico de la IA"}
              </text>

              {(en ? [
                { icon: "🧮", name: "Alan Turing (1950)", idea: "\"Behavior defines intelligence\" → Turing Test", color: "hsl(200,60%,35%)" },
                { icon: "🏠", name: "John Searle (1980)", idea: "\"Syntax without semantics\" → Chinese Room", color: "hsl(40,70%,40%)" },
                { icon: "📐", name: "Hubert Dreyfus (1972)", idea: "\"Embodied cognition is essential\" → AI cannot replicate it", color: "hsl(0,50%,40%)" },
                { icon: "📚", name: "Daniel Dennett (1991)", idea: "\"Consciousness is functional\" → machines could have it", color: "hsl(150,50%,35%)" },
                { icon: "🧠", name: "David Chalmers (1996)", idea: "\"The hard problem of consciousness\" → subjective experience", color: "hsl(270,50%,45%)" },
              ] : [
                { icon: "🧮", name: "Alan Turing (1950)", idea: "\"El comportamiento define la inteligencia\" → Test de Turing", color: "hsl(200,60%,35%)" },
                { icon: "🏠", name: "John Searle (1980)", idea: "\"Sintaxis sin semántica\" → Habitación China", color: "hsl(40,70%,40%)" },
                { icon: "📐", name: "Hubert Dreyfus (1972)", idea: "\"La cognición corporeizada es esencial\" → La IA no puede replicarla", color: "hsl(0,50%,40%)" },
                { icon: "📚", name: "Daniel Dennett (1991)", idea: "\"La conciencia es funcional\" → las máquinas podrían tenerla", color: "hsl(150,50%,35%)" },
                { icon: "🧠", name: "David Chalmers (1996)", idea: "\"El problema difícil de la conciencia\" → experiencia subjetiva", color: "hsl(270,50%,45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 250}ms` }}>
                  <rect x="80" y={100 + i * 80} width="640" height="65" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={132 + i * 80} r="20" fill={item.color} opacity="0.15" />
                  <text x="125" y={138 + i * 80} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x="165" y={123 + i * 80} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.name}</text>
                  <text x="165" y={148 + i * 80} fill="hsl(0,0%,55%)" fontSize="11.5">{item.idea}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: The Modern Debate */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "The Modern Debate" : "El Debate Moderno"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "LLMs have reignited the philosophical question" : "Los LLMs han reavivado la pregunta filosófica"}
              </text>

              {/* ChatGPT moment */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="200" y="95" width="400" height="80" rx="14" fill="hsl(200,30%,8%)" stroke="hsl(200,50%,30%)" strokeWidth="1.5" />
                <text x="240" y="130" fontSize="28">💬</text>
                <text x="275" y="125" fill="hsl(200,70%,65%)" fontSize="14" fontWeight="600">{en ? "Modern LLMs" : "LLMs Modernos"}</text>
                <text x="275" y="150" fill="hsl(0,0%,55%)" fontSize="12">
                  {en ? "Generate text indistinguishable from human writing" : "Generan texto indistinguible de escritura humana"}
                </text>
              </g>

              {/* The spectrum */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <text x="400" y="210" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" fontWeight="600">
                  {en ? "THE SPECTRUM OF OPINIONS" : "EL ESPECTRO DE OPINIONES"}
                </text>
                <line x1="100" y1="235" x2="700" y2="235" stroke="hsl(0,0%,20%)" strokeWidth="3" />
                <circle cx="100" cy="235" r="5" fill="hsl(0,60%,50%)" />
                <circle cx="700" cy="235" r="5" fill="hsl(150,60%,50%)" />
              </g>

              {(en ? [
                { x: 130, label: "\"Stochastic Parrot\"", desc: "Just patterns, no understanding", color: "hsl(0,50%,45%)", y: 260 },
                { x: 310, label: "\"Useful Tool\"", desc: "Impressive but not thinking", color: "hsl(40,60%,45%)", y: 260 },
                { x: 500, label: "\"Emergent Abilities\"", desc: "Something new is happening", color: "hsl(200,60%,45%)", y: 260 },
                { x: 670, label: "\"Proto-consciousness\"", desc: "Early signs of understanding", color: "hsl(150,50%,45%)", y: 260 },
              ] : [
                { x: 130, label: "\"Loro Estocástico\"", desc: "Solo patrones, sin comprensión", color: "hsl(0,50%,45%)", y: 260 },
                { x: 310, label: "\"Herramienta Útil\"", desc: "Impresionante pero no piensa", color: "hsl(40,60%,45%)", y: 260 },
                { x: 500, label: "\"Capacidades Emergentes\"", desc: "Algo nuevo está pasando", color: "hsl(200,60%,45%)", y: 260 },
                { x: 670, label: "\"Proto-conciencia\"", desc: "Indicios de comprensión", color: "hsl(150,50%,45%)", y: 260 },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${800 + i * 300}ms` }}>
                  <line x1={item.x} y1="235" x2={item.x} y2="255" stroke={item.color} strokeWidth="1.5" />
                  <text x={item.x} y={item.y + 15} textAnchor="middle" fill={item.color} fontSize="11" fontWeight="600">{item.label}</text>
                  <text x={item.x} y={item.y + 32} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9.5">{item.desc}</text>
                </g>
              ))}

              {/* Key questions */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1600ms" }}>
                <text x="400" y="360" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="14" fontWeight="600">
                  {en ? "Open questions today:" : "Preguntas abiertas hoy:"}
                </text>
                {(en ? [
                  "🔍  Do LLMs \"understand\" or just predict the next token?",
                  "🧪  Can we even test for machine consciousness?",
                  "⚖️  Does it matter if the results are the same?",
                ] : [
                  "🔍  ¿Los LLMs \"comprenden\" o solo predicen el siguiente token?",
                  "🧪  ¿Podemos siquiera evaluar la conciencia en máquinas?",
                  "⚖️  ¿Importa si los resultados son iguales?",
                ]).map((q, i) => (
                  <text key={i} x="200" y={395 + i * 30} fill="hsl(0,0%,65%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: `${1800 + i * 200}ms` }}>
                    {q}
                  </text>
                ))}
              </g>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#phil-accent)" fontSize="20" fontWeight="bold" filter="url(#phil-softglow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="80" width="600" height="370" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(280,50%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "🤔", text: "Think or simulate? The central debate of AI", color: "hsl(280,60%,55%)" },
                { icon: "🏠", text: "Chinese Room: following rules ≠ understanding", color: "hsl(40,70%,50%)" },
                { icon: "⚔️", text: "Syntax ≠ Semantics (Searle's core argument)", color: "hsl(0,50%,50%)" },
                { icon: "💪", text: "Strong AI: consciousness can emerge from machines", color: "hsl(150,50%,45%)" },
                { icon: "🔧", text: "Weak AI: useful tools without real understanding", color: "hsl(200,50%,50%)" },
                { icon: "🧠", text: "5 key thinkers shaped this debate over 70 years", color: "hsl(270,50%,55%)" },
                { icon: "💬", text: "LLMs have reignited the question — still unresolved", color: "hsl(280,60%,55%)" },
              ] : [
                { icon: "🤔", text: "¿Pensar o simular? El debate central de la IA", color: "hsl(280,60%,55%)" },
                { icon: "🏠", text: "Habitación China: seguir reglas ≠ comprender", color: "hsl(40,70%,50%)" },
                { icon: "⚔️", text: "Sintaxis ≠ Semántica (el argumento central de Searle)", color: "hsl(0,50%,50%)" },
                { icon: "💪", text: "IA Fuerte: la conciencia puede emerger de máquinas", color: "hsl(150,50%,45%)" },
                { icon: "🔧", text: "IA Débil: herramientas útiles sin comprensión real", color: "hsl(200,50%,50%)" },
                { icon: "🧠", text: "5 pensadores clave moldearon este debate en 70 años", color: "hsl(270,50%,55%)" },
                { icon: "💬", text: "Los LLMs reavivaron la pregunta — aún sin resolver", color: "hsl(280,60%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 180}ms` }}>
                  <circle cx="155" cy={125 + i * 45} r="16" fill={item.color} opacity="0.12" />
                  <text x="155" y={131 + i * 45} textAnchor="middle" fontSize="18">{item.icon}</text>
                  <text x="185" y={131 + i * 45} fill="hsl(0,0%,85%)" fontSize="13.5">{item.text}</text>
                </g>
              ))}

              <text x="400" y="485" textAnchor="middle" fill="hsl(280,70%,60%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1400ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots inside SVG */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle
                key={i}
                cx={400 + (i - (maxSteps - 1) / 2) * 18}
                cy="510"
                r={i === step ? 4 : 2.5}
                fill={i === step ? "hsl(280,70%,55%)" : "hsl(0,0%,25%)"}
                className="transition-all duration-300"
              />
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
