import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnJuegoImitacion() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "The Imitation Game" : "El Juego de la Imitación"}</h2>
        <p className="text-muted-foreground text-lg">{en ? 'The origin of the question "Can machines think?"' : 'El origen de la pregunta "¿pueden las máquinas pensar?"'}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0,10 3.5,0 7" fill="hsl(200,80%,50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="22" fontWeight="bold">{en ? "What Is the Turing Test?" : "¿Qué es el Test de Turing?"}</text>
              <text x="400" y="90" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "Proposed by Alan Turing in 1950" : "Propuesto por Alan Turing en 1950"}</text>
              <rect x="300" y="130" width="200" height="80" rx="16" fill="hsl(200,80%,15%)" stroke="hsl(200,80%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="165" textAnchor="middle" fontSize="30" opacity={animate?1:0} className="transition-opacity duration-500">🤔</text>
              <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700">{en ? '"Can a machine think?"' : '"¿Puede una máquina pensar?"'}</text>
              <text x="400" y="280" textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Turing rephrased the question:" : "Turing reformuló la pregunta:"}</text>
              <rect x="150" y="310" width="500" height="50" rx="12" fill="hsl(200,80%,10%)" stroke="hsl(200,80%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="340" textAnchor="middle" fill="hsl(200,80%,70%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? '"Can a machine pass as human in a conversation?"' : '"¿Puede una máquina hacerse pasar por humano en una conversación?"'}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? 'If a judge cannot tell, the machine "thinks"' : 'Si un juez no puede distinguir, la máquina "piensa"'}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="22" fontWeight="bold">{en ? "The Imitation Game" : "El Juego de la Imitación"}</text>
              <rect x="300" y="80" width="200" height="70" rx="12" fill="hsl(0,0%,12%)" stroke="hsl(200,80%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="110" textAnchor="middle" fontSize="24" opacity={animate?1:0} className="transition-opacity duration-500">👨‍⚖️</text>
              <text x="400" y="138" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">{en ? "JUDGE (Human)" : "JUEZ (Humano)"}</text>
              <line x1="330" y1="150" x2="200" y2="230" stroke="hsl(200,80%,30%)" strokeWidth="2" strokeDasharray="6 4" opacity={animate?1:0} className="transition-opacity duration-700" />
              <line x1="470" y1="150" x2="600" y2="230" stroke="hsl(200,80%,30%)" strokeWidth="2" strokeDasharray="6 4" opacity={animate?1:0} className="transition-opacity duration-700" />
              <rect x="100" y="230" width="200" height="80" rx="12" fill="hsl(120,40%,12%)" stroke="hsl(120,40%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-900" />
              <text x="200" y="265" textAnchor="middle" fontSize="24">🧑</text>
              <text x="200" y="295" textAnchor="middle" fill="hsl(120,40%,70%)" fontSize="13" fontWeight="600">{en ? "Player A (Human)" : "Jugador A (Humano)"}</text>
              <rect x="500" y="230" width="200" height="80" rx="12" fill="hsl(270,40%,12%)" stroke="hsl(270,40%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-900" />
              <text x="600" y="265" textAnchor="middle" fontSize="24">🤖</text>
              <text x="600" y="295" textAnchor="middle" fill="hsl(270,40%,70%)" fontSize="13" fontWeight="600">{en ? "Player B (Machine)" : "Jugador B (Máquina)"}</text>
              <rect x="395" y="170" width="10" height="200" rx="4" fill="hsl(0,0%,20%)" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="410" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="14">{en ? "The judge can only communicate via text" : "El juez solo puede comunicarse por texto"}</text>
              <text x="400" y="440" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="14" fontWeight="600">{en ? 'If the judge cannot tell who is the machine → it "passes the test"' : 'Si no puede distinguir quién es la máquina → la máquina "pasa el test"'}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="22" fontWeight="bold">{en ? "Historical Impact" : "Impacto Histórico"}</text>
              {(en ? [
                { y: 120, icon: "📰", text: '1950: Turing publishes "Computing Machinery and Intelligence"' },
                { y: 180, icon: "💬", text: "ELIZA (1966): first chatbot, fooled some humans" },
                { y: 240, icon: "🏆", text: "Loebner Prize: annual Turing Test competition" },
                { y: 300, icon: "🤖", text: '2014: Eugene Goostman "passes" the test (controversial)' },
                { y: 360, icon: "💡", text: "ChatGPT (2022): renewed debate on real intelligence" },
              ] : [
                { y: 120, icon: "📰", text: '1950: Turing publica "Computing Machinery and Intelligence"' },
                { y: 180, icon: "💬", text: "ELIZA (1966): primer chatbot, engañaba a algunos humanos" },
                { y: 240, icon: "🏆", text: "Premio Loebner: competencia anual del Test de Turing" },
                { y: 300, icon: "🤖", text: '2014: Eugene Goostman "pasa" el test (controvertido)' },
                { y: 360, icon: "💡", text: "ChatGPT (2022): debate renovado sobre inteligencia real" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="130" y={item.y} fontSize="20">{item.icon}</text>
                  <text x="170" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The Test remains a reference 70+ years later" : "El Test sigue siendo referencia 70+ años después"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(200,80%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "🧪", text: "Proposed in 1950 by Alan Turing" },
                { y: 200, icon: "💬", text: "A judge chats with a human and a machine via text" },
                { y: 250, icon: "❓", text: "If the judge can't tell who's the machine → it passes" },
                { y: 300, icon: "🌍", text: "Inspired decades of AI research" },
                { y: 350, icon: "⚡", text: "The debate continues today with LLMs like ChatGPT" },
              ] : [
                { y: 150, icon: "🧪", text: "Propuesto en 1950 por Alan Turing" },
                { y: 200, icon: "💬", text: "Un juez conversa con humano y máquina por texto" },
                { y: 250, icon: "❓", text: "Si no distingue quién es la máquina → pasa el test" },
                { y: 300, icon: "🌍", text: "Inspiró décadas de investigación en IA" },
                { y: 350, icon: "⚡", text: "Hoy el debate sigue con LLMs como ChatGPT" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(200,80%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
