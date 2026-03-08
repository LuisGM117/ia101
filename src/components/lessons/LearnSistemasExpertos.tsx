import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSistemasExpertos() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Expert Systems" : "Sistemas Expertos"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "AIs that mimicked a professional's knowledge" : "IAs que imitaban el conocimiento de un profesional"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">{en ? "What Is an Expert System?" : "¿Qué es un Sistema Experto?"}</text>
              <rect x="200" y="100" width="400" height="120" rx="16" fill="hsl(180,60%,8%)" stroke="hsl(180,60%,30%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="140" textAnchor="middle" fill="hsl(180,60%,70%)" fontSize="15" fontWeight="600">{en ? "Program based on IF → THEN rules" : "Programa basado en reglas SI → ENTONCES"}</text>
              <text x="400" y="170" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">{en ? "Captures a human expert's knowledge" : "Captura el conocimiento de un experto humano"}</text>
              <text x="400" y="195" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "in a very specific domain" : "en un área muy específica"}</text>
              {(en ? [
                { y: 270, text: "IF fever > 38° AND dry cough → possible flu" },
                { y: 310, text: "IF low blood pressure AND dizziness → review medication" },
                { y: 350, text: "IF chest pain AND sweating → cardiac emergency" },
              ] : [
                { y: 270, text: "SI fiebre > 38° Y tos seca → posible gripe" },
                { y: 310, text: "SI presión baja Y mareo → revisar medicación" },
                { y: 350, text: "SI dolor pecho Y sudor → emergencia cardíaca" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*300}ms` }}>
                  <text x="400" y={item.y} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13" fontFamily="monospace">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "MYCIN (1976): diagnosed bacterial infections" : "MYCIN (1976): diagnosticaba infecciones bacterianas"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Commercial Success (1980s)" : "Éxito Comercial (Años 80)"}</text>
              {(en ? [
                { y: 120, icon: "🏭", name: "XCON (DEC)", desc: "Configured computers, saved $40M/year" },
                { y: 190, icon: "🏥", name: "MYCIN", desc: "Better than junior doctors at diagnosis" },
                { y: 260, icon: "⛽", name: "Dipmeter Advisor", desc: "Interpreted oil well data" },
                { y: 330, icon: "💰", name: "Industry", desc: "$1 billion market by 1988" },
              ] : [
                { y: 120, icon: "🏭", name: "XCON (DEC)", desc: "Configuraba computadoras, ahorró $40M/año" },
                { y: 190, icon: "🏥", name: "MYCIN", desc: "Mejor que médicos juniors en diagnóstico" },
                { y: 260, icon: "⛽", name: "Dipmeter Advisor", desc: "Interpretaba datos de pozos petroleros" },
                { y: 330, icon: "💰", name: en ? "Industry" : "Industria", desc: en ? "$1 billion market by 1988" : "Mercado de $1 billón en 1988" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="130" y={item.y} fontSize="28">{item.icon}</text>
                  <text x="175" y={item.y-5} fill="hsl(180,60%,65%)" fontSize="15" fontWeight="600">{item.name}</text>
                  <text x="175" y={item.y+18} fill="hsl(0,0%,65%)" fontSize="13">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "The first real commercial boom of AI" : "El primer boom comercial real de la IA"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Why Did They Fall?" : "¿Por qué cayeron?"}</text>
              {(en ? [
                { y: 140, icon: "📝", text: "Thousands of manual rules, impossible to maintain" },
                { y: 200, icon: "🔒", text: "They didn't learn: they only followed programmed rules" },
                { y: 260, icon: "💻", text: "Required expensive specialized hardware (LISP machines)" },
                { y: 320, icon: "🌍", text: "Couldn't handle real-world uncertainty" },
              ] : [
                { y: 140, icon: "📝", text: "Miles de reglas manuales, imposibles de mantener" },
                { y: 200, icon: "🔒", text: "No aprendían: solo seguían reglas programadas" },
                { y: 260, icon: "💻", text: "Requerían hardware especializado carísimo (LISP machines)" },
                { y: 320, icon: "🌍", text: "No podían manejar incertidumbre del mundo real" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="150" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="195" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Their fall caused the second AI Winter" : "Su caída provocó el segundo Invierno de la IA"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(180,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "📋", text: "IF→THEN rules written by humans" },
                { y: 200, icon: "🏆", text: "Great commercial success in the 1980s" },
                { y: 250, icon: "📉", text: "Impossible to scale and maintain" },
                { y: 300, icon: "🔄", text: "Replaced by Machine Learning (learns from data)" },
                { y: 350, icon: "💡", text: "Lesson: manual rules don't scale" },
              ] : [
                { y: 150, icon: "📋", text: "Reglas SI→ENTONCES escritas por humanos" },
                { y: 200, icon: "🏆", text: "Gran éxito comercial en los años 80" },
                { y: 250, icon: "📉", text: "Imposibles de escalar y mantener" },
                { y: 300, icon: "🔄", text: "Reemplazados por Machine Learning (aprende de datos)" },
                { y: 350, icon: "💡", text: "Lección: reglas manuales no escalan" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(180,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
