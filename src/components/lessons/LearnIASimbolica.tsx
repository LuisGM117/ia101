import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIASimbolica() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Symbolic AI (GOFAI)" : "IA Simbólica (GOFAI)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Good Old-Fashioned AI — Classic rule-based intelligence" : "Good Old-Fashioned AI — La inteligencia clásica basada en reglas"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowPurple"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradSym" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(270,30%,8%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="ruleGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="hsl(270,60%,20%)" /><stop offset="100%" stopColor="hsl(270,40%,12%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradSym)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "What Is Symbolic AI?" : "¿Qué es la IA Simbólica?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The first approach to building artificial intelligence" : "El primer enfoque para construir inteligencia artificial"}</text>

              {/* Central concept */}
              <rect x="200" y="110" width="400" height="80" rx="16" fill="hsl(270,30%,12%)" stroke="hsl(270,70%,40%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="400" y="145" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="18" fontWeight="bold" fontFamily="monospace" opacity={animate?1:0} className="transition-opacity duration-500">{en ? '"IF X happens → THEN do Y"' : '"IF pasa X → THEN haz Y"'}</text>
              <text x="400" y="175" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "Rules manually written by human experts" : "Reglas escritas manualmente por expertos humanos"}</text>

              {/* Flow: Human → Rules → Output */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="80" y="240" width="140" height="80" rx="14" fill="hsl(270,20%,10%)" stroke="hsl(270,50%,30%)" strokeWidth="1" />
                <text x="150" y="275" textAnchor="middle" fontSize="28">👨‍💻</text>
                <text x="150" y="305" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">{en ? "Expert" : "Experto"}</text>
              </g>
              <text x="260" y="280" textAnchor="middle" fill="hsl(270,70%,55%)" fontSize="22" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "700ms" }}>→</text>
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="290" y="240" width="220" height="80" rx="14" fill="hsl(270,30%,12%)" stroke="hsl(270,70%,40%)" strokeWidth="1.5" />
                <text x="400" y="270" textAnchor="middle" fontSize="20">📋</text>
                <text x="400" y="295" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="13" fontWeight="600">{en ? "Rule Engine" : "Motor de Reglas"}</text>
              </g>
              <text x="550" y="280" textAnchor="middle" fill="hsl(270,70%,55%)" fontSize="22" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}>→</text>
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1100ms" }}>
                <rect x="580" y="240" width="140" height="80" rx="14" fill="hsl(270,20%,10%)" stroke="hsl(270,50%,30%)" strokeWidth="1" />
                <text x="650" y="275" textAnchor="middle" fontSize="28">✅</text>
                <text x="650" y="305" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">{en ? "Decision" : "Decisión"}</text>
              </g>

              <rect x="150" y="370" width="500" height="50" rx="12" fill="hsl(0,0%,8%)" stroke="hsl(270,40%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }} />
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "It doesn't learn from data — it only follows explicit instructions" : "No aprende de datos — solo sigue instrucciones explícitas"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "How Do the Rules Work?" : "¿Cómo funcionan las reglas?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "A chain of IF/THEN logic — like a decision tree" : "Una cadena de lógica IF/THEN — como un árbol de decisiones"}</text>

              {/* Decision tree */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="300" y="110" width="200" height="45" rx="10" fill="url(#ruleGrad)" stroke="hsl(270,60%,40%)" strokeWidth="1" />
                <text x="400" y="138" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="13" fontFamily="monospace">{en ? "IF fever > 38°C" : "IF fiebre > 38°C"}</text>
              </g>

              <line x1="350" y1="155" x2="250" y2="195" stroke="hsl(270,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }} />
              <line x1="450" y1="155" x2="550" y2="195" stroke="hsl(270,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }} />
              <text x="290" y="180" fill="hsl(150,60%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }}>{en ? "YES" : "SÍ"}</text>
              <text x="490" y="180" fill="hsl(0,60%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }}>NO</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "700ms" }}>
                <rect x="150" y="195" width="200" height="45" rx="10" fill="url(#ruleGrad)" stroke="hsl(270,60%,35%)" strokeWidth="1" />
                <text x="250" y="223" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="13" fontFamily="monospace">{en ? "AND headache?" : "AND dolor_cabeza?"}</text>
              </g>
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "700ms" }}>
                <rect x="450" y="195" width="200" height="45" rx="10" fill="hsl(0,0%,12%)" stroke="hsl(0,0%,25%)" strokeWidth="1" />
                <text x="550" y="223" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13">{en ? "Check other rules..." : "Verificar otras reglas..."}</text>
              </g>

              <line x1="200" y1="240" x2="150" y2="280" stroke="hsl(270,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }} />
              <line x1="300" y1="240" x2="350" y2="280" stroke="hsl(270,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }} />

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                <rect x="60" y="280" width="180" height="50" rx="12" fill="hsl(150,30%,12%)" stroke="hsl(150,60%,35%)" strokeWidth="1.5" />
                <text x="150" y="310" textAnchor="middle" fill="hsl(150,60%,60%)" fontSize="14" fontWeight="bold">{en ? "THEN → Flu" : "THEN → Gripe"}</text>
              </g>
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                <rect x="270" y="280" width="180" height="50" rx="12" fill="hsl(30,30%,12%)" stroke="hsl(30,60%,35%)" strokeWidth="1.5" />
                <text x="360" y="310" textAnchor="middle" fill="hsl(30,60%,60%)" fontSize="14" fontWeight="bold">{en ? "THEN → Infection" : "THEN → Infección"}</text>
              </g>

              <rect x="120" y="380" width="560" height="50" rx="12" fill="hsl(0,0%,8%)" stroke="hsl(270,40%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }} />
              <text x="400" y="410" textAnchor="middle" fill="hsl(270,70%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "Every possible scenario must be pre-programmed" : "Cada escenario posible debe estar pre-programado"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "Real Example: MYCIN (1976)" : "Ejemplo Real: MYCIN (1976)"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "One of the first medical expert systems ever built" : "Uno de los primeros sistemas expertos médicos jamás construido"}</text>

              {/* Architecture diagram */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="80" y="110" width="160" height="120" rx="14" fill="hsl(270,20%,10%)" stroke="hsl(270,50%,30%)" strokeWidth="1" />
                <text x="160" y="155" textAnchor="middle" fontSize="35">👨‍⚕️</text>
                <text x="160" y="185" textAnchor="middle" fill="hsl(270,70%,60%)" fontSize="12" fontWeight="600">{en ? "Human Expert" : "Experto Humano"}</text>
                <text x="160" y="205" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{en ? "Writes 600+ rules" : "Escribe 600+ reglas"}</text>
              </g>

              <text x="280" y="170" fill="hsl(270,70%,50%)" fontSize="22" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }}>→</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="310" y="100" width="240" height="150" rx="14" fill="hsl(270,25%,10%)" stroke="hsl(270,70%,35%)" strokeWidth="1.5" />
                <text x="430" y="130" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="14" fontWeight="bold">MYCIN</text>
                {(en ? [
                  "IF gram = negative",
                  "AND morphology = rod",
                  "AND patient = immunocomp",
                  "THEN bacteria = Pseudo",
                  "  confidence = 0.8",
                ] : [
                  "IF gram = negativo",
                  "AND morfología = bastón",
                  "AND paciente = inmunocomp",
                  "THEN bacteria = Pseudo",
                  "  confianza = 0.8",
                ]).map((line, i) => (
                  <text key={i} x="325" y={152+i*17} fill="hsl(0,0%,60%)" fontSize="10" fontFamily="monospace">{line}</text>
                ))}
              </g>

              <text x="590" y="170" fill="hsl(270,70%,50%)" fontSize="22" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "700ms" }}>→</text>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="620" y="110" width="120" height="120" rx="14" fill="hsl(150,20%,10%)" stroke="hsl(150,50%,35%)" strokeWidth="1" />
                <text x="680" y="155" textAnchor="middle" fontSize="35">💊</text>
                <text x="680" y="185" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="12" fontWeight="600">{en ? "Diagnosis" : "Diagnóstico"}</text>
                <text x="680" y="205" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{en ? "+ treatment" : "+ tratamiento"}</text>
              </g>

              {/* Stats */}
              {(en ? [
                { x: 200, stat: "600+", label: "rules" },
                { x: 400, stat: "69%", label: "accuracy" },
                { x: 600, stat: "65%", label: "human doctors avg" },
              ] : [
                { x: 200, stat: "600+", label: "reglas" },
                { x: 400, stat: "69%", label: "precisión" },
                { x: 600, stat: "65%", label: "promedio doctores" },
              ]).map((s, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${1000+i*250}ms` }}>
                  <text x={s.x} y="320" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="28" fontWeight="bold">{s.stat}</text>
                  <text x={s.x} y="342" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{s.label}</text>
                </g>
              ))}

              <rect x="120" y="380" width="560" height="50" rx="12" fill="hsl(270,15%,8%)" stroke="hsl(270,50%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }} />
              <text x="400" y="410" textAnchor="middle" fill="hsl(270,70%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "MYCIN outperformed most human doctors — but was never deployed" : "MYCIN superó a la mayoría de los doctores — pero nunca se desplegó"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "The Golden Age: Expert Systems" : "La Edad Dorada: Sistemas Expertos"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "1980s: Companies bet big on Symbolic AI" : "1980s: Las empresas apostaron fuerte por la IA Simbólica"}</text>

              {(en ? [
                { x: 130, icon: "🏥", label: "Medicine", sub: "MYCIN, CADUCEUS", desc: "Diagnose diseases" },
                { x: 310, icon: "⚖️", label: "Law", sub: "Legal reasoning", desc: "Analyze contracts" },
                { x: 490, icon: "🔧", label: "Engineering", sub: "XCON (DEC)", desc: "Configure computers" },
                { x: 670, icon: "💰", label: "Finance", sub: "Risk analysis", desc: "Evaluate loans" },
              ] : [
                { x: 130, icon: "🏥", label: "Medicina", sub: "MYCIN, CADUCEUS", desc: "Diagnosticar enfermedades" },
                { x: 310, icon: "⚖️", label: "Derecho", sub: "Razonamiento legal", desc: "Analizar contratos" },
                { x: 490, icon: "🔧", label: "Ingeniería", sub: "XCON (DEC)", desc: "Configurar computadoras" },
                { x: 670, icon: "💰", label: "Finanzas", sub: "Análisis de riesgo", desc: "Evaluar préstamos" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={item.x-65} y="110" width="130" height="140" rx="14" fill="hsl(270,15%,9%)" stroke="hsl(270,50%,30%)" strokeWidth="1" />
                  <text x={item.x} y="150" textAnchor="middle" fontSize="30">{item.icon}</text>
                  <text x={item.x} y="178" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="13" fontWeight="700">{item.label}</text>
                  <text x={item.x} y="198" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="10">{item.sub}</text>
                  <text x={item.x} y="218" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="9">{item.desc}</text>
                </g>
              ))}

              {/* Market size */}
              <rect x="150" y="290" width="500" height="80" rx="14" fill="hsl(270,20%,8%)" stroke="hsl(270,60%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1100ms" }} />
              <text x="400" y="320" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1100ms" }}>{en ? "Market peaked at $1 billion/year (1987)" : "El mercado alcanzó $1 billón/año (1987)"}</text>
              <text x="400" y="348" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1100ms" }}>{en ? "XCON saved DEC $40 million/year in configuration costs" : "XCON ahorró a DEC $40 millones/año en costos de configuración"}</text>

              <text x="400" y="420" textAnchor="middle" fill="hsl(0,50%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "But then... the collapse came" : "Pero entonces... llegó el colapso"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "Why Did It Fail?" : "¿Por qué fracasó?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The fundamental limitations of rule-based AI" : "Las limitaciones fundamentales de la IA basada en reglas"}</text>

              {(en ? [
                { y: 115, icon: "💥", title: "Brittle", desc: "If a single rule is missing, the whole system fails", severity: 5 },
                { y: 175, icon: "📝", title: "Manual & Slow", desc: "Every rule must be written by a human — takes years", severity: 4 },
                { y: 235, icon: "🌊", title: "Doesn't Scale", desc: "Real world has infinite combinations — impossible to cover all", severity: 5 },
                { y: 295, icon: "🧊", title: "Rigid", desc: "Cannot adapt to new situations or unexpected inputs", severity: 4 },
                { y: 355, icon: "🔧", title: "Maintenance Hell", desc: "10,000+ rules become impossible to update or debug", severity: 5 },
              ] : [
                { y: 115, icon: "💥", title: "Frágil", desc: "Si falta una sola regla, todo el sistema falla", severity: 5 },
                { y: 175, icon: "📝", title: "Manual y Lento", desc: "Cada regla debe ser escrita por un humano — toma años", severity: 4 },
                { y: 235, icon: "🌊", title: "No Escala", desc: "El mundo real tiene infinitas combinaciones — imposible cubrirlas", severity: 5 },
                { y: 295, icon: "🧊", title: "Rígida", desc: "No puede adaptarse a situaciones nuevas o entradas inesperadas", severity: 4 },
                { y: 355, icon: "🔧", title: "Infierno de Mantenimiento", desc: "10,000+ reglas se vuelven imposibles de actualizar o depurar", severity: 5 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x="90" y={item.y-18} width="530" height="48" rx="10" fill="hsl(0,0%,9%)" stroke="hsl(0,50%,30%)" strokeWidth="0.8" />
                  <text x="125" y={item.y+5} fontSize="20">{item.icon}</text>
                  <text x="158" y={item.y-1} fill="hsl(0,60%,60%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="158" y={item.y+17} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                  {/* Severity dots */}
                  {Array.from({ length: 5 }).map((_, j) => (
                    <circle key={j} cx={650+j*18} cy={item.y} r="5" fill={j < item.severity ? "hsl(0,60%,45%)" : "hsl(0,0%,15%)"} />
                  ))}
                </g>
              ))}

              <text x="400" y="440" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "These problems triggered the 2nd AI Winter (1987-1993)" : "Estos problemas desencadenaron el 2do Invierno IA (1987-1993)"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "Symbolic AI vs Machine Learning" : "IA Simbólica vs Machine Learning"}</text>

              <rect x="60" y="90" width="320" height="320" rx="16" fill="hsl(270,15%,8%)" stroke="hsl(270,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="420" y="90" width="320" height="320" rx="16" fill="hsl(150,15%,8%)" stroke="hsl(150,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              <text x="220" y="120" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "Symbolic AI" : "IA Simbólica"} 📜</text>
              <text x="580" y="120" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">Machine Learning 🧠</text>

              {(en ? [
                { y: 160, sym: "Rules written by humans", ml: "Rules learned from data" },
                { y: 195, sym: "Explicit knowledge", ml: "Implicit patterns" },
                { y: 230, sym: "Transparent (explainable)", ml: "Often a 'black box'" },
                { y: 265, sym: "Breaks with edge cases", ml: "Handles ambiguity better" },
                { y: 300, sym: "Needs domain experts", ml: "Needs data + compute" },
                { y: 335, sym: "Fixed after deployment", ml: "Improves with more data" },
                { y: 370, sym: "1950s-1980s dominant", ml: "2012+ dominant" },
              ] : [
                { y: 160, sym: "Reglas escritas por humanos", ml: "Reglas aprendidas de datos" },
                { y: 195, sym: "Conocimiento explícito", ml: "Patrones implícitos" },
                { y: 230, sym: "Transparente (explicable)", ml: "A menudo 'caja negra'" },
                { y: 265, sym: "Se rompe con casos borde", ml: "Maneja ambigüedad mejor" },
                { y: 300, sym: "Necesita expertos del dominio", ml: "Necesita datos + cómputo" },
                { y: 335, sym: "Fija después de desplegar", ml: "Mejora con más datos" },
                { y: 370, sym: "Dominante 1950s-1980s", ml: "Dominante 2012+" },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*150}ms` }}>
                  <text x="85" y={row.y} fill="hsl(0,0%,60%)" fontSize="11">{row.sym}</text>
                  <text x="445" y={row.y} fill="hsl(0,0%,75%)" fontSize="11">{row.ml}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "ML replaced Symbolic AI by learning rules automatically" : "ML reemplazó la IA Simbólica al aprender reglas automáticamente"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowPurple)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(270,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "📜", text: "GOFAI = IF/THEN rules written by human experts" },
                { y: 180, icon: "🏥", text: "Used in expert systems: medicine, law, engineering" },
                { y: 225, icon: "🏆", text: "MYCIN (1976) outperformed most doctors" },
                { y: 270, icon: "💥", text: "Failed because rules don't scale to the real world" },
                { y: 315, icon: "🔄", text: "Replaced by Machine Learning (learns from data)" },
                { y: 360, icon: "📚", text: "It was the foundational basis of all modern AI" },
              ] : [
                { y: 135, icon: "📜", text: "GOFAI = reglas IF/THEN escritas por expertos humanos" },
                { y: 180, icon: "🏥", text: "Usada en sistemas expertos: medicina, derecho, ingeniería" },
                { y: 225, icon: "🏆", text: "MYCIN (1976) superó a la mayoría de los doctores" },
                { y: 270, icon: "💥", text: "Fracasó porque las reglas no escalan al mundo real" },
                { y: 315, icon: "🔄", text: "Reemplazada por Machine Learning (aprende de datos)" },
                { y: 360, icon: "📚", text: "Fue la base fundacional de toda la IA moderna" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(270,70%,65%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
