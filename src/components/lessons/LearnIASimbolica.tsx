import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIASimbolica() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Symbolic AI (GOFAI)" : "IA Simbólica (GOFAI)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Good Old-Fashioned AI — Classic rule-based AI" : "Good Old-Fashioned AI — La IA clásica basada en reglas lógicas"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="500" stroke="hsl(0, 0%, 15%)" strokeWidth="0.5" />
          ))}
          <defs>
            <marker id="arr" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "What Is Symbolic AI?" : "¿Qué es la IA Simbólica?"}</text>
              <rect x="200" y="130" width="400" height="80" rx="14" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="400" y="165" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="16" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-500">
                {en ? '"If X happens → then do Y"' : '"Si pasa X → entonces haz Y"'}
              </text>
              <text x="400" y="195" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="13" opacity={animate ? 1 : 0} className="transition-opacity duration-500">
                {en ? "Rules manually written by humans" : "Reglas escritas manualmente por humanos"}
              </text>
              <line x1="400" y1="220" x2="400" y2="270" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              {[
                { x: 200, label: en ? "IF fever > 38°" : "IF fiebre > 38°" },
                { x: 400, label: en ? "AND headache" : "AND dolor_cabeza" },
                { x: 600, label: en ? "THEN → flu" : "THEN → gripe" },
              ].map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 2) * 200}ms` }}>
                  <rect x={item.x - 95} y="280" width="190" height="50" rx="10" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 25%)" strokeWidth="1" />
                  <text x={item.x} y="310" textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="14" fontFamily="monospace">{item.label}</text>
                  {i < 2 && <line x1={item.x + 95} y1="305" x2={item.x + 105} y2="305" stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr)" />}
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "A programmer defines EACH rule by hand" : "Un programador define CADA regla a mano"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 45%)" fontSize="13">{en ? "It doesn't learn from data — it only follows explicit instructions" : "No aprende de datos — solo sigue instrucciones explícitas"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Example: Medical Expert System" : "Ejemplo: Sistema Experto Médico"}</text>
              <text x="150" y="130" textAnchor="middle" fontSize="45" opacity={animate ? 1 : 0} className="transition-opacity duration-500">👨‍⚕️</text>
              <text x="150" y="170" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="12">{en ? "Human expert" : "Experto humano"}</text>
              <line x1="210" y1="140" x2="280" y2="140" stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <rect x="290" y="100" width="220" height="180" rx="12" fill="hsl(0, 0%, 10%)" stroke="hsl(25, 100%, 30%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="400" y="130" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="14" fontWeight="bold">{en ? "📋 Rule Base" : "📋 Base de Reglas"}</text>
              {(en ? ["Rule 1: IF cough → ...", "Rule 2: IF fever → ...", "Rule 3: IF pain → ...", "... 10,000+ rules"] : ["Regla 1: IF tos → ...", "Regla 2: IF fiebre → ...", "Regla 3: IF dolor → ...", "... 10,000+ reglas"]).map((rule, i) => (
                <text key={i} x="310" y={160 + i * 25} fill="hsl(0, 0%, 65%)" fontSize="12" fontFamily="monospace" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 1) * 200}ms` }}>
                  {rule}
                </text>
              ))}
              <line x1="400" y1="290" x2="400" y2="330" stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="300" y="340" width="200" height="50" rx="10" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="370" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14">{en ? "Diagnosis: Flu" : "Diagnóstico: Gripe"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "MYCIN (1970s): One of the first medical expert systems" : "MYCIN (1970s): Uno de los primeros sistemas expertos médicos"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Why Was It Replaced?" : "¿Por qué fue reemplazada?"}</text>
              {(en ? [
                { y: 130, icon: "⚠️", title: "Brittle", desc: "If a rule is missing, the system fails completely" },
                { y: 200, icon: "📝", title: "Manual", desc: "Every rule must be written by a human expert" },
                { y: 270, icon: "🌊", title: "Doesn't scale", desc: "The real world has infinite possible combinations" },
                { y: 340, icon: "🧊", title: "Rigid", desc: "Cannot adapt to new or unforeseen situations" },
              ] : [
                { y: 130, icon: "⚠️", title: "Frágil", desc: "Si falta una regla, el sistema falla completamente" },
                { y: 200, icon: "📝", title: "Manual", desc: "Cada regla debe ser escrita por un humano experto" },
                { y: 270, icon: "🌊", title: "No escala", desc: "El mundo real tiene infinitas combinaciones posibles" },
                { y: 340, icon: "🧊", title: "Rígida", desc: "No puede adaptarse a situaciones nuevas o imprevistas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x="120" y={item.y - 20} width="560" height="55" rx="10" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 72%, 40%)" strokeWidth="1" />
                  <text x="160" y={item.y + 10} fontSize="20">{item.icon}</text>
                  <text x="195" y={item.y + 5} fill="hsl(0, 0%, 90%)" fontSize="15" fontWeight="bold">{item.title}</text>
                  <text x="195" y={item.y + 25} fill="hsl(0, 0%, 55%)" fontSize="13">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Machine Learning replaced it: learns rules from data automatically" : "El Machine Learning la reemplazó: aprende reglas de los datos automáticamente"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "📜", text: "GOFAI = IF/THEN rules written by humans" },
                { y: 210, icon: "🏥", text: "Used in expert systems (medicine, law)" },
                { y: 260, icon: "❌", text: "Doesn't learn — only follows explicit instructions" },
                { y: 310, icon: "🔄", text: "Replaced by Machine Learning (learns from data)" },
                { y: 360, icon: "📚", text: "It was the foundational basis of all modern AI" },
              ] : [
                { y: 160, icon: "📜", text: "GOFAI = reglas IF/THEN escritas por humanos" },
                { y: 210, icon: "🏥", text: "Usada en sistemas expertos (medicina, derecho)" },
                { y: 260, icon: "❌", text: "No aprende — solo sigue instrucciones explícitas" },
                { y: 310, icon: "🔄", text: "Reemplazada por Machine Learning (aprende de datos)" },
                { y: 360, icon: "📚", text: "Fue la base fundacional de toda la IA moderna" },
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
