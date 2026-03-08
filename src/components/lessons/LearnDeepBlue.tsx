import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnDeepBlue() {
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
        <h2 className="text-3xl font-bold text-foreground">Deep Blue vs. Kasparov</h2>
        <p className="text-muted-foreground text-lg">{en ? "When a machine defeated the greatest chess player in history" : "Cuando una máquina venció al mejor ajedrecista de la historia"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="db-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(220,25%,10%)" />
              <stop offset="100%" stopColor="hsl(220,20%,4%)" />
            </linearGradient>
            <linearGradient id="db-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(210,80%,55%)" />
              <stop offset="100%" stopColor="hsl(230,70%,50%)" />
            </linearGradient>
            <linearGradient id="db-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(45,90%,60%)" />
              <stop offset="100%" stopColor="hsl(35,80%,50%)" />
            </linearGradient>
            <filter id="db-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="db-glow-sm">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#db-bg)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "The Match of the Century" : "El Duelo del Siglo"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "May 11, 1997 — New York City" : "11 de mayo de 1997 — Nueva York"}</text>

              {/* Deep Blue */}
              <rect x="60" y="100" width="300" height="240" rx="20" fill="hsl(210,30%,7%)" stroke="hsl(210,60%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" />
              <text x="210" y="150" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">🖥️</text>
              <text x="210" y="190" textAnchor="middle" fill="hsl(210,80%,65%)" fontSize="18" fontWeight="bold">Deep Blue</text>
              <text x="210" y="212" textAnchor="middle" fill="hsl(210,50%,50%)" fontSize="12">IBM</text>
              {(en ? [
                "200M positions/second",
                "1.4 tons of hardware",
                "256 specialized chess chips",
                "700K grandmaster games in DB",
              ] : [
                "200M posiciones/segundo",
                "1.4 toneladas de hardware",
                "256 chips especializados de ajedrez",
                "700K partidas de GMs en su BD",
              ]).map((line, i) => (
                <text key={i} x="210" y={240 + i * 18} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+1)*150}ms` }}>{line}</text>
              ))}

              {/* VS */}
              <text x="400" y="215" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="32" fontWeight="bold" filter="url(#db-glow-sm)" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "400ms" }}>VS</text>

              {/* Kasparov */}
              <rect x="440" y="100" width="300" height="240" rx="20" fill="hsl(45,20%,7%)" stroke="hsl(45,60%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }} />
              <text x="590" y="150" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }}>♟️</text>
              <text x="590" y="190" textAnchor="middle" fill="hsl(45,80%,65%)" fontSize="18" fontWeight="bold">Garry Kasparov</text>
              <text x="590" y="212" textAnchor="middle" fill="hsl(45,50%,50%)" fontSize="12">{en ? "World Champion" : "Campeón Mundial"}</text>
              {(en ? [
                "Highest ELO ever: 2851",
                "World #1 for 20 years",
                "Considered the GOAT",
                "Beat Deep Blue in 1996",
              ] : [
                "ELO más alto de la historia: 2851",
                "Nº1 mundial por 20 años",
                "Considerado el mejor de la historia",
                "Venció a Deep Blue en 1996",
              ]).map((line, i) => (
                <text key={i} x="590" y={240 + i * 18} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+2)*150}ms` }}>{line}</text>
              ))}

              <rect x="200" y="370" width="400" height="50" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(0,50%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1000ms" }} />
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1000ms" }}>{en ? "6 games. The whole world watching. History at stake." : "6 partidas. El mundo entero mirando. La historia en juego."}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "Game by Game" : "Partida por Partida"}</text>

              {(en ? [
                { game: "Game 1", result: "Kasparov wins", detail: "Classical positional play", icon: "👑", color: "hsl(45,80%,55%)", barW: 350 },
                { game: "Game 2", result: "Deep Blue wins", detail: "The game that shook Kasparov", icon: "🖥️", color: "hsl(210,80%,55%)", barW: 450 },
                { game: "Game 3", result: "Draw", detail: "Tense strategic battle", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Game 4", result: "Draw", detail: "Kasparov plays cautiously", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Game 5", result: "Draw", detail: "Equal forces throughout", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Game 6", result: "Deep Blue wins!", detail: "Kasparov resigned in 19 moves", icon: "🏆", color: "hsl(210,80%,60%)", barW: 500 },
              ] : [
                { game: "Partida 1", result: "Kasparov gana", detail: "Juego posicional clásico", icon: "👑", color: "hsl(45,80%,55%)", barW: 350 },
                { game: "Partida 2", result: "Deep Blue gana", detail: "La partida que sacudió a Kasparov", icon: "🖥️", color: "hsl(210,80%,55%)", barW: 450 },
                { game: "Partida 3", result: "Empate", detail: "Batalla estratégica tensa", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Partida 4", result: "Empate", detail: "Kasparov juega con cautela", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Partida 5", result: "Empate", detail: "Fuerzas iguales todo el tiempo", icon: "🤝", color: "hsl(0,0%,45%)", barW: 300 },
                { game: "Partida 6", result: "¡Deep Blue gana!", detail: "Kasparov abandonó en 19 jugadas", icon: "🏆", color: "hsl(210,80%,60%)", barW: 500 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="80" y={90 + i * 58} width="640" height="48" rx="12" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth={i === 5 ? 2 : 1} />
                  <text x="110" y={120 + i * 58} fill="hsl(0,0%,50%)" fontSize="12" fontWeight="bold">{item.game}</text>
                  <text x="220" y={118 + i * 58} fontSize="18">{item.icon}</text>
                  <text x="250" y={112 + i * 58} fill={item.color} fontSize="13" fontWeight="bold">{item.result}</text>
                  <text x="250" y={128 + i * 58} fill="hsl(0,0%,45%)" fontSize="10">{item.detail}</text>
                </g>
              ))}

              <rect x="200" y="440" width="400" height="40" rx="12" fill="hsl(210,40%,8%)" stroke="hsl(210,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <text x="400" y="465" textAnchor="middle" fill="hsl(210,80%,60%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Final score: Deep Blue 3½ — Kasparov 2½" : "Resultado final: Deep Blue 3½ — Kasparov 2½"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "The Controversial Game 2" : "La Polémica Partida 2"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "The move that changed everything" : "La jugada que lo cambió todo"}</text>

              <rect x="100" y="100" width="600" height="130" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(210,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="130" textAnchor="middle" fill="hsl(210,70%,60%)" fontSize="15" fontWeight="bold">{en ? "Move 36: Deep Blue made a mysterious sacrifice" : "Jugada 36: Deep Blue hizo un sacrificio misterioso"}</text>
              {(en ? [
                "Deep Blue sacrificed a piece with no apparent reason.",
                "Kasparov thought the machine showed 'deep intelligence'.",
                "Later revealed: it might have been a software bug!",
              ] : [
                "Deep Blue sacrificó una pieza sin razón aparente.",
                "Kasparov pensó que la máquina mostraba 'inteligencia profunda'.",
                "Luego se reveló: ¡pudo haber sido un bug del software!",
              ]).map((line, i) => (
                <text key={i} x="400" y={158 + i * 22} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+1)*300}ms` }}>{line}</text>
              ))}

              {/* Psychological impact */}
              <text x="400" y="275" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}>{en ? "The Psychological Impact" : "El Impacto Psicológico"}</text>

              {(en ? [
                { icon: "😰", text: "Kasparov became paranoid about the machine's abilities", color: "hsl(0,55%,55%)" },
                { icon: "🤔", text: "He accused IBM of cheating (human help between games)", color: "hsl(45,70%,55%)" },
                { icon: "😤", text: "He demanded a rematch — IBM refused and dismantled Deep Blue", color: "hsl(0,60%,55%)" },
              ] : [
                { icon: "😰", text: "Kasparov se volvió paranoico sobre las capacidades de la máquina", color: "hsl(0,55%,55%)" },
                { icon: "🤔", text: "Acusó a IBM de hacer trampa (ayuda humana entre partidas)", color: "hsl(45,70%,55%)" },
                { icon: "😤", text: "Exigió una revancha — IBM rechazó y desmanteló Deep Blue", color: "hsl(0,60%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${1200+i*300}ms` }}>
                  <text x="150" y={315 + i * 45} fontSize="22">{item.icon}</text>
                  <text x="185" y={315 + i * 45} fill={item.color} fontSize="13">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "How Deep Blue Worked" : "Cómo Funcionaba Deep Blue"}</text>

              {/* Architecture */}
              <rect x="250" y="85" width="300" height="50" rx="14" fill="hsl(210,30%,10%)" stroke="hsl(210,60%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="115" textAnchor="middle" fill="hsl(210,70%,65%)" fontSize="14" fontWeight="bold">{en ? "🔢 Brute Force Search" : "🔢 Búsqueda por Fuerza Bruta"}</text>

              <line x1="400" y1="135" x2="400" y2="160" stroke="hsl(210,40%,30%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "300ms" }} />

              {(en ? [
                { y: 165, icon: "⚡", title: "Speed", desc: "Evaluated 200 million positions per second" },
                { y: 225, icon: "🧮", title: "Algorithm", desc: "Alpha-beta pruning: discard bad branches early" },
                { y: 285, icon: "📊", title: "Database", desc: "700,000 grandmaster games for opening & endgame" },
                { y: 345, icon: "⚙️", title: "Hardware", desc: "256 custom chess chips + RS/6000 SP supercomputer" },
              ] : [
                { y: 165, icon: "⚡", title: "Velocidad", desc: "Evaluaba 200 millones de posiciones por segundo" },
                { y: 225, icon: "🧮", title: "Algoritmo", desc: "Poda alfa-beta: descartar ramas malas temprano" },
                { y: 285, icon: "📊", title: "Base de datos", desc: "700,000 partidas de grandes maestros para apertura y final" },
                { y: 345, icon: "⚙️", title: "Hardware", desc: "256 chips de ajedrez + supercomputadora RS/6000 SP" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${(i+1)*250}ms` }}>
                  <rect x="120" y={item.y} width="560" height="48" rx="12" fill="hsl(0,0%,7%)" stroke="hsl(210,40%,25%)" strokeWidth="1" />
                  <text x="155" y={item.y + 30} fontSize="22">{item.icon}</text>
                  <text x="190" y={item.y + 22} fill="hsl(210,60%,60%)" fontSize="13" fontWeight="bold">{item.title}</text>
                  <text x="290" y={item.y + 22} fill="hsl(0,0%,58%)" fontSize="12">— {item.desc}</text>
                </g>
              ))}

              <rect x="200" y="420" width="400" height="45" rx="14" fill="hsl(210,40%,8%)" stroke="hsl(210,50%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <text x="400" y="448" textAnchor="middle" fill="hsl(210,70%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? 'It didn\'t "think" — it calculated faster than any human' : 'No "pensaba" — calculaba más rápido que cualquier humano'}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "Brute Force vs. Intelligence" : "Fuerza Bruta vs. Inteligencia"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Was Deep Blue really intelligent?" : "¿Era Deep Blue realmente inteligente?"}</text>

              {/* Comparison */}
              <rect x="60" y="100" width="320" height="250" rx="16" fill="hsl(210,20%,6%)" stroke="hsl(210,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="220" y="135" textAnchor="middle" fill="hsl(210,70%,60%)" fontSize="16" fontWeight="bold">{en ? "🖥️ Deep Blue" : "🖥️ Deep Blue"}</text>
              {(en ? [
                "✅ Played chess at superhuman level",
                "❌ Couldn't play checkers",
                "❌ Couldn't have a conversation",
                "❌ No creativity or intuition",
                "❌ No understanding of the game",
              ] : [
                "✅ Jugaba ajedrez a nivel sobrehumano",
                "❌ No podía jugar damas",
                "❌ No podía tener una conversación",
                "❌ Sin creatividad ni intuición",
                "❌ Sin comprensión del juego",
              ]).map((line, i) => (
                <text key={i} x="90" y={165 + i * 30} fill={line.startsWith("✅") ? "hsl(120,40%,55%)" : "hsl(0,50%,55%)"} fontSize="11" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+1)*150}ms` }}>{line}</text>
              ))}

              <rect x="420" y="100" width="320" height="250" rx="16" fill="hsl(45,15%,6%)" stroke="hsl(45,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }} />
              <text x="580" y="135" textAnchor="middle" fill="hsl(45,70%,60%)" fontSize="16" fontWeight="bold">{en ? "♟️ Kasparov" : "♟️ Kasparov"}</text>
              {(en ? [
                "✅ Strategic intuition",
                "✅ Creative, original ideas",
                "✅ Understood why moves work",
                "✅ Could play any board game",
                "✅ Could teach and explain chess",
              ] : [
                "✅ Intuición estratégica",
                "✅ Ideas creativas y originales",
                "✅ Entendía por qué funcionan las jugadas",
                "✅ Podía jugar cualquier juego de mesa",
                "✅ Podía enseñar y explicar ajedrez",
              ]).map((line, i) => (
                <text key={i} x="450" y={165 + i * 30} fill="hsl(45,60%,55%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+2)*150}ms` }}>{line}</text>
              ))}

              <rect x="150" y="380" width="500" height="65" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(280,40%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }} />
              <text x="400" y="405" textAnchor="middle" fill="hsl(280,50%,60%)" fontSize="14" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "Deep Blue was ANI: Artificial Narrow Intelligence" : "Deep Blue era ANI: Inteligencia Artificial Estrecha"}</text>
              <text x="400" y="425" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Superhuman at ONE task, useless at everything else" : "Sobrehumano en UNA tarea, inútil en todo lo demás"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "The Legacy: From Deep Blue to AlphaGo" : "El Legado: De Deep Blue a AlphaGo"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "How game-playing AI evolved" : "Cómo evolucionó la IA jugadora"}</text>

              {(en ? [
                { year: "1997", name: "Deep Blue", desc: "Brute force chess", approach: "200M pos/sec, no learning", color: "hsl(210,70%,55%)" },
                { year: "2011", name: "Watson", desc: "Won Jeopardy!", approach: "NLP + knowledge retrieval", color: "hsl(180,60%,50%)" },
                { year: "2016", name: "AlphaGo", desc: "Beat Go world champion", approach: "Deep Learning + Monte Carlo", color: "hsl(120,50%,50%)" },
                { year: "2017", name: "AlphaZero", desc: "Mastered chess, Go, shogi", approach: "Self-play only, no human data", color: "hsl(45,70%,55%)" },
                { year: "2020", name: "MuZero", desc: "Learned game rules by itself", approach: "No rules given, learned everything", color: "hsl(280,50%,55%)" },
              ] : [
                { year: "1997", name: "Deep Blue", desc: "Ajedrez por fuerza bruta", approach: "200M pos/seg, sin aprendizaje", color: "hsl(210,70%,55%)" },
                { year: "2011", name: "Watson", desc: "Ganó Jeopardy!", approach: "NLP + recuperación de conocimiento", color: "hsl(180,60%,50%)" },
                { year: "2016", name: "AlphaGo", desc: "Venció al campeón mundial de Go", approach: "Deep Learning + Monte Carlo", color: "hsl(120,50%,50%)" },
                { year: "2017", name: "AlphaZero", desc: "Dominó ajedrez, Go, shogi", approach: "Solo auto-juego, sin datos humanos", color: "hsl(45,70%,55%)" },
                { year: "2020", name: "MuZero", desc: "Aprendió las reglas solo", approach: "Sin reglas dadas, aprendió todo", color: "hsl(280,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x="100" y={100 + i * 72} width="600" height="60" rx="14" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="135" y={135 + i * 72} fill={item.color} fontSize="13" fontWeight="bold">{item.year}</text>
                  <text x="200" y={125 + i * 72} fill={item.color} fontSize="14" fontWeight="bold">{item.name}</text>
                  <text x="200" y={145 + i * 72} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                  <rect x="450" y={113 + i * 72} width="230" height="24" rx="12" fill={item.color} fillOpacity="0.12" />
                  <text x="565" y={130 + i * 72} textAnchor="middle" fill={item.color} fontSize="10" fontWeight="600">{item.approach}</text>
                </g>
              ))}

              <text x="400" y="475" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "From brute force → to self-taught intelligence" : "De fuerza bruta → a inteligencia autodidacta"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#db-blue)" fontSize="24" fontWeight="bold" filter="url(#db-glow-sm)">{en ? "Key Takeaways" : "Conclusiones Clave"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(210,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { icon: "♟️", text: "1997: Deep Blue beat Kasparov 3½–2½", color: "hsl(210,70%,60%)" },
                { icon: "🖥️", text: "It used brute force calculation, not 'thinking'", color: "hsl(180,60%,55%)" },
                { icon: "🎯", text: "Perfect example of ANI: superhuman at ONE task", color: "hsl(45,70%,55%)" },
                { icon: "😰", text: "The psychological battle was as important as the chess", color: "hsl(0,55%,55%)" },
                { icon: "📰", text: "Made AI front-page news worldwide", color: "hsl(120,40%,55%)" },
                { icon: "🔮", text: "Paved the way for AlphaGo, AlphaZero, and AlphaFold", color: "hsl(280,50%,55%)" },
              ] : [
                { icon: "♟️", text: "1997: Deep Blue venció a Kasparov 3½–2½", color: "hsl(210,70%,60%)" },
                { icon: "🖥️", text: "Usaba cálculo por fuerza bruta, no 'pensamiento'", color: "hsl(180,60%,55%)" },
                { icon: "🎯", text: "Ejemplo perfecto de ANI: sobrehumano en UNA tarea", color: "hsl(45,70%,55%)" },
                { icon: "😰", text: "La batalla psicológica fue tan importante como el ajedrez", color: "hsl(0,55%,55%)" },
                { icon: "📰", text: "Puso la IA en portadas de todo el mundo", color: "hsl(120,40%,55%)" },
                { icon: "🔮", text: "Abrió el camino a AlphaGo, AlphaZero y AlphaFold", color: "hsl(280,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={140 + i * 46} fontSize="22">{item.icon}</text>
                  <text x="180" y={140 + i * 46} fill={item.color} fontSize="14" fontWeight="500">{item.text}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(210,70%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
