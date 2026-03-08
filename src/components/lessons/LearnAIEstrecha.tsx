import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnAIEstrecha() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Narrow AI (ANI)" : "IA Estrecha (ANI)"}</h2>
        <p className="text-muted-foreground text-lg">
          {en ? "Artificial Narrow Intelligence — The only AI that exists today" : "Artificial Narrow Intelligence — La única IA que existe hoy"}
        </p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`grid-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="500" stroke="hsl(0, 0%, 15%)" strokeWidth="0.5" />
          ))}

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">
                {en ? "What Is Narrow AI?" : "¿Qué es la IA Estrecha?"}
              </text>
              <circle cx="400" cy="200" r="70" fill="none" stroke="hsl(25, 100%, 50%)" strokeWidth="2" opacity={animate ? 1 : 0} className="transition-opacity duration-700">
                <animate attributeName="r" from="60" to="70" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x="400" y="210" textAnchor="middle" fontSize="50" opacity={animate ? 1 : 0} className="transition-opacity duration-500">🧠</text>
              <line x1="400" y1="280" x2="400" y2="330" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arrowhead)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="300" y="340" width="200" height="50" rx="12" fill="hsl(25, 100%, 15%)" stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="370" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="16" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">
                {en ? "ONE single task" : "UNA sola tarea"}
              </text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="14">
                {en ? "A system designed to do one specific thing very well" : "Un sistema diseñado para hacer una cosa específica muy bien"}
              </text>
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
                </marker>
              </defs>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">
                {en ? "Examples of Narrow AI" : "Ejemplos de IA Estrecha"}
              </text>
              {[
                { x: 130, icon: "♟️", label: en ? "Chess" : "Ajedrez", sub: "Deep Blue" },
                { x: 310, icon: "🔍", label: en ? "Search" : "Búsqueda", sub: "Google Search" },
                { x: 490, icon: "🎵", label: en ? "Music" : "Música", sub: "Spotify Recs" },
                { x: 670, icon: "📷", label: en ? "Photos" : "Fotos", sub: "Face ID" },
              ].map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 65} y="120" width="130" height="160" rx="16" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 20%)" strokeWidth="1.5" />
                  <text x={item.x} y="185" textAnchor="middle" fontSize="40">{item.icon}</text>
                  <text x={item.x} y="225" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="16" fontWeight="600">{item.label}</text>
                  <text x={item.x} y="250" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.sub}</text>
                </g>
              ))}
              <rect x="150" y="330" width="500" height="60" rx="12" fill="hsl(25, 100%, 10%)" stroke="hsl(25, 100%, 30%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="355" textAnchor="middle" fill="hsl(25, 100%, 70%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">
                {en ? "⚠️ Each one can ONLY do its own task" : "⚠️ Cada uno SOLO sabe hacer su tarea"}
              </text>
              <text x="400" y="378" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="13" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">
                {en ? "Deep Blue can't recommend songs, Spotify can't play chess" : "Deep Blue no puede recomendar canciones, Spotify no juega ajedrez"}
              </text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="14">
                {en ? "Each system is an expert at ONE single thing" : "Cada sistema es un experto en UNA sola cosa"}
              </text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">
                {en ? "Narrow AI vs General AI" : "IA Estrecha vs IA General"}
              </text>
              <rect x="50" y="100" width="320" height="300" rx="16" fill="hsl(0, 0%, 10%)" stroke="hsl(25, 100%, 40%)" strokeWidth="2" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="210" y="140" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="18" fontWeight="bold">{en ? "ANI — Narrow" : "ANI — Estrecha"}</text>
              <text x="210" y="170" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="13">{en ? "✅ Exists today" : "✅ Existe hoy"}</text>
              {(en ? [
                { y: 210, text: "One specific task" },
                { y: 245, text: "Limited training data" },
                { y: 280, text: "Cannot transfer knowledge" },
                { y: 315, text: "Surpasses humans in its area" },
              ] : [
                { y: 210, text: "Una tarea específica" },
                { y: 245, text: "Datos de entrenamiento limitados" },
                { y: 280, text: "No transfiere conocimiento" },
                { y: 315, text: "Supera humanos en su área" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 1) * 150}ms` }}>
                  <circle cx="100" cy={item.y - 5} r="4" fill="hsl(25, 100%, 50%)" />
                  <text x="115" y={item.y} fill="hsl(0, 0%, 80%)" fontSize="14">{item.text}</text>
                </g>
              ))}
              <rect x="430" y="100" width="320" height="300" rx="16" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 30%)" strokeWidth="2" strokeDasharray="6 4" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="590" y="140" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="18" fontWeight="bold">{en ? "AGI — General" : "AGI — General"}</text>
              <text x="590" y="170" textAnchor="middle" fill="hsl(0, 0%, 40%)" fontSize="13">{en ? "❌ Does not exist yet" : "❌ No existe aún"}</text>
              {(en ? [
                { y: 210, text: "Any cognitive task" },
                { y: 245, text: "Learns from everything" },
                { y: 280, text: "Transfers across domains" },
                { y: 315, text: "Reasons like a human" },
              ] : [
                { y: 210, text: "Cualquier tarea cognitiva" },
                { y: 245, text: "Aprende de todo" },
                { y: 280, text: "Transfiere entre dominios" },
                { y: 315, text: "Razona como un humano" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 3) * 150}ms` }}>
                  <circle cx="480" cy={item.y - 5} r="4" fill="hsl(0, 0%, 40%)" />
                  <text x="495" y={item.y} fill="hsl(0, 0%, 50%)" fontSize="14">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="14">
                {en ? "All the AI you use today is Narrow AI" : "Toda la IA que usas hoy es IA Estrecha"}
              </text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">
                {en ? "Summary" : "Resumen"}
              </text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "🎯", text: "Narrow AI (ANI) is the ONLY AI that exists today" },
                { y: 210, icon: "🔧", text: "Designed for ONE specific task" },
                { y: 260, icon: "🏆", text: "Can surpass humans in its domain" },
                { y: 310, icon: "🚫", text: "Cannot transfer its knowledge to other tasks" },
                { y: 360, icon: "💡", text: "Examples: Siri, GPS, spam filters, Face ID" },
              ] : [
                { y: 160, icon: "🎯", text: "La IA Estrecha (ANI) es la ÚNICA IA que existe hoy" },
                { y: 210, icon: "🔧", text: "Diseñada para UNA tarea específica" },
                { y: 260, icon: "🏆", text: "Puede superar a los humanos en su área" },
                { y: 310, icon: "🚫", text: "No puede transferir su conocimiento a otras tareas" },
                { y: 360, icon: "💡", text: "Ejemplos: Siri, GPS, filtros de spam, Face ID" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0, 0%, 85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="450" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="15" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">
                {en ? "You can now mark this concept as completed! ↑" : "¡Ahora puedes marcar este concepto como completado! ↑"}
              </text>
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
