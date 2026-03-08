import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnPadresFundadores() {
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

  const accent = "hsl(45,90%,55%)";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Founding Fathers of AI" : "Padres Fundadores de la IA"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The minds behind the 1956 Dartmouth Conference" : "Las mentes detrás de la Conferencia de Dartmouth de 1956"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(45,15%,8%)" />
              <stop offset="100%" stopColor="hsl(45,10%,4%)" />
            </linearGradient>
            <linearGradient id="pf-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(45,90%,55%)" />
              <stop offset="100%" stopColor="hsl(35,80%,45%)" />
            </linearGradient>
            <filter id="pf-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#pf-bg)" />

          {/* Step 0: The Setting — Dartmouth 1956 */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                {en ? "Dartmouth College, Summer 1956" : "Dartmouth College, Verano de 1956"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The conference that gave birth to Artificial Intelligence as a field" : "La conferencia que dio origen a la Inteligencia Artificial como campo"}
              </text>

              {/* Conference building */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="250" y="100" width="300" height="100" rx="8" fill="hsl(45,30%,10%)" stroke="hsl(45,60%,30%)" strokeWidth="2" />
                <polygon points="250,100 400,55 550,100" fill="hsl(45,30%,12%)" stroke="hsl(45,60%,30%)" strokeWidth="2" />
                <rect x="370" y="150" width="60" height="50" rx="4" fill="hsl(45,50%,20%)" />
                <text x="400" y="180" textAnchor="middle" fontSize="20">🏛️</text>
                <text x="400" y="85" textAnchor="middle" fill="hsl(45,80%,65%)" fontSize="11" fontWeight="600">DARTMOUTH</text>
              </g>

              {/* The proposal text */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="130" y="225" width="540" height="80" rx="14" fill="hsl(45,40%,7%)" stroke="hsl(45,70%,30%)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="400" y="255" textAnchor="middle" fill="hsl(45,80%,70%)" fontSize="13" fontWeight="600" fontStyle="italic">
                  {en ? '"A 2-month, 10-person study on making machines' : '"Un estudio de 2 meses, 10 personas, para hacer que las máquinas'}
                </text>
                <text x="400" y="278" textAnchor="middle" fill="hsl(45,80%,70%)" fontSize="13" fontWeight="600" fontStyle="italic">
                  {en ? 'use language, form abstractions, and solve problems"' : 'usen lenguaje, formen abstracciones y resuelvan problemas"'}
                </text>
              </g>

              {/* The 4 organizers */}
              {(en ? [
                { x: 160, icon: "👨‍🔬", name: "McCarthy", title: "Organizer" },
                { x: 320, icon: "🧠", name: "Minsky", title: "Co-organizer" },
                { x: 480, icon: "📡", name: "Shannon", title: "Co-organizer" },
                { x: 640, icon: "📊", name: "Rochester", title: "Co-organizer" },
              ] : [
                { x: 160, icon: "👨‍🔬", name: "McCarthy", title: "Organizador" },
                { x: 320, icon: "🧠", name: "Minsky", title: "Coorganizador" },
                { x: 480, icon: "📡", name: "Shannon", title: "Coorganizador" },
                { x: 640, icon: "📊", name: "Rochester", title: "Coorganizador" },
              ]).map((p, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${900 + i * 250}ms` }}>
                  <circle cx={p.x} cy="370" r="38" fill="hsl(0,0%,9%)" stroke="hsl(45,70%,30%)" strokeWidth="2" />
                  <text x={p.x} y="368" textAnchor="middle" fontSize="28">{p.icon}</text>
                  <text x={p.x} y="395" textAnchor="middle" fill="hsl(45,90%,60%)" fontSize="10" fontWeight="600">{p.title}</text>
                  <text x={p.x} y="430" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="12" fontWeight="700">{p.name}</text>
                </g>
              ))}

              <text x="400" y="480" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: "1800ms" }}>
                {en ? 'This is where the term "Artificial Intelligence" was first used' : 'Aquí se usó por primera vez el término "Inteligencia Artificial"'}
              </text>
            </g>
          )}

          {/* Step 1: John McCarthy */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                John McCarthy (1927–2011)
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? '"The Father of Artificial Intelligence"' : '"El Padre de la Inteligencia Artificial"'}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="400" cy="155" r="55" fill="hsl(45,30%,10%)" stroke="hsl(45,80%,40%)" strokeWidth="2.5" />
                <text x="400" y="150" textAnchor="middle" fontSize="45">👨‍🔬</text>
                <text x="400" y="185" textAnchor="middle" fill="hsl(45,90%,65%)" fontSize="10" fontWeight="600">MIT → Stanford</text>
              </g>

              {(en ? [
                { icon: "💬", title: 'Coined "Artificial Intelligence"', desc: "Named the field in the 1955 Dartmouth proposal", color: "hsl(45,80%,40%)" },
                { icon: "💻", title: "Created LISP (1958)", desc: "Second-oldest high-level language, still used today", color: "hsl(200,60%,40%)" },
                { icon: "⏱️", title: 'Invented "Time-Sharing"', desc: "Allowed multiple users to share a single computer", color: "hsl(150,50%,35%)" },
                { icon: "🏛️", title: "Founded AI Labs", desc: "MIT AI Lab (1959) and Stanford AI Lab (1962)", color: "hsl(280,50%,40%)" },
              ] : [
                { icon: "💬", title: 'Acuñó "Inteligencia Artificial"', desc: "Nombró el campo en la propuesta de Dartmouth de 1955", color: "hsl(45,80%,40%)" },
                { icon: "💻", title: "Creó LISP (1958)", desc: "Segundo lenguaje de alto nivel más antiguo, aún en uso", color: "hsl(200,60%,40%)" },
                { icon: "⏱️", title: 'Inventó el "Time-Sharing"', desc: "Permitió que múltiples usuarios compartieran una computadora", color: "hsl(150,50%,35%)" },
                { icon: "🏛️", title: "Fundó laboratorios de IA", desc: "MIT AI Lab (1959) y Stanford AI Lab (1962)", color: "hsl(280,50%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${500 + i * 250}ms` }}>
                  <rect x="130" y={230 + i * 65} width="540" height="52" rx="12" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="170" y={261 + i * 65} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="200" y={252 + i * 65} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="200" y={272 + i * 65} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 2: Marvin Minsky */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                Marvin Minsky (1927–2016)
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? '"The Father of Neural Networks"' : '"El Padre de las Redes Neuronales"'}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="400" cy="155" r="55" fill="hsl(280,20%,10%)" stroke="hsl(280,60%,40%)" strokeWidth="2.5" />
                <text x="400" y="150" textAnchor="middle" fontSize="45">🧠</text>
                <text x="400" y="185" textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="10" fontWeight="600">MIT AI Lab</text>
              </g>

              {(en ? [
                { icon: "🔬", title: "Co-founded MIT AI Lab", desc: "With McCarthy in 1959 — became the world's leading AI center", color: "hsl(280,50%,40%)" },
                { icon: "🧬", title: "Pioneered Neural Networks", desc: "Built one of the first neural network machines (SNARC, 1951)", color: "hsl(200,60%,40%)" },
                { icon: "📖", title: '"Perceptrons" (1969)', desc: "Book that (controversially) slowed neural network research for years", color: "hsl(0,50%,40%)" },
                { icon: "🧩", title: "Frames Theory", desc: "Proposed how to structure knowledge for AI systems", color: "hsl(150,50%,35%)" },
              ] : [
                { icon: "🔬", title: "Cofundó el MIT AI Lab", desc: "Con McCarthy en 1959 — se convirtió en el centro líder mundial en IA", color: "hsl(280,50%,40%)" },
                { icon: "🧬", title: "Pionero en Redes Neuronales", desc: "Construyó una de las primeras máquinas de redes neuronales (SNARC, 1951)", color: "hsl(200,60%,40%)" },
                { icon: "📖", title: '"Perceptrons" (1969)', desc: "Libro que (controversialmente) frenó la investigación en redes neuronales", color: "hsl(0,50%,40%)" },
                { icon: "🧩", title: "Teoría de Frames", desc: "Propuso cómo estructurar el conocimiento para sistemas de IA", color: "hsl(150,50%,35%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${500 + i * 250}ms` }}>
                  <rect x="130" y={230 + i * 65} width="540" height="52" rx="12" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="170" y={261 + i * 65} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="200" y={252 + i * 65} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="200" y={272 + i * 65} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 3: Claude Shannon */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                Claude Shannon (1916–2001)
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? '"The Father of Information Theory"' : '"El Padre de la Teoría de la Información"'}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="400" cy="155" r="55" fill="hsl(200,20%,10%)" stroke="hsl(200,60%,40%)" strokeWidth="2.5" />
                <text x="400" y="150" textAnchor="middle" fontSize="45">📡</text>
                <text x="400" y="185" textAnchor="middle" fill="hsl(200,60%,65%)" fontSize="10" fontWeight="600">Bell Labs / MIT</text>
              </g>

              {(en ? [
                { icon: "📐", title: "Information Theory (1948)", desc: "Defined how to measure and transmit information mathematically", color: "hsl(200,60%,40%)" },
                { icon: "🔢", title: 'Invented the "Bit"', desc: "The fundamental unit of digital information (0 or 1)", color: "hsl(45,80%,40%)" },
                { icon: "⚡", title: "Boolean Logic in Circuits", desc: "Proved electrical circuits can perform logical operations (1937)", color: "hsl(150,50%,40%)" },
                { icon: "🤖", title: "Built Theseus (1950)", desc: 'A maze-solving mouse — one of the first "learning machines"', color: "hsl(280,50%,40%)" },
              ] : [
                { icon: "📐", title: "Teoría de la Información (1948)", desc: "Definió cómo medir y transmitir información matemáticamente", color: "hsl(200,60%,40%)" },
                { icon: "🔢", title: 'Inventó el "Bit"', desc: "La unidad fundamental de información digital (0 o 1)", color: "hsl(45,80%,40%)" },
                { icon: "⚡", title: "Lógica Booleana en Circuitos", desc: "Demostró que los circuitos eléctricos pueden realizar operaciones lógicas (1937)", color: "hsl(150,50%,40%)" },
                { icon: "🤖", title: "Construyó Theseus (1950)", desc: 'Un ratón que resolvía laberintos — una de las primeras "máquinas de aprendizaje"', color: "hsl(280,50%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${500 + i * 250}ms` }}>
                  <rect x="130" y={230 + i * 65} width="540" height="52" rx="12" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <text x="170" y={261 + i * 65} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="200" y={252 + i * 65} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="200" y={272 + i * 65} fill="hsl(0,0%,50%)" fontSize="11">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 4: Other Key Attendees */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                {en ? "Other Key Attendees" : "Otros Asistentes Clave"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "The conference brought together brilliant minds beyond the organizers" : "La conferencia reunió mentes brillantes más allá de los organizadores"}
              </text>

              {(en ? [
                { icon: "🎯", name: "Nathaniel Rochester", desc: "IBM engineer, designed the IBM 701 — first general-purpose computer", color: "hsl(200,55%,40%)" },
                { icon: "📝", name: "Allen Newell", desc: "Co-created the Logic Theorist — first AI program (1956)", color: "hsl(150,50%,38%)" },
                { icon: "🏗️", name: "Herbert Simon", desc: "Nobel laureate, pioneered bounded rationality and AI problem-solving", color: "hsl(45,70%,42%)" },
                { icon: "🔀", name: "Arthur Samuel", desc: 'Coined "machine learning" — wrote a checkers program that improved itself', color: "hsl(280,50%,42%)" },
                { icon: "📊", name: "Ray Solomonoff", desc: "Founded algorithmic probability — the mathematical basis for induction", color: "hsl(0,50%,42%)" },
              ] : [
                { icon: "🎯", name: "Nathaniel Rochester", desc: "Ingeniero de IBM, diseñó la IBM 701 — primera computadora de propósito general", color: "hsl(200,55%,40%)" },
                { icon: "📝", name: "Allen Newell", desc: "Co-creó el Logic Theorist — primer programa de IA (1956)", color: "hsl(150,50%,38%)" },
                { icon: "🏗️", name: "Herbert Simon", desc: "Premio Nobel, pionero en racionalidad limitada y resolución de problemas por IA", color: "hsl(45,70%,42%)" },
                { icon: "🔀", name: "Arthur Samuel", desc: 'Acuñó "machine learning" — escribió un programa de damas que mejoraba solo', color: "hsl(280,50%,42%)" },
                { icon: "📊", name: "Ray Solomonoff", desc: "Fundó la probabilidad algorítmica — la base matemática para la inducción", color: "hsl(0,50%,42%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 220}ms` }}>
                  <rect x="80" y={90 + i * 80} width="640" height="65" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={122 + i * 80} r="20" fill={item.color} opacity="0.15" />
                  <text x="125" y={128 + i * 80} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="165" y={113 + i * 80} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.name}</text>
                  <text x="165" y={133 + i * 80} fill="hsl(0,0%,55%)" fontSize="10.5">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Legacy */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                {en ? "The Dartmouth Legacy" : "El Legado de Dartmouth"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "What came out of that summer workshop?" : "¿Qué salió de ese taller de verano?"}
              </text>

              {(en ? [
                { icon: "💬", text: 'The term "Artificial Intelligence" was officially born', color: "hsl(45,80%,50%)" },
                { icon: "🏛️", text: "MIT and Stanford AI Labs were founded shortly after", color: "hsl(200,60%,50%)" },
                { icon: "💰", text: "DARPA began funding AI research for decades", color: "hsl(150,50%,45%)" },
                { icon: "🧠", text: "Established AI as an independent academic discipline", color: "hsl(280,50%,50%)" },
                { icon: "🔬", text: "Separated AI from cybernetics and computer science", color: "hsl(0,50%,50%)" },
                { icon: "🌍", text: "Inspired generations of researchers worldwide", color: "hsl(45,70%,50%)" },
              ] : [
                { icon: "💬", text: 'Nació oficialmente el término "Inteligencia Artificial"', color: "hsl(45,80%,50%)" },
                { icon: "🏛️", text: "Se fundaron los laboratorios de IA de MIT y Stanford poco después", color: "hsl(200,60%,50%)" },
                { icon: "💰", text: "DARPA comenzó a financiar investigación en IA por décadas", color: "hsl(150,50%,45%)" },
                { icon: "🧠", text: "Estableció la IA como disciplina académica independiente", color: "hsl(280,50%,50%)" },
                { icon: "🔬", text: "Separó la IA de la cibernética y las ciencias de la computación", color: "hsl(0,50%,50%)" },
                { icon: "🌍", text: "Inspiró a generaciones de investigadores en todo el mundo", color: "hsl(45,70%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 200}ms` }}>
                  <circle cx="155" cy={118 + i * 60} r="18" fill={item.color} opacity="0.12" />
                  <text x="155" y={124 + i * 60} textAnchor="middle" fontSize="18">{item.icon}</text>
                  <text x="185" y={124 + i * 60} fill="hsl(0,0%,80%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1400ms" }}>
                {en ? "70+ years later, AI is one of the most transformative technologies in history" : "70+ años después, la IA es una de las tecnologías más transformadoras de la historia"}
              </text>
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 6 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#pf-accent)" fontSize="20" fontWeight="bold" filter="url(#pf-glow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="75" width="600" height="380" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(45,70%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "🏛️", text: "Dartmouth 1956: the official birth of AI" },
                { icon: "👨‍🔬", text: 'McCarthy: coined "AI", created LISP, founded AI labs' },
                { icon: "🧠", text: "Minsky: neural networks pioneer, MIT AI Lab" },
                { icon: "📡", text: "Shannon: information theory, the bit, Boolean circuits" },
                { icon: "📊", text: "Rochester: IBM engineer, enabled the conference" },
                { icon: "📝", text: "Newell & Simon: created the first AI program" },
                { icon: "🌟", text: "Together they launched a revolution that continues today" },
              ] : [
                { icon: "🏛️", text: "Dartmouth 1956: el nacimiento oficial de la IA" },
                { icon: "👨‍🔬", text: 'McCarthy: acuñó "IA", creó LISP, fundó laboratorios' },
                { icon: "🧠", text: "Minsky: pionero en redes neuronales, MIT AI Lab" },
                { icon: "📡", text: "Shannon: teoría de la información, el bit, circuitos booleanos" },
                { icon: "📊", text: "Rochester: ingeniero de IBM, hizo posible la conferencia" },
                { icon: "📝", text: "Newell y Simon: crearon el primer programa de IA" },
                { icon: "🌟", text: "Juntos lanzaron una revolución que continúa hoy" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <text x="150" y={123 + i * 46} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="180" y={123 + i * 46} fill="hsl(0,0%,85%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle key={i} cx={400 + (i - (maxSteps - 1) / 2) * 18} cy="510" r={i === step ? 4 : 2.5} fill={i === step ? accent : "hsl(0,0%,25%)"} className="transition-all duration-300" />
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
