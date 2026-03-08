import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnPadresFundadores() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Founding Fathers of AI" : "Padres Fundadores de la IA"}</h2>
        <p className="text-muted-foreground text-lg">John McCarthy, Marvin Minsky, Claude Shannon</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">Dartmouth, 1956</text>
              <text x="400" y="85" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="14">{en ? "The official birth of Artificial Intelligence" : "El nacimiento oficial de la Inteligencia Artificial"}</text>
              <rect x="200" y="120" width="400" height="80" rx="16" fill="hsl(45,90%,10%)" stroke="hsl(45,90%,35%)" strokeWidth="2" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="400" y="155" textAnchor="middle" fontSize="16" fill="hsl(45,90%,70%)" fontWeight="600">Dartmouth Summer Research Project</text>
              <text x="400" y="180" textAnchor="middle" fontSize="13" fill="hsl(0,0%,60%)">on Artificial Intelligence</text>
              {(en ? [
                { x: 200, icon: "👨‍🔬", name: "McCarthy", role: 'Coined the term "AI"' },
                { x: 400, icon: "🧠", name: "Minsky", role: "Neural networks" },
                { x: 600, icon: "📡", name: "Shannon", role: "Information theory" },
              ] : [
                { x: 200, icon: "👨‍🔬", name: "McCarthy", role: 'Acuñó el término "IA"' },
                { x: 400, icon: "🧠", name: "Minsky", role: "Redes neuronales" },
                { x: 600, icon: "📡", name: "Shannon", role: "Teoría de la información" },
              ]).map((p, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <circle cx={p.x} cy="290" r="45" fill="hsl(0,0%,12%)" stroke="hsl(45,90%,35%)" strokeWidth="1.5" />
                  <text x={p.x} y="285" textAnchor="middle" fontSize="30">{p.icon}</text>
                  <text x={p.x} y="355" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="15" fontWeight="600">{p.name}</text>
                  <text x={p.x} y="375" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{p.role}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Three minds that defined an entire field" : "Tres mentes que definieron un campo entero"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">John McCarthy</text>
              <text x="400" y="130" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">👨‍🔬</text>
              {(en ? [
                { y: 200, text: 'Coined the term "Artificial Intelligence" in 1955' },
                { y: 240, text: "Created the LISP programming language" },
                { y: 280, text: 'Proposed "time-sharing" in computers' },
                { y: 320, text: "Founded AI labs at MIT and Stanford" },
              ] : [
                { y: 200, text: 'Inventó el término "Inteligencia Artificial" en 1955' },
                { y: 240, text: "Creó el lenguaje de programación LISP" },
                { y: 280, text: 'Propuso el "time-sharing" en computadoras' },
                { y: 320, text: "Fundó laboratorios de IA en MIT y Stanford" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <circle cx="170" cy={item.y-4} r="4" fill="hsl(45,90%,55%)" />
                  <text x="190" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="420" textAnchor="middle" fill="hsl(45,90%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? '"The father of AI"' : '"El padre de la IA"'}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">Minsky & Shannon</text>
              <rect x="50" y="100" width="320" height="260" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(45,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fontSize="30">🧠</text>
              <text x="210" y="165" textAnchor="middle" fill="hsl(45,90%,70%)" fontSize="16" fontWeight="bold">Marvin Minsky</text>
              {(en ? ["Co-founder of the MIT AI Lab","Pioneer in neural networks",'Book: "Perceptrons" (1969)',"Frames for knowledge representation"] : ["Cofundador del MIT AI Lab","Pionero en redes neuronales",'Libro: "Perceptrons" (1969)',"Frames para representar conocimiento"]).map((txt,i) => (
                <text key={i} x="210" y={200+i*28} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13">{txt}</text>
              ))}

              <rect x="430" y="100" width="320" height="260" rx="16" fill="hsl(0,0%,10%)" stroke="hsl(45,90%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-700" />
              <text x="590" y="135" textAnchor="middle" fontSize="30">📡</text>
              <text x="590" y="165" textAnchor="middle" fill="hsl(45,90%,70%)" fontSize="16" fontWeight="bold">Claude Shannon</text>
              {(en ? ["Father of information theory",'Invented the "bit" as a unit',"Proved that circuits can","perform Boolean logic"] : ["Padre de la teoría de la información",'Inventó el "bit" como unidad',"Demostró que circuitos pueden","hacer lógica booleana"]).map((txt,i) => (
                <text key={i} x="590" y={200+i*28} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="13">{txt}</text>
              ))}
              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Without Shannon, modern digital computing wouldn't exist" : "Sin Shannon no existiría la computación digital moderna"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(45,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "📅", text: "1956: Dartmouth Conference — AI is born" },
                { y: 200, icon: "👨‍🔬", text: "McCarthy coined the term and invented LISP" },
                { y: 250, icon: "🧠", text: "Minsky pioneered neural networks and MIT AI Lab" },
                { y: 300, icon: "📡", text: "Shannon: the mathematical foundation of information" },
                { y: 350, icon: "🌟", text: "Together they laid the groundwork for modern AI" },
              ] : [
                { y: 150, icon: "📅", text: "1956: Conferencia de Dartmouth, nace la IA" },
                { y: 200, icon: "👨‍🔬", text: "McCarthy acuñó el término e inventó LISP" },
                { y: 250, icon: "🧠", text: "Minsky pionero en redes neuronales y MIT AI Lab" },
                { y: 300, icon: "📡", text: "Shannon: la base matemática de la información" },
                { y: 350, icon: "🌟", text: "Juntos definieron las bases de la IA moderna" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(45,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
