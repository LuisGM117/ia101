import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnRefuerzo() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Reinforcement Learning (RL)" : "Aprendizaje por Refuerzo (RL)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Learning through rewards and penalties, like training a dog" : "Aprender a base de premios y castigos, como entrenar a un perro"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr3" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "The Reinforcement Cycle" : "El Ciclo de Refuerzo"}</text>
              <rect x="100" y="180" width="150" height="100" rx="16" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="175" y="225" textAnchor="middle" fontSize="30">🤖</text>
              <text x="175" y="260" textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="14" fontWeight="600">{en ? "Agent" : "Agente"}</text>
              <rect x="550" y="180" width="150" height="100" rx="16" fill="hsl(200, 50%, 12%)" stroke="hsl(200, 50%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="625" y="225" textAnchor="middle" fontSize="30">🌍</text>
              <text x="625" y="260" textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="14" fontWeight="600">{en ? "Environment" : "Entorno"}</text>
              <path d="M 250 210 Q 400 130 550 210" fill="none" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr3)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="400" y="155" textAnchor="middle" fill="hsl(25, 100%, 60%)" fontSize="13" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700">{en ? "Action" : "Acción"}</text>
              <path d="M 550 260 Q 400 340 250 260" fill="none" stroke="hsl(120, 50%, 50%)" strokeWidth="2" markerEnd="url(#arr3)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="330" textAnchor="middle" fill="hsl(120, 50%, 60%)" fontSize="13" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">{en ? "Reward + State" : "Recompensa + Estado"}</text>
              <text x="400" y="420" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "The agent acts → receives reward or penalty → adjusts strategy" : "El agente actúa → recibe premio o castigo → ajusta su estrategia"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 45%)" fontSize="13">{en ? "Repeats millions of times until mastering the task" : "Repite millones de veces hasta dominar la tarea"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Analogy: Training a Dog" : "Analogía: Entrenar un Perro"}</text>
              {(en ? [
                { y: 140, icon: "🐕", action: "Dog sits", result: "🦴 Treat!", color: "hsl(120, 50%, 40%)" },
                { y: 220, icon: "🐕", action: "Dog chews the couch", result: "❌ No treat", color: "hsl(0, 60%, 40%)" },
                { y: 300, icon: "🐕", action: "Dog fetches the ball", result: "🦴 Treat!", color: "hsl(120, 50%, 40%)" },
              ] : [
                { y: 140, icon: "🐕", action: "Perro se sienta", result: "🦴 ¡Premio!", color: "hsl(120, 50%, 40%)" },
                { y: 220, icon: "🐕", action: "Perro muerde el sofá", result: "❌ Sin premio", color: "hsl(0, 60%, 40%)" },
                { y: 300, icon: "🐕", action: "Perro trae la pelota", result: "🦴 ¡Premio!", color: "hsl(120, 50%, 40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="100" y={item.y - 15} width="600" height="60" rx="12" fill="hsl(0, 0%, 10%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="150" y={item.y + 25} textAnchor="middle" fontSize="25">{item.icon}</text>
                  <text x="350" y={item.y + 22} textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="15">{item.action}</text>
                  <text x="600" y={item.y + 22} textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="15">{item.result}</text>
                </g>
              ))}
              <rect x="150" y="380" width="500" height="50" rx="10" fill="hsl(25, 100%, 10%)" stroke="hsl(25, 100%, 30%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="410" textAnchor="middle" fill="hsl(0, 0%, 75%)" fontSize="14">{en ? "Over time, the dog (agent) learns which actions earn rewards" : "Con el tiempo, el perro (agente) aprende qué acciones dan premio"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Famous Examples" : "Ejemplos Famosos"}</text>
              {(en ? [
                { x: 200, y: 180, icon: "🎮", title: "AlphaGo (2016)", desc: "Defeated the world champion of Go" },
                { x: 600, y: 180, icon: "🤖", title: "Robots", desc: "Learn to walk on their own" },
                { x: 200, y: 340, icon: "🚗", title: "Self-driving cars", desc: "Learn to drive" },
                { x: 600, y: 340, icon: "💬", title: "ChatGPT (RLHF)", desc: "Learns from human feedback" },
              ] : [
                { x: 200, y: 180, icon: "🎮", title: "AlphaGo (2016)", desc: "Venció al campeón mundial de Go" },
                { x: 600, y: 180, icon: "🤖", title: "Robots", desc: "Aprenden a caminar solos" },
                { x: 200, y: 340, icon: "🚗", title: "Autos autónomos", desc: "Aprenden a conducir" },
                { x: 600, y: 340, icon: "💬", title: "ChatGPT (RLHF)", desc: "Aprende de feedback humano" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 55} width="220" height="110" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 10} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 18} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 38} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "🔄", text: "Cycle: Action → Reward → Adjust → Repeat" },
                { y: 210, icon: "🐕", text: "Like training a dog with treats and corrections" },
                { y: 260, icon: "🎮", text: "Ideal for games, robotics, navigation" },
                { y: 310, icon: "⚡", text: "Doesn't need historical data — learns by trying" },
                { y: 360, icon: "💡", text: "Foundation of RLHF used to align ChatGPT" },
              ] : [
                { y: 160, icon: "🔄", text: "Ciclo: Acción → Recompensa → Ajuste → Repetir" },
                { y: 210, icon: "🐕", text: "Como entrenar un perro con premios y castigos" },
                { y: 260, icon: "🎮", text: "Ideal para juegos, robótica, navegación" },
                { y: 310, icon: "⚡", text: "No necesita datos históricos — aprende probando" },
                { y: 360, icon: "💡", text: "Base del RLHF usado para alinear ChatGPT" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0, 0%, 85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="15" fontWeight="600">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
