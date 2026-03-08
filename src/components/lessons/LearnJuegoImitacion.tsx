import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnJuegoImitacion() {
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

  const messageBubble = (x: number, y: number, w: number, text: string, color: string, delay: number, align: "left" | "right" = "left") => (
    <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${delay}ms` }}>
      <rect x={align === "right" ? x - w : x} y={y} width={w} height={32} rx="12" fill={color} />
      <polygon
        points={
          align === "right"
            ? `${x - 4},${y + 28} ${x + 8},${y + 40} ${x - 16},${y + 28}`
            : `${x + 4},${y + 28} ${x - 8},${y + 40} ${x + 16},${y + 28}`
        }
        fill={color}
      />
      <text x={align === "right" ? x - w / 2 : x + w / 2} y={y + 20} textAnchor="middle" fill="hsl(0,0%,95%)" fontSize="11" fontWeight="500">{text}</text>
    </g>
  );

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "The Imitation Game" : "El Juego de la Imitación"}</h2>
        <p className="text-muted-foreground text-lg">{en ? 'The origin of the question "Can machines think?"' : 'El origen de la pregunta "¿pueden las máquinas pensar?"'}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(220,15%,8%)" />
              <stop offset="100%" stopColor="hsl(220,20%,4%)" />
            </linearGradient>
            <linearGradient id="accent-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(200,80%,50%)" />
              <stop offset="100%" stopColor="hsl(220,80%,60%)" />
            </linearGradient>
            <linearGradient id="green-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(150,60%,35%)" />
              <stop offset="100%" stopColor="hsl(120,50%,30%)" />
            </linearGradient>
            <linearGradient id="purple-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(270,60%,45%)" />
              <stop offset="100%" stopColor="hsl(290,50%,35%)" />
            </linearGradient>
            <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(40,90%,55%)" />
              <stop offset="100%" stopColor="hsl(30,80%,45%)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="softglow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id="arrow-blue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0,8 3,0 6" fill="hsl(200,80%,50%)" />
            </marker>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#bg-grad)" />

          {/* Step 0: Alan Turing Introduction */}
          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "Alan Turing, 1950" : "Alan Turing, 1950"}
              </text>
              <text x="400" y="75" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? '"Computing Machinery and Intelligence"' : '"Computing Machinery and Intelligence"'}
              </text>

              {/* Turing portrait placeholder */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-1000">
                <circle cx="400" cy="180" r="65" fill="hsl(200,30%,12%)" stroke="hsl(200,80%,40%)" strokeWidth="2" />
                <text x="400" y="175" textAnchor="middle" fontSize="50">🧑‍💻</text>
                <text x="400" y="210" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="12" fontWeight="600">Alan Turing</text>
              </g>

              {/* The big question */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <rect x="200" y="280" width="400" height="50" rx="25" fill="none" stroke="hsl(200,80%,40%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="400" y="310" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="16" fontWeight="600" fontStyle="italic">
                  {en ? '"Can machines think?"' : '"¿Pueden las máquinas pensar?"'}
                </text>
              </g>

              {/* Turing's reformulation */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }}>
                <line x1="400" y1="340" x2="400" y2="370" stroke="hsl(200,80%,30%)" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="400" y="390" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">
                  {en ? "Turing rephrased it as a practical experiment:" : "Turing la reformuló como un experimento práctico:"}
                </text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1200ms" }}>
                <rect x="150" y="410" width="500" height="45" rx="22" fill="hsl(200,80%,10%)" stroke="hsl(200,80%,35%)" strokeWidth="1.5" />
                <text x="400" y="438" textAnchor="middle" fill="hsl(200,80%,80%)" fontSize="14" fontWeight="600">
                  {en ? '"Can a machine imitate a human in conversation?"' : '"¿Puede una máquina imitar a un humano en una conversación?"'}
                </text>
              </g>

              <text x="400" y="495" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1600ms" }}>
                {en ? "This became known as the Turing Test" : "Esto se conoció como el Test de Turing"}
              </text>
            </g>
          )}

          {/* Step 1: The Setup - 3 actors */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "The Three Actors" : "Los Tres Actores"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Who participates in the Imitation Game?" : "¿Quiénes participan en el Juego de la Imitación?"}
              </text>

              {/* Judge */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="400" cy="160" r="50" fill="hsl(200,40%,12%)" stroke="url(#accent-grad)" strokeWidth="2.5" />
                <text x="400" y="152" textAnchor="middle" fontSize="36">👨‍⚖️</text>
                <text x="400" y="180" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="11" fontWeight="700">{en ? "JUDGE" : "JUEZ"}</text>
                <text x="400" y="230" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{en ? "A human evaluator" : "Un evaluador humano"}</text>
              </g>

              {/* Human player */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <circle cx="200" cy="370" r="45" fill="hsl(150,30%,10%)" stroke="url(#green-grad)" strokeWidth="2.5" />
                <text x="200" y="365" textAnchor="middle" fontSize="32">🧑</text>
                <text x="200" y="390" textAnchor="middle" fill="hsl(150,60%,60%)" fontSize="10" fontWeight="700">{en ? "HUMAN" : "HUMANO"}</text>
                <text x="200" y="435" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Answers honestly" : "Responde honestamente"}</text>
              </g>

              {/* Machine player */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <circle cx="600" cy="370" r="45" fill="hsl(270,30%,10%)" stroke="url(#purple-grad)" strokeWidth="2.5" />
                <text x="600" y="365" textAnchor="middle" fontSize="32">🤖</text>
                <text x="600" y="390" textAnchor="middle" fill="hsl(270,60%,70%)" fontSize="10" fontWeight="700">{en ? "MACHINE" : "MÁQUINA"}</text>
                <text x="600" y="435" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Tries to imitate a human" : "Intenta imitar al humano"}</text>
              </g>

              {/* Connection lines */}
              <line x1="365" y1="200" x2="235" y2="330" stroke="hsl(200,60%,30%)" strokeWidth="1.5" strokeDasharray="6 4" opacity={animate ? 0.6 : 0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <line x1="435" y1="200" x2="565" y2="330" stroke="hsl(200,60%,30%)" strokeWidth="1.5" strokeDasharray="6 4" opacity={animate ? 0.6 : 0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />

              {/* Question mark */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1400ms" }}>
                <text x="400" y="320" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="28" fontWeight="bold" filter="url(#softglow)">?</text>
                <text x="400" y="490" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">
                  {en ? "The judge doesn't know who is who" : "El juez no sabe quién es quién"}
                </text>
              </g>
            </g>
          )}

          {/* Step 2: The Rules */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "The Rules" : "Las Reglas"}
              </text>

              {/* Wall/Screen separator */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700">
                <rect x="388" y="90" width="24" height="340" rx="6" fill="hsl(0,0%,14%)" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                <text x="400" y="270" textAnchor="middle" fill="hsl(0,0%,35%)" fontSize="10" transform="rotate(-90,400,270)" fontWeight="600">
                  {en ? "SCREEN / WALL" : "PANTALLA / MURO"}
                </text>
              </g>

              {/* Judge side */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "300ms" }}>
                <text x="200" y="115" textAnchor="middle" fontSize="40">👨‍⚖️</text>
                <text x="200" y="150" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="13" fontWeight="600">{en ? "Judge" : "Juez"}</text>
              </g>

              {/* Players side */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "300ms" }}>
                <text x="560" y="115" textAnchor="middle" fontSize="28">🧑</text>
                <text x="640" y="115" textAnchor="middle" fontSize="28">🤖</text>
                <text x="600" y="150" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Hidden from the judge" : "Ocultos del juez"}</text>
              </g>

              {/* Chat bubbles animation */}
              {messageBubble(110, 180, 200, en ? "What's your favorite color?" : "¿Cuál es tu color favorito?", "hsl(200,60%,30%)", 600)}
              {messageBubble(350, 230, 160, en ? "Blue, like the sky" : "Azul, como el cielo", "hsl(150,40%,25%)", 1000, "right")}
              {messageBubble(350, 290, 180, en ? "I also love blue! 💙" : "¡Yo también amo el azul! 💙", "hsl(270,40%,28%)", 1400, "right")}
              {messageBubble(110, 340, 220, en ? "Which one is the machine...?" : "¿Cuál es la máquina...?", "hsl(200,60%,25%)", 1800)}

              {/* Rules list */}
              {[
                { icon: "💬", text: en ? "Text-only communication" : "Solo comunicación por texto" },
                { icon: "🚫", text: en ? "No voice, no appearance" : "Sin voz, sin apariencia" },
                { icon: "⏱️", text: en ? "Limited time for questions" : "Tiempo limitado para preguntar" },
              ].map((r, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${2000 + i * 300}ms` }}>
                  <text x="480" y={420 + i * 28} fontSize="14">{r.icon}</text>
                  <text x="505" y={420 + i * 28} fill="hsl(0,0%,70%)" fontSize="12">{r.text}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 3: Pass or Fail */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "Pass or Fail?" : "¿Pasa o No Pasa?"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "How do we determine the result?" : "¿Cómo se determina el resultado?"}
              </text>

              {/* Scenario A: Pass */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "300ms" }}>
                <rect x="60" y="100" width="310" height="260" rx="16" fill="hsl(150,30%,6%)" stroke="hsl(150,50%,25%)" strokeWidth="1.5" />
                <text x="215" y="135" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="700">✅ {en ? "PASSES" : "PASA"}</text>
                <text x="215" y="175" textAnchor="middle" fontSize="40">👨‍⚖️</text>
                <text x="215" y="210" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">
                  {en ? '"I can\'t tell which is the machine"' : '"No puedo distinguir cuál es la máquina"'}
                </text>
                <line x1="215" y1="225" x2="215" y2="250" stroke="hsl(150,50%,30%)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="155" y="280" textAnchor="middle" fontSize="24">🧑</text>
                <text x="155" y="300" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">50%</text>
                <text x="275" y="280" textAnchor="middle" fontSize="24">🤖</text>
                <text x="275" y="300" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">50%</text>
                <text x="215" y="345" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="12" fontWeight="600">
                  {en ? "Machine shows intelligence" : "La máquina muestra inteligencia"}
                </text>
              </g>

              {/* Scenario B: Fail */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "700ms" }}>
                <rect x="430" y="100" width="310" height="260" rx="16" fill="hsl(0,30%,6%)" stroke="hsl(0,50%,30%)" strokeWidth="1.5" />
                <text x="585" y="135" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="700">❌ {en ? "FAILS" : "NO PASA"}</text>
                <text x="585" y="175" textAnchor="middle" fontSize="40">👨‍⚖️</text>
                <text x="585" y="210" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">
                  {en ? '"That one is clearly the machine"' : '"Ese es claramente la máquina"'}
                </text>
                <line x1="585" y1="225" x2="585" y2="250" stroke="hsl(0,50%,30%)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="525" y="280" textAnchor="middle" fontSize="24">🧑</text>
                <text x="525" y="300" textAnchor="middle" fill="hsl(150,50%,50%)" fontSize="10">✓</text>
                <text x="645" y="280" textAnchor="middle" fontSize="24">🤖</text>
                <text x="645" y="300" textAnchor="middle" fill="hsl(0,50%,50%)" fontSize="10">✗</text>
                <text x="585" y="345" textAnchor="middle" fill="hsl(0,60%,50%)" fontSize="12" fontWeight="600">
                  {en ? "Machine is easily detected" : "La máquina es fácilmente detectada"}
                </text>
              </g>

              {/* Bottom note */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1100ms" }}>
                <rect x="200" y="400" width="400" height="40" rx="20" fill="hsl(200,60%,10%)" stroke="hsl(200,60%,30%)" strokeWidth="1" />
                <text x="400" y="425" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="13" fontWeight="600">
                  {en ? "The key: behavior, not consciousness" : "La clave: comportamiento, no conciencia"}
                </text>
              </g>

              <text x="400" y="480" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">
                {en ? "Turing focused on observable behavior, not inner experience" : "Turing se enfocó en el comportamiento observable, no la experiencia interna"}
              </text>
            </g>
          )}

          {/* Step 4: Historical Milestones */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "Historical Milestones" : "Hitos Históricos"}
              </text>

              {/* Timeline line */}
              <line x1="120" y1="100" x2="120" y2="470" stroke="hsl(200,60%,20%)" strokeWidth="2" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 110, year: "1950", icon: "📄", title: "Turing publishes his paper", desc: '"Computing Machinery and Intelligence"', color: "hsl(200,60%,40%)" },
                { y: 180, year: "1966", icon: "💬", title: "ELIZA is created", desc: "First chatbot — fooled some humans", color: "hsl(150,50%,35%)" },
                { y: 250, year: "1990", icon: "🏆", title: "Loebner Prize begins", desc: "Annual Turing Test competition", color: "hsl(40,80%,45%)" },
                { y: 320, year: "2011", icon: "🧠", title: "Watson wins Jeopardy!", desc: "IBM's system beats human champions", color: "hsl(270,50%,45%)" },
                { y: 390, year: "2014", icon: "🤖", title: 'Eugene Goostman "passes"', desc: "Controversial: posed as a 13-year-old", color: "hsl(0,50%,45%)" },
                { y: 460, year: "2022+", icon: "⚡", title: "ChatGPT reignites the debate", desc: "LLMs blur the line dramatically", color: "hsl(200,80%,50%)" },
              ] : [
                { y: 110, year: "1950", icon: "📄", title: "Turing publica su paper", desc: '"Computing Machinery and Intelligence"', color: "hsl(200,60%,40%)" },
                { y: 180, year: "1966", icon: "💬", title: "Se crea ELIZA", desc: "Primer chatbot — engañó a algunos humanos", color: "hsl(150,50%,35%)" },
                { y: 250, year: "1990", icon: "🏆", title: "Comienza el Premio Loebner", desc: "Competencia anual del Test de Turing", color: "hsl(40,80%,45%)" },
                { y: 320, year: "2011", icon: "🧠", title: "Watson gana en Jeopardy!", desc: "El sistema de IBM vence a campeones humanos", color: "hsl(270,50%,45%)" },
                { y: 390, year: "2014", icon: "🤖", title: 'Eugene Goostman "pasa"', desc: "Controvertido: se hizo pasar por un niño de 13", color: "hsl(0,50%,45%)" },
                { y: 460, year: "2022+", icon: "⚡", title: "ChatGPT reaviva el debate", desc: "Los LLMs difuminan la línea drásticamente", color: "hsl(200,80%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 250}ms` }}>
                  <circle cx="120" cy={item.y + 15} r="6" fill={item.color} />
                  <text x="150" y={item.y + 5} fill={item.color} fontSize="13" fontWeight="700">{item.year}</text>
                  <text x="220" y={item.y + 5} fontSize="16">{item.icon}</text>
                  <text x="245" y={item.y + 5} fill="hsl(0,0%,85%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x="245" y={item.y + 25} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Criticisms */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "Criticisms of the Test" : "Críticas al Test"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Is the Turing Test really a good measure?" : "¿Es realmente el Test de Turing una buena medida?"}
              </text>

              {(en ? [
                {
                  icon: "🧠", title: "Chinese Room (Searle, 1980)",
                  desc: "Following rules ≠ understanding",
                  detail: "A person following Chinese translation rules doesn't understand Chinese",
                  color: "hsl(0,50%,40%)"
                },
                {
                  icon: "🎭", title: "It tests deception, not intelligence",
                  desc: "Fooling a judge isn't the same as thinking",
                  detail: "ELIZA fooled people with simple pattern matching",
                  color: "hsl(40,70%,45%)"
                },
                {
                  icon: "🐙", title: "Non-human intelligence is excluded",
                  desc: "Animals and alien minds would fail",
                  detail: "A dolphin is intelligent but can't chat in English",
                  color: "hsl(270,50%,45%)"
                },
                {
                  icon: "📊", title: "Too subjective",
                  desc: "Results depend on the judge's skill",
                  detail: "An expert and a novice will reach different conclusions",
                  color: "hsl(200,60%,45%)"
                },
              ] : [
                {
                  icon: "🧠", title: "Habitación China (Searle, 1980)",
                  desc: "Seguir reglas ≠ comprender",
                  detail: "Una persona siguiendo reglas de traducción al chino no entiende chino",
                  color: "hsl(0,50%,40%)"
                },
                {
                  icon: "🎭", title: "Evalúa el engaño, no la inteligencia",
                  desc: "Engañar a un juez no es lo mismo que pensar",
                  detail: "ELIZA engañó a personas con simple reconocimiento de patrones",
                  color: "hsl(40,70%,45%)"
                },
                {
                  icon: "🐙", title: "Excluye inteligencia no humana",
                  desc: "Animales y mentes alienígenas fallarían",
                  detail: "Un delfín es inteligente pero no puede chatear en inglés",
                  color: "hsl(270,50%,45%)"
                },
                {
                  icon: "📊", title: "Demasiado subjetivo",
                  desc: "Los resultados dependen de la habilidad del juez",
                  detail: "Un experto y un novato llegarán a conclusiones distintas",
                  color: "hsl(200,60%,45%)"
                },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 350}ms` }}>
                  <rect x="80" y={105 + i * 100} width="640" height="80" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="120" y={140 + i * 100} fontSize="26">{item.icon}</text>
                  <text x="160" y={135 + i * 100} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="160" y={157 + i * 100} fill="hsl(0,0%,60%)" fontSize="12">{item.desc}</text>
                  <text x="160" y={175 + i * 100} fill="hsl(0,0%,45%)" fontSize="11" fontStyle="italic">{item.detail}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 6: Modern Relevance */}
          {step === 6 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#accent-grad)" fontSize="20" fontWeight="bold" filter="url(#softglow)">
                {en ? "Today: Beyond the Turing Test" : "Hoy: Más Allá del Test de Turing"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "New benchmarks for measuring AI" : "Nuevos referentes para medir la IA"}
              </text>

              {/* Central comparison */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="60" y="95" width="310" height="150" rx="14" fill="hsl(0,0%,8%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                <text x="215" y="125" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="13" fontWeight="700">{en ? "TURING TEST (1950)" : "TEST DE TURING (1950)"}</text>
                <text x="215" y="155" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{en ? "Can it fool a human?" : "¿Puede engañar a un humano?"}</text>
                <text x="215" y="180" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "✦ Subjective evaluation" : "✦ Evaluación subjetiva"}</text>
                <text x="215" y="200" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "✦ Text-only" : "✦ Solo texto"}</text>
                <text x="215" y="220" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="11">{en ? "✦ Binary pass/fail" : "✦ Pasa / no pasa binario"}</text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <text x="400" y="175" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="24" fontWeight="bold">→</text>
              </g>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="430" y="95" width="310" height="150" rx="14" fill="hsl(200,30%,8%)" stroke="hsl(200,60%,30%)" strokeWidth="1.5" />
                <text x="585" y="125" textAnchor="middle" fill="hsl(200,80%,60%)" fontSize="13" fontWeight="700">{en ? "MODERN BENCHMARKS" : "BENCHMARKS MODERNOS"}</text>
                <text x="585" y="155" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{en ? "Can it reason and solve?" : "¿Puede razonar y resolver?"}</text>
                <text x="585" y="180" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="11">{en ? "✦ MMLU, ARC, HellaSwag" : "✦ MMLU, ARC, HellaSwag"}</text>
                <text x="585" y="200" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="11">{en ? "✦ Multimodal tasks" : "✦ Tareas multimodales"}</text>
                <text x="585" y="220" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="11">{en ? "✦ Quantitative scoring" : "✦ Puntuación cuantitativa"}</text>
              </g>

              {/* Legacy note */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <rect x="120" y="280" width="560" height="60" rx="14" fill="hsl(40,40%,8%)" stroke="hsl(40,60%,30%)" strokeWidth="1" />
                <text x="160" y="315" fontSize="22">💡</text>
                <text x="190" y="308" fill="hsl(40,70%,65%)" fontSize="13" fontWeight="600">
                  {en ? "The Turing Test's legacy:" : "El legado del Test de Turing:"}
                </text>
                <text x="190" y="328" fill="hsl(0,0%,60%)" fontSize="11">
                  {en ? "It defined the philosophical framework for AI — even if the test itself is outdated" : "Definió el marco filosófico de la IA — aunque el test en sí esté superado"}
                </text>
              </g>

              {/* Modern models */}
              {(en ? [
                { x: 180, icon: "🌐", name: "GPT-4", label: "Passes easily" },
                { x: 370, icon: "🔬", name: "Claude", label: "Nuanced answers" },
                { x: 560, icon: "♊", name: "Gemini", label: "Multimodal" },
              ] : [
                { x: 180, icon: "🌐", name: "GPT-4", label: "Lo pasa fácil" },
                { x: 370, icon: "🔬", name: "Claude", label: "Respuestas matizadas" },
                { x: 560, icon: "♊", name: "Gemini", label: "Multimodal" },
              ]).map((m, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${1400 + i * 250}ms` }}>
                  <rect x={m.x - 60} y="375" width="120" height="70" rx="12" fill="hsl(0,0%,9%)" stroke="hsl(200,40%,25%)" strokeWidth="1" />
                  <text x={m.x} y="405" textAnchor="middle" fontSize="20">{m.icon}</text>
                  <text x={m.x} y="422" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="12" fontWeight="600">{m.name}</text>
                  <text x={m.x} y="438" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{m.label}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="13" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "2000ms" }}>
                {en ? "Today's LLMs would pass Turing's original test — the bar has moved" : "Los LLMs actuales pasarían el test original de Turing — la vara ha subido"}
              </text>
            </g>
          )}

          {/* Step indicator at bottom of SVG */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle
                key={i}
                cx={400 + (i - (maxSteps - 1) / 2) * 18}
                cy="510"
                r={i === step ? 4 : 2.5}
                fill={i === step ? "hsl(200,80%,50%)" : "hsl(0,0%,25%)"}
                className="transition-all duration-300"
              />
            ))}
          </g>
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
