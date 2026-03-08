import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnRefuerzo() {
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

  const accentColor = "hsl(150,60%,45%)";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Reinforcement Learning (RL)" : "Aprendizaje por Refuerzo (RL)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Learning through rewards and penalties, like training a dog" : "Aprender a base de premios y castigos, como entrenar a un perro"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rl-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(150,15%,8%)" />
              <stop offset="100%" stopColor="hsl(150,10%,4%)" />
            </linearGradient>
            <linearGradient id="rl-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(150,60%,45%)" />
              <stop offset="100%" stopColor="hsl(170,50%,40%)" />
            </linearGradient>
            <filter id="rl-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id="rl-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0,8 3,0 6" fill="hsl(150,60%,45%)" />
            </marker>
            <marker id="rl-arr-orange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0,8 3,0 6" fill="hsl(25,100%,50%)" />
            </marker>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#rl-bg)" />

          {/* Step 0: The RL Cycle */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "The Reinforcement Cycle" : "El Ciclo de Refuerzo"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Act → Observe → Get reward → Learn → Repeat" : "Actuar → Observar → Recibir recompensa → Aprender → Repetir"}
              </text>

              {/* Agent */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="200" cy="250" r="60" fill="hsl(150,30%,10%)" stroke="hsl(150,60%,35%)" strokeWidth="2.5" />
                <text x="200" y="240" textAnchor="middle" fontSize="38">🤖</text>
                <text x="200" y="275" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="13" fontWeight="700">{en ? "AGENT" : "AGENTE"}</text>
              </g>

              {/* Environment */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <circle cx="600" cy="250" r="60" fill="hsl(200,30%,10%)" stroke="hsl(200,50%,35%)" strokeWidth="2.5" />
                <text x="600" y="240" textAnchor="middle" fontSize="38">🌍</text>
                <text x="600" y="275" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="13" fontWeight="700">{en ? "ENVIRONMENT" : "ENTORNO"}</text>
              </g>

              {/* Action arrow (top) */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "700ms" }}>
                <path d="M 270 210 Q 400 120 530 210" fill="none" stroke="hsl(25,100%,50%)" strokeWidth="2.5" markerEnd="url(#rl-arr-orange)" />
                <rect x="340" y="130" width="120" height="28" rx="14" fill="hsl(25,60%,10%)" stroke="hsl(25,80%,40%)" strokeWidth="1" />
                <text x="400" y="149" textAnchor="middle" fill="hsl(25,100%,60%)" fontSize="12" fontWeight="600">⚡ {en ? "Action" : "Acción"}</text>
              </g>

              {/* Reward + State arrow (bottom) */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <path d="M 530 290 Q 400 380 270 290" fill="none" stroke="hsl(150,60%,45%)" strokeWidth="2.5" markerEnd="url(#rl-arr)" />
                <rect x="310" y="340" width="180" height="28" rx="14" fill="hsl(150,40%,10%)" stroke="hsl(150,50%,30%)" strokeWidth="1" />
                <text x="400" y="359" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="12" fontWeight="600">🏆 {en ? "Reward + New State" : "Recompensa + Nuevo Estado"}</text>
              </g>

              {/* Loop indicator */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1300ms" }}>
                <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">
                  {en ? "🔄 Repeats millions of times until the agent masters the task" : "🔄 Se repite millones de veces hasta que el agente domina la tarea"}
                </text>
              </g>

              <text x="400" y="480" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: "1600ms" }}>
                {en ? "No labeled data needed — the reward signal IS the teacher" : "No necesita datos etiquetados — la señal de recompensa ES el profesor"}
              </text>
            </g>
          )}

          {/* Step 1: Dog Training Analogy */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Analogy: Training a Dog" : "Analogía: Entrenar un Perro"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "RL works just like positive and negative reinforcement" : "El RL funciona igual que el refuerzo positivo y negativo"}
              </text>

              {(en ? [
                { icon: "🐕", action: "Dog sits on command", result: "🦴 Treat!", reward: "+1", color: "hsl(150,50%,35%)", bg: "hsl(150,30%,7%)" },
                { icon: "🐕", action: "Dog chews the couch", result: "❌ Scolded", reward: "-1", color: "hsl(0,55%,40%)", bg: "hsl(0,30%,7%)" },
                { icon: "🐕", action: "Dog fetches the ball", result: "🦴 Treat!", reward: "+1", color: "hsl(150,50%,35%)", bg: "hsl(150,30%,7%)" },
                { icon: "🐕", action: "Dog barks at guests", result: "❌ No treat", reward: "-1", color: "hsl(0,55%,40%)", bg: "hsl(0,30%,7%)" },
              ] : [
                { icon: "🐕", action: "Perro se sienta al ordenarlo", result: "🦴 ¡Premio!", reward: "+1", color: "hsl(150,50%,35%)", bg: "hsl(150,30%,7%)" },
                { icon: "🐕", action: "Perro muerde el sofá", result: "❌ Regaño", reward: "-1", color: "hsl(0,55%,40%)", bg: "hsl(0,30%,7%)" },
                { icon: "🐕", action: "Perro trae la pelota", result: "🦴 ¡Premio!", reward: "+1", color: "hsl(150,50%,35%)", bg: "hsl(150,30%,7%)" },
                { icon: "🐕", action: "Perro ladra a los invitados", result: "❌ Sin premio", reward: "-1", color: "hsl(0,55%,40%)", bg: "hsl(0,30%,7%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="80" y={100 + i * 80} width="640" height="65" rx="14" fill={item.bg} stroke={item.color} strokeWidth="1.5" />
                  <text x="125" y={140 + i * 80} textAnchor="middle" fontSize="26">{item.icon}</text>
                  <text x="310" y={137 + i * 80} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14">{item.action}</text>
                  <text x="540" y="137" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14">{item.result}</text>
                  <text x="540" y={137 + i * 80} textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="14">{item.result}</text>
                  <rect x="650" y={117 + i * 80} width="45" height="28" rx="14" fill={item.color} opacity="0.2" />
                  <text x="672" y={136 + i * 80} textAnchor="middle" fill={item.color} fontSize="13" fontWeight="700">{item.reward}</text>
                </g>
              ))}

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1300ms" }}>
                <rect x="200" y="435" width="400" height="40" rx="20" fill="hsl(150,30%,8%)" stroke="hsl(150,50%,25%)" strokeWidth="1" />
                <text x="400" y="460" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="12" fontWeight="600">
                  {en ? "Over time, the dog learns to maximize treats! 🦴" : "Con el tiempo, ¡el perro aprende a maximizar premios! 🦴"}
                </text>
              </g>
            </g>
          )}

          {/* Step 2: Key Concepts */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Key Concepts" : "Conceptos Clave"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The building blocks of Reinforcement Learning" : "Los pilares del Aprendizaje por Refuerzo"}
              </text>

              {(en ? [
                { icon: "🤖", title: "Agent", desc: "The learner / decision-maker", example: "A robot, an AI player, a self-driving car", color: "hsl(150,50%,40%)" },
                { icon: "🌍", title: "Environment", desc: "The world the agent interacts with", example: "A game board, a road, a market", color: "hsl(200,50%,40%)" },
                { icon: "⚡", title: "Action", desc: "What the agent chooses to do", example: "Move left, place a piece, accelerate", color: "hsl(25,80%,45%)" },
                { icon: "🏆", title: "Reward", desc: "Numerical feedback for each action", example: "+10 for winning, -1 for each step", color: "hsl(40,70%,45%)" },
                { icon: "📋", title: "Policy", desc: "The agent's strategy (state → action)", example: "If obstacle ahead → turn right", color: "hsl(280,50%,45%)" },
              ] : [
                { icon: "🤖", title: "Agente", desc: "El aprendiz / tomador de decisiones", example: "Un robot, un jugador IA, un auto autónomo", color: "hsl(150,50%,40%)" },
                { icon: "🌍", title: "Entorno", desc: "El mundo con el que interactúa el agente", example: "Un tablero de juego, una carretera, un mercado", color: "hsl(200,50%,40%)" },
                { icon: "⚡", title: "Acción", desc: "Lo que el agente elige hacer", example: "Moverse izquierda, colocar pieza, acelerar", color: "hsl(25,80%,45%)" },
                { icon: "🏆", title: "Recompensa", desc: "Retroalimentación numérica por cada acción", example: "+10 por ganar, -1 por cada paso", color: "hsl(40,70%,45%)" },
                { icon: "📋", title: "Política (Policy)", desc: "La estrategia del agente (estado → acción)", example: "Si hay obstáculo → girar a la derecha", color: "hsl(280,50%,45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 220}ms` }}>
                  <rect x="80" y={90 + i * 80} width="640" height="65" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={122 + i * 80} r="20" fill={item.color} opacity="0.15" />
                  <text x="125" y={128 + i * 80} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="170" y={112 + i * 80} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="170" y={132 + i * 80} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x="170" y={148 + i * 80} fill="hsl(0,0%,40%)" fontSize="10" fontStyle="italic">{item.example}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 3: Exploration vs Exploitation */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Exploration vs. Exploitation" : "Exploración vs. Explotación"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The fundamental dilemma of Reinforcement Learning" : "El dilema fundamental del Aprendizaje por Refuerzo"}
              </text>

              {/* Exploration */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="95" width="320" height="280" rx="16" fill="hsl(200,20%,6%)" stroke="hsl(200,60%,35%)" strokeWidth="2" />
                <rect x="55" y="95" width="320" height="40" rx="16" fill="hsl(200,30%,10%)" />
                <text x="215" y="121" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="16" fontWeight="700">
                  🔍 {en ? "Exploration" : "Exploración"}
                </text>
                <text x="215" y="165" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontStyle="italic">
                  {en ? '"Try something new!"' : '"¡Probar algo nuevo!"'}
                </text>
                <text x="215" y="210" textAnchor="middle" fontSize="40">🗺️</text>
                {(en ? [
                  "• Try unknown actions",
                  "• Might find better strategies",
                  "• Risk of bad rewards short-term",
                ] : [
                  "• Probar acciones desconocidas",
                  "• Podría encontrar mejores estrategias",
                  "• Riesgo de malas recompensas a corto plazo",
                ]).map((txt, i) => (
                  <text key={i} x="90" y={250 + i * 25} fill="hsl(0,0%,60%)" fontSize="11">{txt}</text>
                ))}
                <text x="215" y="345" textAnchor="middle" fill="hsl(200,50%,50%)" fontSize="11">
                  {en ? 'Example: Try a new restaurant' : 'Ejemplo: Probar un restaurante nuevo'}
                </text>
              </g>

              {/* Exploitation */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="425" y="95" width="320" height="280" rx="16" fill="hsl(150,20%,6%)" stroke="hsl(150,50%,35%)" strokeWidth="2" />
                <rect x="425" y="95" width="320" height="40" rx="16" fill="hsl(150,30%,10%)" />
                <text x="585" y="121" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="700">
                  💰 {en ? "Exploitation" : "Explotación"}
                </text>
                <text x="585" y="165" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontStyle="italic">
                  {en ? '"Stick with what works!"' : '"¡Quedarse con lo que funciona!"'}
                </text>
                <text x="585" y="210" textAnchor="middle" fontSize="40">🏆</text>
                {(en ? [
                  "• Use the best known action",
                  "• Guaranteed decent reward",
                  "• Might miss better options",
                ] : [
                  "• Usar la mejor acción conocida",
                  "• Recompensa decente garantizada",
                  "• Podría perder mejores opciones",
                ]).map((txt, i) => (
                  <text key={i} x="460" y={250 + i * 25} fill="hsl(0,0%,60%)" fontSize="11">{txt}</text>
                ))}
                <text x="585" y="345" textAnchor="middle" fill="hsl(150,50%,50%)" fontSize="11">
                  {en ? 'Example: Go to your favorite restaurant' : 'Ejemplo: Ir a tu restaurante favorito'}
                </text>
              </g>

              {/* Balance */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "900ms" }}>
                <rect x="200" y="405" width="400" height="60" rx="16" fill="hsl(40,30%,7%)" stroke="hsl(40,60%,30%)" strokeWidth="1.5" />
                <text x="400" y="430" textAnchor="middle" fill="hsl(40,70%,60%)" fontSize="13" fontWeight="600">
                  ⚖️ {en ? "The best agents balance both!" : "¡Los mejores agentes equilibran ambos!"}
                </text>
                <text x="400" y="452" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">
                  {en ? "Start exploring more, gradually exploit more (ε-greedy strategy)" : "Empezar explorando más, gradualmente explotar más (estrategia ε-greedy)"}
                </text>
              </g>
            </g>
          )}

          {/* Step 4: Famous Examples */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Famous Examples" : "Ejemplos Famosos"}
              </text>

              {(en ? [
                { icon: "🎮", title: "AlphaGo (2016)", desc: "Defeated world champion Lee Sedol at Go — a game with more positions than atoms in the universe", stat: "DeepMind", color: "hsl(200,60%,40%)" },
                { icon: "🕹️", title: "Atari Games (2013)", desc: "DQN learned to play 49 Atari games from raw pixels at superhuman level", stat: "DeepMind", color: "hsl(280,50%,40%)" },
                { icon: "🤖", title: "Robotics", desc: "Robots learn to walk, grasp objects, and navigate without explicit programming", stat: "OpenAI, Boston Dynamics", color: "hsl(150,50%,35%)" },
                { icon: "🚗", title: "Self-Driving Cars", desc: "Learn optimal driving policies through simulated environments", stat: "Waymo, Tesla", color: "hsl(40,70%,40%)" },
                { icon: "💬", title: "ChatGPT (RLHF)", desc: "Uses Reinforcement Learning from Human Feedback to align responses", stat: "OpenAI", color: "hsl(25,80%,45%)" },
              ] : [
                { icon: "🎮", title: "AlphaGo (2016)", desc: "Venció al campeón mundial Lee Sedol en Go — un juego con más posiciones que átomos en el universo", stat: "DeepMind", color: "hsl(200,60%,40%)" },
                { icon: "🕹️", title: "Juegos de Atari (2013)", desc: "DQN aprendió a jugar 49 juegos de Atari desde píxeles crudos a nivel sobrehumano", stat: "DeepMind", color: "hsl(280,50%,40%)" },
                { icon: "🤖", title: "Robótica", desc: "Robots aprenden a caminar, agarrar objetos y navegar sin programación explícita", stat: "OpenAI, Boston Dynamics", color: "hsl(150,50%,35%)" },
                { icon: "🚗", title: "Autos Autónomos", desc: "Aprenden políticas óptimas de conducción en entornos simulados", stat: "Waymo, Tesla", color: "hsl(40,70%,40%)" },
                { icon: "💬", title: "ChatGPT (RLHF)", desc: "Usa Aprendizaje por Refuerzo con Feedback Humano para alinear respuestas", stat: "OpenAI", color: "hsl(25,80%,45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 220}ms` }}>
                  <rect x="80" y={80 + i * 82} width="640" height="68" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={114 + i * 82} r="22" fill={item.color} opacity="0.12" />
                  <text x="125" y={120 + i * 82} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x="170" y={104 + i * 82} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="170" y={124 + i * 82} fill="hsl(0,0%,55%)" fontSize="10.5">{item.desc}</text>
                  <text x="680" y={116 + i * 82} textAnchor="end" fill={item.color} fontSize="10" fontWeight="600">{item.stat}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Multi-Agent RL & Future */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Advanced RL: Multi-Agent & Sim-to-Real" : "RL Avanzado: Multi-Agente y Sim-to-Real"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The cutting-edge frontiers of Reinforcement Learning" : "Las fronteras de vanguardia del Aprendizaje por Refuerzo"}
              </text>

              {(en ? [
                { icon: "👥", title: "Multi-Agent RL (MARL)", desc: "Multiple agents learn simultaneously, cooperating or competing", example: "OpenAI Five: 5 AIs playing Dota 2 as a team", color: "hsl(200,60%,40%)" },
                { icon: "🏭", title: "Sim-to-Real Transfer", desc: "Train in a simulator, deploy in the real world", example: "Robot hands trained in simulation, then applied to real hardware", color: "hsl(280,50%,45%)" },
                { icon: "🧠", title: "Model-Based RL", desc: "The agent builds an internal model of the world to plan ahead", example: "MuZero: masters Go, Chess, Atari without knowing the rules", color: "hsl(40,70%,40%)" },
                { icon: "🔄", title: "Inverse RL", desc: "Instead of giving rewards, learn the reward function from expert demonstrations", example: "Self-driving cars learning from human drivers", color: "hsl(150,50%,40%)" },
              ] : [
                { icon: "👥", title: "RL Multi-Agente (MARL)", desc: "Múltiples agentes aprenden simultáneamente, cooperando o compitiendo", example: "OpenAI Five: 5 IAs jugando Dota 2 en equipo", color: "hsl(200,60%,40%)" },
                { icon: "🏭", title: "Transferencia Sim-to-Real", desc: "Entrenar en un simulador, desplegar en el mundo real", example: "Manos robóticas entrenadas en simulación, luego aplicadas a hardware real", color: "hsl(280,50%,45%)" },
                { icon: "🧠", title: "RL Basado en Modelo", desc: "El agente construye un modelo interno del mundo para planificar", example: "MuZero: domina Go, Ajedrez, Atari sin conocer las reglas", color: "hsl(40,70%,40%)" },
                { icon: "🔄", title: "RL Inverso", desc: "En vez de dar recompensas, aprende la función de recompensa de demostraciones", example: "Autos autónomos aprendiendo de conductores humanos", color: "hsl(150,50%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="80" y={95 + i * 100} width="640" height="82" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={130 + i * 100} r="22" fill={item.color} opacity="0.12" />
                  <text x="125" y={137 + i * 100} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x="170" y={120 + i * 100} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="170" y={142 + i * 100} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x="170" y={162 + i * 100} fill="hsl(0,0%,40%)" fontSize="10" fontStyle="italic">{item.example}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#rl-accent)" fontSize="20" fontWeight="bold" filter="url(#rl-glow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="75" width="600" height="380" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(150,50%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "🔄", text: "Cycle: Action → Reward → Adjust strategy → Repeat" },
                { icon: "🐕", text: "Like training a dog with treats and scolding" },
                { icon: "🤖", text: "Agent, Environment, Action, Reward, Policy" },
                { icon: "⚖️", text: "Must balance Exploration vs. Exploitation" },
                { icon: "🎮", text: "Powers AlphaGo, robots, self-driving, game AI" },
                { icon: "💬", text: "Foundation of RLHF — how ChatGPT is aligned" },
                { icon: "⚡", text: "No labeled data needed — learns by trial and error" },
              ] : [
                { icon: "🔄", text: "Ciclo: Acción → Recompensa → Ajustar estrategia → Repetir" },
                { icon: "🐕", text: "Como entrenar un perro con premios y regaños" },
                { icon: "🤖", text: "Agente, Entorno, Acción, Recompensa, Política" },
                { icon: "⚖️", text: "Debe equilibrar Exploración vs. Explotación" },
                { icon: "🎮", text: "Impulsa AlphaGo, robots, autos autónomos, juegos" },
                { icon: "💬", text: "Base del RLHF — cómo se alinea ChatGPT" },
                { icon: "⚡", text: "No necesita datos etiquetados — aprende probando" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <text x="150" y={123 + i * 46} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="180" y={123 + i * 46} fill="hsl(0,0%,85%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle key={i} cx={400 + (i - (maxSteps - 1) / 2) * 18} cy="510" r={i === step ? 4 : 2.5} fill={i === step ? accentColor : "hsl(0,0%,25%)"} className="transition-all duration-300" />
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
