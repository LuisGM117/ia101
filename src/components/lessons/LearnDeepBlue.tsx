import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnDeepBlue() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Deep Blue vs. Kasparov</h2>
        <p className="text-muted-foreground text-lg">{en ? "The first time a machine beat the world chess champion (1997)" : "La primera vez que una máquina venció al campeón mundial de ajedrez (1997)"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="22" fontWeight="bold">{en ? "The Match of the Century" : "El Duelo del Siglo"}</text>
              <rect x="80" y="100" width="260" height="200" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(210,80%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="160" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">🖥️</text>
              <text x="210" y="210" textAnchor="middle" fill="hsl(210,80%,70%)" fontSize="16" fontWeight="bold">Deep Blue (IBM)</text>
              <text x="210" y="235" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{en ? "200M positions/second" : "200M posiciones/segundo"}</text>
              <text x="210" y="255" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{en ? "1.4 tons of hardware" : "1.4 toneladas de hardware"}</text>
              <text x="400" y="200" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="30" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-900">VS</text>
              <rect x="460" y="100" width="260" height="200" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(45,80%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="590" y="160" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">♟️</text>
              <text x="590" y="210" textAnchor="middle" fill="hsl(45,80%,70%)" fontSize="16" fontWeight="bold">Garry Kasparov</text>
              <text x="590" y="235" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{en ? "World champion #1" : "Campeón mundial #1"}</text>
              <text x="590" y="255" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{en ? "ELO: 2851 (record)" : "ELO: 2851 (récord)"}</text>
              <text x="400" y="370" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "May 1997, New York" : "Mayo 1997, Nueva York"}</text>
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "6 games, the whole world watching" : "6 partidas, el mundo entero mirando"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="22" fontWeight="bold">{en ? "The Match" : "El Match"}</text>
              {(en ? [
                { y: 120, game: "Game 1", result: "Kasparov wins", color: "hsl(45,80%,55%)", icon: "👑" },
                { y: 170, game: "Game 2", result: "Deep Blue wins (key moment)", color: "hsl(210,80%,55%)", icon: "🖥️" },
                { y: 220, game: "Game 3", result: "Draw", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 270, game: "Game 4", result: "Draw", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 320, game: "Game 5", result: "Draw", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 370, game: "Game 6", result: "Deep Blue wins → 3½–2½", color: "hsl(210,80%,55%)", icon: "🏆" },
              ] : [
                { y: 120, game: "Partida 1", result: "Kasparov gana", color: "hsl(45,80%,55%)", icon: "👑" },
                { y: 170, game: "Partida 2", result: "Deep Blue gana (momento clave)", color: "hsl(210,80%,55%)", icon: "🖥️" },
                { y: 220, game: "Partida 3", result: "Empate", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 270, game: "Partida 4", result: "Empate", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 320, game: "Partida 5", result: "Empate", color: "hsl(0,0%,55%)", icon: "🤝" },
                { y: 370, game: "Partida 6", result: "Deep Blue gana → 3½-2½", color: "hsl(210,80%,55%)", icon: "🏆" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="180" y={item.y} fill="hsl(0,0%,60%)" fontSize="14" fontWeight="600">{item.game}</text>
                  <text x="340" y={item.y} fontSize="18">{item.icon}</text>
                  <text x="370" y={item.y} fill={item.color} fontSize="14">{item.result}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(210,80%,60%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "The machine beat the best human!" : "¡La máquina venció al mejor humano!"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="22" fontWeight="bold">{en ? "How Did Deep Blue Work?" : "¿Cómo funcionaba Deep Blue?"}</text>
              {(en ? [
                { y: 130, icon: "🔢", text: "Brute force: evaluated 200 million positions/second" },
                { y: 190, icon: "📊", text: "Database of thousands of historical chess games" },
                { y: 250, icon: "⚙️", text: "Specialized chips designed only for chess" },
                { y: 310, icon: "🧑‍💻", text: "Team of grandmasters tuning parameters between games" },
              ] : [
                { y: 130, icon: "🔢", text: "Fuerza bruta: evaluaba 200 millones de posiciones/segundo" },
                { y: 190, icon: "📊", text: "Base de datos de miles de partidas históricas de ajedrez" },
                { y: 250, icon: "⚙️", text: "Chips especializados diseñados solo para ajedrez" },
                { y: 310, icon: "🧑‍💻", text: "Equipo de grandes maestros ajustando parámetros entre partidas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="130" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="175" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <rect x="150" y="370" width="500" height="50" rx="12" fill="hsl(210,80%,8%)" stroke="hsl(210,80%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="400" textAnchor="middle" fill="hsl(210,80%,65%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? 'It didn\'t "think" — it calculated faster than any human' : 'No "pensaba" — calculaba más rápido que cualquier humano'}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(210,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "♟️", text: "1997: Deep Blue beat Kasparov 3½–2½" },
                { y: 200, icon: "🖥️", text: "It used brute force, not real intelligence" },
                { y: 250, icon: "📰", text: "Media milestone: AI made world headlines" },
                { y: 300, icon: "🎯", text: "It only played chess (a perfect example of ANI)" },
                { y: 350, icon: "🔮", text: "It paved the way for AlphaGo and AlphaFold" },
              ] : [
                { y: 150, icon: "♟️", text: "1997: Deep Blue venció a Kasparov 3½-2½" },
                { y: 200, icon: "🖥️", text: "Usaba fuerza bruta, no inteligencia real" },
                { y: 250, icon: "📰", text: "Hito mediático: la IA llegó a portadas mundiales" },
                { y: 300, icon: "🎯", text: "Solo jugaba ajedrez (ejemplo perfecto de ANI)" },
                { y: 350, icon: "🔮", text: "Abrió el camino a AlphaGo y AlphaFold" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(210,80%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
