import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSistemasExpertos() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Expert Systems" : "Sistemas Expertos"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Programs that captured human expertise in rules" : "Programas que capturaban la experiencia humana en reglas"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="se-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(180,20%,9%)" />
              <stop offset="100%" stopColor="hsl(180,10%,4%)" />
            </linearGradient>
            <linearGradient id="se-cyan" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(180,70%,55%)" />
              <stop offset="100%" stopColor="hsl(200,60%,45%)" />
            </linearGradient>
            <linearGradient id="se-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(45,90%,60%)" />
              <stop offset="100%" stopColor="hsl(35,80%,50%)" />
            </linearGradient>
            <filter id="se-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="se-glow-sm">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#se-bg)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-cyan)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "What Is an Expert System?" : "¿Qué es un Sistema Experto?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "A program that thinks like a specialist" : "Un programa que piensa como un especialista"}</text>

              {/* Architecture diagram */}
              <rect x="250" y="100" width="300" height="60" rx="14" fill="hsl(180,40%,10%)" stroke="hsl(180,60%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" />
              <text x="400" y="137" textAnchor="middle" fill="hsl(180,60%,65%)" fontSize="15" fontWeight="bold">{en ? "👨‍⚕️ Human Expert" : "👨‍⚕️ Experto Humano"}</text>

              <line x1="400" y1="160" x2="400" y2="195" stroke="hsl(180,50%,35%)" strokeWidth="2" markerEnd="url(#se-arrow)" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "300ms" }} />
              <text x="430" y="182" fill="hsl(0,0%,40%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "300ms" }}>{en ? "extracts knowledge" : "extrae conocimiento"}</text>

              <rect x="200" y="195" width="400" height="70" rx="14" fill="hsl(180,50%,8%)" stroke="hsl(180,60%,40%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: "500ms" }} />
              <text x="400" y="225" textAnchor="middle" fill="hsl(180,70%,65%)" fontSize="14" fontWeight="bold">{en ? "🧠 Knowledge Base" : "🧠 Base de Conocimiento"}</text>
              <text x="400" y="248" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Hundreds/thousands of IF → THEN rules" : "Cientos/miles de reglas SI → ENTONCES"}</text>

              <line x1="400" y1="265" x2="400" y2="300" stroke="hsl(180,50%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "700ms" }} />

              <rect x="200" y="300" width="400" height="60" rx="14" fill="hsl(200,40%,8%)" stroke="hsl(200,50%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: "800ms" }} />
              <text x="400" y="337" textAnchor="middle" fill="hsl(200,60%,65%)" fontSize="14" fontWeight="bold">{en ? "⚙️ Inference Engine" : "⚙️ Motor de Inferencia"}</text>

              <line x1="400" y1="360" x2="400" y2="395" stroke="hsl(180,50%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "1000ms" }} />

              <rect x="250" y="395" width="300" height="55" rx="14" fill="hsl(120,30%,8%)" stroke="hsl(120,40%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: "1100ms" }} />
              <text x="400" y="428" textAnchor="middle" fill="hsl(120,50%,60%)" fontSize="14" fontWeight="bold">{en ? "✅ Decision / Recommendation" : "✅ Decisión / Recomendación"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-cyan)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "How Rules Worked" : "Cómo Funcionaban las Reglas"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Example: MYCIN medical diagnosis system (1976)" : "Ejemplo: sistema de diagnóstico médico MYCIN (1976)"}</text>

              {(en ? [
                { rule: "IF fever > 38.5° AND white_cells > 12000", result: "THEN → bacterial infection (0.8 confidence)", color: "hsl(0,55%,55%)" },
                { rule: "IF culture = gram_positive AND shape = cocci", result: "THEN → likely Staphylococcus (0.7)", color: "hsl(45,70%,55%)" },
                { rule: "IF patient_immunocompromised AND fever", result: "THEN → aggressive treatment recommended (0.9)", color: "hsl(280,50%,55%)" },
                { rule: "IF antibiotic_allergy = penicillin", result: "THEN → prescribe erythromycin instead", color: "hsl(120,40%,50%)" },
              ] : [
                { rule: "SI fiebre > 38.5° Y glóbulos_blancos > 12000", result: "ENTONCES → infección bacteriana (confianza 0.8)", color: "hsl(0,55%,55%)" },
                { rule: "SI cultivo = gram_positivo Y forma = cocos", result: "ENTONCES → probable Staphylococcus (0.7)", color: "hsl(45,70%,55%)" },
                { rule: "SI paciente_inmunodeprimido Y fiebre", result: "ENTONCES → tratamiento agresivo recomendado (0.9)", color: "hsl(280,50%,55%)" },
                { rule: "SI alergia_antibiótico = penicilina", result: "ENTONCES → prescribir eritromicina en su lugar", color: "hsl(120,40%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="80" y={100 + i * 85} width="640" height="72" rx="12" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.2" />
                  <text x="110" y={127 + i * 85} fill="hsl(180,50%,60%)" fontSize="12" fontFamily="monospace">{item.rule}</text>
                  <text x="110" y={152 + i * 85} fill={item.color} fontSize="12" fontFamily="monospace" fontWeight="bold">{item.result}</text>
                </g>
              ))}

              <rect x="200" y="440" width="400" height="40" rx="12" fill="hsl(180,40%,8%)" stroke="hsl(180,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <text x="400" y="465" textAnchor="middle" fill="hsl(180,50%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "MYCIN had ~600 rules like these" : "MYCIN tenía ~600 reglas como estas"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-gold)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "The Golden Age (1980-1987)" : "La Edad Dorada (1980-1987)"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Expert Systems became a billion-dollar industry" : "Los Sistemas Expertos se convirtieron en una industria billonaria"}</text>

              {(en ? [
                { icon: "🏭", name: "XCON (DEC)", desc: "Configured computer orders", impact: "Saved $40M/year", color: "hsl(180,60%,50%)" },
                { icon: "🏥", name: "MYCIN (Stanford)", desc: "Diagnosed bacterial infections", impact: "Better than junior doctors", color: "hsl(0,55%,55%)" },
                { icon: "⛽", name: "Dipmeter Advisor", desc: "Interpreted oil well data", impact: "Used by Schlumberger", color: "hsl(45,70%,55%)" },
                { icon: "🏦", name: "Finance Systems", desc: "Loan approvals & risk", impact: "Used by major banks", color: "hsl(120,40%,50%)" },
              ] : [
                { icon: "🏭", name: "XCON (DEC)", desc: "Configuraba pedidos de computadoras", impact: "Ahorró $40M/año", color: "hsl(180,60%,50%)" },
                { icon: "🏥", name: "MYCIN (Stanford)", desc: "Diagnosticaba infecciones bacterianas", impact: "Mejor que médicos juniors", color: "hsl(0,55%,55%)" },
                { icon: "⛽", name: "Dipmeter Advisor", desc: "Interpretaba datos de pozos petroleros", impact: "Usado por Schlumberger", color: "hsl(45,70%,55%)" },
                { icon: "🏦", name: "Sistemas Financieros", desc: "Aprobación de préstamos y riesgo", impact: "Usados por bancos grandes", color: "hsl(120,40%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="100" y={100 + i * 80} width="600" height="68" rx="14" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="140" y={140 + i * 80} fontSize="26">{item.icon}</text>
                  <text x="180" y={128 + i * 80} fill={item.color} fontSize="14" fontWeight="bold">{item.name}</text>
                  <text x="180" y={150 + i * 80} fill="hsl(0,0%,60%)" fontSize="12">{item.desc}</text>
                  <rect x="500" y={115 + i * 80} width="180" height="26" rx="13" fill={item.color} fillOpacity="0.15" />
                  <text x="590" y={133 + i * 80} textAnchor="middle" fill={item.color} fontSize="11" fontWeight="bold">{item.impact}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(45,80%,60%)" fontSize="15" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>💰 {en ? "$1 billion market by 1988" : "Mercado de $1 billón para 1988"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-cyan)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "Expert vs. Machine Learning" : "Experto vs. Machine Learning"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Two fundamentally different approaches" : "Dos enfoques fundamentalmente diferentes"}</text>

              {/* Expert System side */}
              <rect x="60" y="100" width="320" height="310" rx="16" fill="hsl(180,30%,6%)" stroke="hsl(180,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="220" y="135" textAnchor="middle" fill="hsl(180,60%,60%)" fontSize="16" fontWeight="bold">{en ? "📋 Expert System" : "📋 Sistema Experto"}</text>
              {(en ? [
                { label: "Knowledge:", value: "Written by humans" },
                { label: "Method:", value: "IF → THEN rules" },
                { label: "Learning:", value: "❌ Cannot learn" },
                { label: "Uncertainty:", value: "❌ Poor handling" },
                { label: "Scalability:", value: "❌ More rules = chaos" },
                { label: "Transparency:", value: "✅ Explainable" },
              ] : [
                { label: "Conocimiento:", value: "Escrito por humanos" },
                { label: "Método:", value: "Reglas SI → ENTONCES" },
                { label: "Aprendizaje:", value: "❌ No puede aprender" },
                { label: "Incertidumbre:", value: "❌ Mal manejo" },
                { label: "Escalabilidad:", value: "❌ Más reglas = caos" },
                { label: "Transparencia:", value: "✅ Explicable" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+1)*150}ms` }}>
                  <text x="85" y={170 + i * 35} fill="hsl(180,40%,50%)" fontSize="11" fontWeight="600">{item.label}</text>
                  <text x="85" y={185 + i * 35} fill="hsl(0,0%,65%)" fontSize="11">{item.value}</text>
                </g>
              ))}

              {/* ML side */}
              <rect x="420" y="100" width="320" height="310" rx="16" fill="hsl(270,20%,6%)" stroke="hsl(270,40%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "200ms" }} />
              <text x="580" y="135" textAnchor="middle" fill="hsl(270,50%,65%)" fontSize="16" fontWeight="bold">{en ? "🧠 Machine Learning" : "🧠 Machine Learning"}</text>
              {(en ? [
                { label: "Knowledge:", value: "Learned from data" },
                { label: "Method:", value: "Patterns in data" },
                { label: "Learning:", value: "✅ Improves with more data" },
                { label: "Uncertainty:", value: "✅ Handles probabilities" },
                { label: "Scalability:", value: "✅ More data = better" },
                { label: "Transparency:", value: "❌ Black box" },
              ] : [
                { label: "Conocimiento:", value: "Aprendido de datos" },
                { label: "Método:", value: "Patrones en datos" },
                { label: "Aprendizaje:", value: "✅ Mejora con más datos" },
                { label: "Incertidumbre:", value: "✅ Maneja probabilidades" },
                { label: "Escalabilidad:", value: "✅ Más datos = mejor" },
                { label: "Transparencia:", value: "❌ Caja negra" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+2)*150}ms` }}>
                  <text x="445" y={170 + i * 35} fill="hsl(270,40%,60%)" fontSize="11" fontWeight="600">{item.label}</text>
                  <text x="445" y={185 + i * 35} fill="hsl(0,0%,65%)" fontSize="11">{item.value}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "ML eventually replaced Expert Systems for most tasks" : "ML eventualmente reemplazó a los Sistemas Expertos en la mayoría de tareas"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "Why Did They Collapse?" : "¿Por Qué Colapsaron?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "The fatal flaws of expert systems" : "Los defectos fatales de los sistemas expertos"}</text>

              {(en ? [
                { icon: "📝", title: "Rule Explosion", desc: "Thousands of rules became impossible to maintain. One change broke everything.", color: "hsl(0,55%,55%)" },
                { icon: "🔒", title: "No Learning", desc: "They couldn't improve from experience. Every new case needed new manual rules.", color: "hsl(45,70%,55%)" },
                { icon: "💻", title: "Expensive Hardware", desc: "LISP machines cost $100K each. Then regular PCs caught up.", color: "hsl(200,60%,55%)" },
                { icon: "🌍", title: "Brittle in Real World", desc: "Any situation not covered by rules → system failed completely.", color: "hsl(280,50%,55%)" },
              ] : [
                { icon: "📝", title: "Explosión de Reglas", desc: "Miles de reglas se volvieron imposibles de mantener. Un cambio rompía todo.", color: "hsl(0,55%,55%)" },
                { icon: "🔒", title: "Sin Aprendizaje", desc: "No podían mejorar con la experiencia. Cada caso nuevo requería reglas manuales.", color: "hsl(45,70%,55%)" },
                { icon: "💻", title: "Hardware Costoso", desc: "Las máquinas LISP costaban $100K cada una. Luego las PCs normales las alcanzaron.", color: "hsl(200,60%,55%)" },
                { icon: "🌍", title: "Frágiles en el Mundo Real", desc: "Cualquier situación no cubierta por reglas → el sistema fallaba por completo.", color: "hsl(280,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="100" y={100 + i * 85} width="600" height="72" rx="16" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="140" y={140 + i * 85} fontSize="26">{item.icon}</text>
                  <text x="180" y={128 + i * 85} fill={item.color} fontSize="14" fontWeight="bold">{item.title}</text>
                  <text x="180" y={150 + i * 85} fill="hsl(0,0%,58%)" fontSize="11">{item.desc}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,55%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Their collapse triggered the Second AI Winter (1987-1993)" : "Su colapso desencadenó el Segundo Invierno de IA (1987-1993)"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-cyan)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "Legacy: Still Alive Today" : "Legado: Aún Vivos Hoy"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Expert systems evolved, they didn't disappear" : "Los sistemas expertos evolucionaron, no desaparecieron"}</text>

              {(en ? [
                { icon: "🏥", title: "Medical Diagnosis", desc: "Clinical decision support systems in hospitals", modern: "Now enhanced with ML", color: "hsl(0,55%,55%)" },
                { icon: "✈️", title: "Aviation", desc: "Flight control and diagnostic systems", modern: "Still rule-based for safety", color: "hsl(200,60%,55%)" },
                { icon: "🏦", title: "Banking", desc: "Fraud detection and credit scoring", modern: "Rules + ML hybrid approach", color: "hsl(45,70%,55%)" },
                { icon: "🤖", title: "Modern AI", desc: "LLMs sometimes act as expert systems", modern: "ChatGPT = flexible expert?", color: "hsl(280,50%,55%)" },
              ] : [
                { icon: "🏥", title: "Diagnóstico Médico", desc: "Sistemas de apoyo a decisiones clínicas en hospitales", modern: "Ahora mejorados con ML", color: "hsl(0,55%,55%)" },
                { icon: "✈️", title: "Aviación", desc: "Sistemas de control de vuelo y diagnóstico", modern: "Aún basados en reglas por seguridad", color: "hsl(200,60%,55%)" },
                { icon: "🏦", title: "Banca", desc: "Detección de fraude y calificación crediticia", modern: "Enfoque híbrido: reglas + ML", color: "hsl(45,70%,55%)" },
                { icon: "🤖", title: "IA Moderna", desc: "Los LLMs a veces actúan como sistemas expertos", modern: "¿ChatGPT = experto flexible?", color: "hsl(280,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="100" y={100 + i * 90} width="600" height="78" rx="16" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.2" />
                  <text x="140" y={145 + i * 90} fontSize="28">{item.icon}</text>
                  <text x="180" y={130 + i * 90} fill={item.color} fontSize="14" fontWeight="bold">{item.title}</text>
                  <text x="180" y={150 + i * 90} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <rect x="470" y={122 + i * 90} width="210" height="24" rx="12" fill={item.color} fillOpacity="0.12" />
                  <text x="575" y={139 + i * 90} textAnchor="middle" fill={item.color} fontSize="10" fontWeight="600">{item.modern}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#se-cyan)" fontSize="24" fontWeight="bold" filter="url(#se-glow-sm)">{en ? "Key Takeaways" : "Conclusiones Clave"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(180,40%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { icon: "📋", text: "IF→THEN rules written by human experts", color: "hsl(180,60%,55%)" },
                { icon: "🏥", text: "MYCIN (1976): diagnosed infections better than junior doctors", color: "hsl(0,55%,55%)" },
                { icon: "💰", text: "$1 billion industry in the 1980s", color: "hsl(45,70%,55%)" },
                { icon: "💥", text: "Collapsed: too rigid, too expensive, couldn't learn", color: "hsl(0,60%,55%)" },
                { icon: "❄️", text: "Their fall triggered the Second AI Winter", color: "hsl(200,60%,55%)" },
                { icon: "💡", text: "Key lesson: hand-coded rules don't scale", color: "hsl(120,40%,55%)" },
              ] : [
                { icon: "📋", text: "Reglas SI→ENTONCES escritas por expertos humanos", color: "hsl(180,60%,55%)" },
                { icon: "🏥", text: "MYCIN (1976): diagnosticaba mejor que médicos juniors", color: "hsl(0,55%,55%)" },
                { icon: "💰", text: "Industria de $1 billón en los años 80", color: "hsl(45,70%,55%)" },
                { icon: "💥", text: "Colapsaron: muy rígidos, muy caros, no aprendían", color: "hsl(0,60%,55%)" },
                { icon: "❄️", text: "Su caída desencadenó el Segundo Invierno de IA", color: "hsl(200,60%,55%)" },
                { icon: "💡", text: "Lección clave: las reglas manuales no escalan", color: "hsl(120,40%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={140 + i * 46} fontSize="22">{item.icon}</text>
                  <text x="180" y={140 + i * 46} fill={item.color} fontSize="14" fontWeight="500">{item.text}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
