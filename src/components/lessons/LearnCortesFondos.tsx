import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnCortesFondos() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Funding Cuts" : "Cortes de Fondos"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The AI Winters that nearly killed the field" : "Los inviernos de la IA que casi matan el campo"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(210,30%,10%)" />
              <stop offset="100%" stopColor="hsl(210,20%,5%)" />
            </linearGradient>
            <linearGradient id="cf-ice" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(200,70%,60%)" />
              <stop offset="100%" stopColor="hsl(220,60%,45%)" />
            </linearGradient>
            <linearGradient id="cf-warm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(30,80%,55%)" />
              <stop offset="100%" stopColor="hsl(0,70%,50%)" />
            </linearGradient>
            <linearGradient id="cf-green" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(120,50%,45%)" />
              <stop offset="100%" stopColor="hsl(160,50%,40%)" />
            </linearGradient>
            <filter id="cf-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="cf-glow-sm">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#cf-bg)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-ice)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "The AI Winters" : "Los Inviernos de la IA"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Two periods that froze all progress" : "Dos períodos que congelaron todo progreso"}</text>

              {/* Temperature visual */}
              <rect x="80" y="110" width="640" height="60" rx="30" fill="hsl(0,0%,8%)" stroke="hsl(200,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-700" />

              {/* Timeline bar */}
              <line x1="120" y1="140" x2="700" y2="140" stroke="hsl(0,0%,20%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-500" />

              {/* Warm periods */}
              <rect x="120" y="130" width="100" height="20" rx="10" fill="hsl(30,70%,40%)" opacity={animate?0.6:0} className="transition-opacity duration-700" />
              <rect x="400" y="130" width="80" height="20" rx="10" fill="hsl(30,70%,40%)" opacity={animate?0.6:0} className="transition-opacity duration-700" />
              <rect x="580" y="130" width="120" height="20" rx="10" fill="hsl(120,50%,35%)" opacity={animate?0.6:0} className="transition-opacity duration-700" />

              {/* Cold periods */}
              <rect x="220" y="130" width="180" height="20" rx="10" fill="hsl(200,60%,25%)" opacity={animate?0.5:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }} />
              <rect x="480" y="130" width="100" height="20" rx="10" fill="hsl(200,60%,25%)" opacity={animate?0.5:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }} />

              {/* Labels */}
              {(en ? [
                { x: 170, label: "1956-74", sub: "Golden Age", color: "hsl(30,70%,60%)" },
                { x: 310, label: "1974-80", sub: "1st Winter", color: "hsl(200,60%,60%)", icon: "❄️" },
                { x: 440, label: "1980-87", sub: "Expert Systems", color: "hsl(30,70%,60%)" },
                { x: 530, label: "1987-93", sub: "2nd Winter", color: "hsl(200,60%,60%)", icon: "❄️" },
                { x: 640, label: "2012+", sub: "Deep Learning", color: "hsl(120,50%,55%)" },
              ] : [
                { x: 170, label: "1956-74", sub: "Edad Dorada", color: "hsl(30,70%,60%)" },
                { x: 310, label: "1974-80", sub: "1er Invierno", color: "hsl(200,60%,60%)", icon: "❄️" },
                { x: 440, label: "1980-87", sub: "Sist. Expertos", color: "hsl(30,70%,60%)" },
                { x: 530, label: "1987-93", sub: "2do Invierno", color: "hsl(200,60%,60%)", icon: "❄️" },
                { x: 640, label: "2012+", sub: "Deep Learning", color: "hsl(120,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x={item.x} y="195" textAnchor="middle" fill={item.color} fontSize="12" fontWeight="bold">{item.label}</text>
                  <text x={item.x} y="212" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{(item as any).icon ? `${(item as any).icon} ` : ""}{item.sub}</text>
                </g>
              ))}

              {/* Big snowflakes */}
              {[
                { x: 250, y: 290, size: 50 },
                { x: 400, y: 310, size: 70 },
                { x: 550, y: 280, size: 45 },
              ].map((s, i) => (
                <text key={i} x={s.x} y={s.y} textAnchor="middle" fontSize={s.size} opacity={animate?0.3:0} className="transition-opacity duration-1000" style={{ transitionDelay: `${800+i*300}ms` }}>❄️</text>
              ))}

              <rect x="150" y="380" width="500" height="60" rx="16" fill="hsl(200,30%,8%)" stroke="hsl(200,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }} />
              <text x="400" y="415" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "Two winters nearly killed AI as a scientific field" : "Dos inviernos casi matan la IA como campo científico"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-ice)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "First Winter (1974-1980)" : "Primer Invierno (1974-1980)"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "The reports that froze everything" : "Los informes que lo congelaron todo"}</text>

              {/* ALPAC Report */}
              <rect x="80" y="100" width="300" height="200" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(200,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-all duration-700" />
              <text x="230" y="130" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="15" fontWeight="bold">{en ? "📄 ALPAC Report (1966)" : "📄 Informe ALPAC (1966)"}</text>
              <text x="230" y="155" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "U.S. Government advisory committee" : "Comité asesor del gobierno de EE.UU."}</text>
              {(en ? [
                "Machine translation is",
                "slower, less accurate,",
                "and twice as expensive",
                "as human translation.",
              ] : [
                "La traducción automática es",
                "más lenta, menos precisa,",
                "y dos veces más cara",
                "que la traducción humana.",
              ]).map((line, i) => (
                <text key={i} x="120" y={185 + i * 18} fill="hsl(0,0%,65%)" fontSize="12" fontStyle="italic" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+1)*150}ms` }}>{line}</text>
              ))}
              <text x="230" y="275" textAnchor="middle" fill="hsl(0,55%,55%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>→ {en ? "All NLP funding CUT" : "TODO fondo de NLP CORTADO"}</text>

              {/* Lighthill Report */}
              <rect x="420" y="100" width="300" height="200" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(200,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }} />
              <text x="570" y="130" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="15" fontWeight="bold">{en ? "📄 Lighthill Report (1973)" : "📄 Informe Lighthill (1973)"}</text>
              <text x="570" y="155" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{en ? "Sir James Lighthill, UK Government" : "Sir James Lighthill, Gobierno del Reino Unido"}</text>
              {(en ? [
                '"AI has not achieved',
                'any of its grand',
                'objectives. It has',
                'no hope of doing so."',
              ] : [
                '"La IA no ha logrado',
                'ninguno de sus grandes',
                'objetivos. No tiene',
                'esperanza de hacerlo."',
              ]).map((line, i) => (
                <text key={i} x="460" y={185 + i * 18} fill="hsl(0,0%,65%)" fontSize="12" fontStyle="italic" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${(i+3)*150}ms` }}>{line}</text>
              ))}
              <text x="570" y="275" textAnchor="middle" fill="hsl(0,55%,55%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>→ {en ? "UK cuts ALL AI funding" : "UK corta TODA la financiación"}</text>

              {/* Impact */}
              <rect x="150" y="340" width="500" height="100" rx="16" fill="hsl(0,40%,7%)" stroke="hsl(0,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              {(en ? [
                "🇺🇸 DARPA cut AI budget from $300M → $30M",
                "🇬🇧 UK eliminated virtually all AI research programs",
                '🏫 Universities stopped offering AI courses',
              ] : [
                "🇺🇸 DARPA redujo presupuesto de IA de $300M → $30M",
                "🇬🇧 UK eliminó virtualmente todos los programas de investigación en IA",
                '🏫 Universidades dejaron de ofrecer cursos de IA',
              ]).map((text, i) => (
                <text key={i} x="180" y={370 + i * 22} fill="hsl(0,0%,65%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${1600+i*200}ms` }}>{text}</text>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-warm)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "The Brief Thaw: Expert Systems" : "El Breve Deshielo: Sistemas Expertos"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "1980-1987: a false spring" : "1980-1987: una falsa primavera"}</text>

              {/* Rising bar chart */}
              {[
                { x: 140, h: 60, year: "1980", val: "$50M" },
                { x: 240, h: 120, year: "1982", val: "$200M" },
                { x: 340, h: 180, year: "1984", val: "$500M" },
                { x: 440, h: 220, year: "1985", val: "$1B" },
                { x: 540, h: 80, year: "1987", val: "$100M" },
                { x: 640, h: 30, year: "1990", val: "~$0" },
              ].map((bar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <rect x={bar.x - 30} y={350 - bar.h} width="60" height={bar.h} rx="6" fill={i < 4 ? "hsl(30,70%,40%)" : "hsl(200,50%,30%)"} opacity={0.8} />
                  <text x={bar.x} y={340 - bar.h} textAnchor="middle" fill={i < 4 ? "hsl(30,70%,65%)" : "hsl(200,60%,60%)"} fontSize="12" fontWeight="bold">{bar.val}</text>
                  <text x={bar.x} y="375" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{bar.year}</text>
                </g>
              ))}

              <line x1="100" y1="350" x2="700" y2="350" stroke="hsl(0,0%,25%)" strokeWidth="1.5" />
              <text x="400" y="400" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>{en ? "Expert Systems market: from $0 to $1B... back to $0" : "Mercado de Sistemas Expertos: de $0 a $1B... de vuelta a $0"}</text>

              <rect x="150" y="420" width="500" height="45" rx="12" fill="hsl(200,30%,8%)" stroke="hsl(200,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }} />
              <text x="400" y="448" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "Same pattern: overpromise → disappointment → winter" : "Mismo patrón: sobrepromesa → decepción → invierno"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-ice)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "Second Winter (1987-1993)" : "Segundo Invierno (1987-1993)"}</text>

              {/* LISP machines collapse */}
              <rect x="80" y="90" width="640" height="120" rx="16" fill="hsl(0,0%,7%)" stroke="hsl(0,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="120" textAnchor="middle" fill="hsl(0,60%,60%)" fontSize="16" fontWeight="bold">{en ? "💥 The LISP Machine Crash" : "💥 El Colapso de las Máquinas LISP"}</text>
              {(en ? [
                "Specialized AI hardware ($100K each) became obsolete overnight.",
                "Regular PCs could now do the same tasks. The $500M market vanished.",
              ] : [
                "Hardware especializado de IA ($100K c/u) se volvió obsoleto de la noche a la mañana.",
                "Las PCs normales podían hacer las mismas tareas. El mercado de $500M desapareció.",
              ]).map((line, i) => (
                <text key={i} x="400" y={150 + i * 22} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*300}ms` }}>{line}</text>
              ))}

              {/* Who was affected */}
              {(en ? [
                { icon: "🏭", text: "Companies: Symbolics, IntelliCorp → bankrupt", color: "hsl(0,55%,55%)" },
                { icon: "🇯🇵", text: "Japan's 5th Gen Computer Project → $400M wasted", color: "hsl(0,55%,55%)" },
                { icon: "🇺🇸", text: "U.S. Strategic Computing Initiative → cancelled", color: "hsl(0,55%,55%)" },
                { icon: "👨‍🔬", text: "Researchers avoided the term 'AI' for years", color: "hsl(200,50%,55%)" },
                { icon: "📰", text: 'Media declared "AI is dead"', color: "hsl(200,50%,55%)" },
              ] : [
                { icon: "🏭", text: "Empresas: Symbolics, IntelliCorp → bancarrota", color: "hsl(0,55%,55%)" },
                { icon: "🇯🇵", text: "Proyecto 5ta Gen de Japón → $400M desperdiciados", color: "hsl(0,55%,55%)" },
                { icon: "🇺🇸", text: "Iniciativa de Computación Estratégica de EE.UU. → cancelada", color: "hsl(0,55%,55%)" },
                { icon: "👨‍🔬", text: 'Investigadores evitaban el término "IA" por años', color: "hsl(200,50%,55%)" },
                { icon: "📰", text: 'Los medios declararon "la IA está muerta"', color: "hsl(200,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${(i+2)*250}ms` }}>
                  <text x="150" y={255 + i * 40} fontSize="20">{item.icon}</text>
                  <text x="185" y={255 + i * 40} fill={item.color} fontSize="13">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-ice)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "The Human Cost" : "El Costo Humano"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Real people affected by the winters" : "Personas reales afectadas por los inviernos"}</text>

              {(en ? [
                { icon: "🎓", title: "PhD students", text: "Couldn't get jobs. Their field was 'dead'.", color: "hsl(200,60%,55%)" },
                { icon: "🧑‍🏫", title: "Professors", text: "Forced to rename their research to get funding.", color: "hsl(45,70%,55%)" },
                { icon: "💼", title: "Engineers", text: "Laid off as AI companies went bankrupt.", color: "hsl(0,55%,55%)" },
                { icon: "🔬", title: "Researchers", text: "Years of work discarded. Had to start over.", color: "hsl(280,50%,55%)" },
              ] : [
                { icon: "🎓", title: "Estudiantes de doctorado", text: "No podían conseguir trabajo. Su campo estaba 'muerto'.", color: "hsl(200,60%,55%)" },
                { icon: "🧑‍🏫", title: "Profesores", text: "Forzados a renombrar su investigación para conseguir fondos.", color: "hsl(45,70%,55%)" },
                { icon: "💼", title: "Ingenieros", text: "Despedidos cuando las empresas de IA quebraron.", color: "hsl(0,55%,55%)" },
                { icon: "🔬", title: "Investigadores", text: "Años de trabajo descartados. Tuvieron que empezar de cero.", color: "hsl(280,50%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x="120" y={100 + i * 85} width="560" height="72" rx="16" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="1.2" />
                  <text x="160" y={140 + i * 85} fontSize="28">{item.icon}</text>
                  <text x="200" y={130 + i * 85} fill={item.color} fontSize="14" fontWeight="bold">{item.title}</text>
                  <text x="200" y={153 + i * 85} fill="hsl(0,0%,60%)" fontSize="12">{item.text}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Behind every 'winter' were real careers and real lives" : "Detrás de cada 'invierno' había carreras y vidas reales"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-green)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "What Broke the Cycle?" : "¿Qué Rompió el Ciclo?"}</text>
              <text x="400" y="78" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="13">{en ? "Three forces that ended the winters forever" : "Tres fuerzas que terminaron los inviernos para siempre"}</text>

              {(en ? [
                { x: 160, icon: "⚡", title: "GPUs", sub: "NVIDIA made massive\nparallel computing cheap", year: "2000s", color: "hsl(120,50%,50%)" },
                { x: 400, icon: "🌐", title: "Big Data", sub: "The internet created\nbillions of training examples", year: "2000s", color: "hsl(200,60%,55%)" },
                { x: 640, icon: "🏆", title: "AlexNet", sub: "Deep Learning crushed\nImageNet 2012 competition", year: "2012", color: "hsl(45,70%,55%)" },
              ] : [
                { x: 160, icon: "⚡", title: "GPUs", sub: "NVIDIA hizo la computación\nparalela masiva barata", year: "2000s", color: "hsl(120,50%,50%)" },
                { x: 400, icon: "🌐", title: "Big Data", sub: "Internet creó miles de\nmillones de ejemplos", year: "2000s", color: "hsl(200,60%,55%)" },
                { x: 640, icon: "🏆", title: "AlexNet", sub: "Deep Learning arrasó\nla competencia ImageNet", year: "2012", color: "hsl(45,70%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*400}ms` }}>
                  <rect x={item.x - 100} y="110" width="200" height="160" rx="20" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y="155" textAnchor="middle" fontSize="36">{item.icon}</text>
                  <text x={item.x} y="190" textAnchor="middle" fill={item.color} fontSize="16" fontWeight="bold">{item.title}</text>
                  {item.sub.split("\n").map((line, li) => (
                    <text key={li} x={item.x} y={212 + li * 16} textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="11">{line}</text>
                  ))}
                  <text x={item.x} y="255" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="10">{item.year}</text>
                </g>
              ))}

              {/* Arrows between */}
              <text x="280" y="195" textAnchor="middle" fill="hsl(0,0%,30%)" fontSize="24" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>+</text>
              <text x="520" y="195" textAnchor="middle" fill="hsl(0,0%,30%)" fontSize="24" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>+</text>

              {/* Result */}
              <rect x="150" y="310" width="500" height="80" rx="16" fill="hsl(120,30%,7%)" stroke="hsl(120,40%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }} />
              <text x="400" y="345" textAnchor="middle" fill="hsl(120,50%,60%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "= The AI Renaissance 🔥" : "= El Renacimiento de la IA 🔥"}</text>
              <text x="400" y="370" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }}>{en ? "This time, the technology WAS ready to deliver" : "Esta vez, la tecnología SÍ estaba lista para cumplir"}</text>

              <text x="400" y="440" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }}>{en ? "Google, Facebook, Amazon invested billions" : "Google, Facebook, Amazon invirtieron billones"}</text>
              <text x="400" y="465" textAnchor="middle" fill="hsl(120,40%,50%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2200ms" }}>{en ? "And this time they got real results" : "Y esta vez obtuvieron resultados reales"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="url(#cf-ice)" fontSize="24" fontWeight="bold" filter="url(#cf-glow-sm)">{en ? "Key Takeaways" : "Conclusiones Clave"}</text>
              <rect x="100" y="80" width="600" height="340" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(200,40%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { icon: "❄️", text: "Two AI winters: 1974-80 and 1987-93", color: "hsl(200,60%,60%)" },
                { icon: "📄", text: "Critical reports (ALPAC, Lighthill) triggered massive cuts", color: "hsl(45,70%,55%)" },
                { icon: "💸", text: "Governments and companies pulled billions in funding", color: "hsl(0,55%,55%)" },
                { icon: "👨‍🔬", text: "The word 'AI' became toxic — researchers avoided it", color: "hsl(280,50%,55%)" },
                { icon: "⚡", text: "GPUs + Big Data + Deep Learning ended the cycle", color: "hsl(120,50%,55%)" },
                { icon: "💡", text: "Key lesson: without real results, the funding always leaves", color: "hsl(30,70%,55%)" },
              ] : [
                { icon: "❄️", text: "Dos inviernos de IA: 1974-80 y 1987-93", color: "hsl(200,60%,60%)" },
                { icon: "📄", text: "Informes críticos (ALPAC, Lighthill) desencadenaron cortes masivos", color: "hsl(45,70%,55%)" },
                { icon: "💸", text: "Gobiernos y empresas retiraron billones en financiación", color: "hsl(0,55%,55%)" },
                { icon: "👨‍🔬", text: "La palabra 'IA' se volvió tóxica — investigadores la evitaban", color: "hsl(280,50%,55%)" },
                { icon: "⚡", text: "GPUs + Big Data + Deep Learning terminaron el ciclo", color: "hsl(120,50%,55%)" },
                { icon: "💡", text: "Lección clave: sin resultados reales, la financiación siempre se va", color: "hsl(30,70%,55%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-all duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={140 + i * 46} fontSize="22">{item.icon}</text>
                  <text x="180" y={140 + i * 46} fill={item.color} fontSize="14" fontWeight="500">{item.text}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
