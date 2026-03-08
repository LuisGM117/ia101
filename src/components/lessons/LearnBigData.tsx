import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnBigData() {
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
        <h2 className="text-3xl font-bold text-foreground">Big Data</h2>
        <p className="text-muted-foreground text-lg">{en ? "The fuel of modern AI" : "El combustible de la IA moderna"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold">{en ? "What Is Big Data?" : "¿Qué es Big Data?"}</text>
              <text x="400" y="150" textAnchor="middle" fontSize="50" opacity={animate?1:0} className="transition-opacity duration-700">📊</text>
              <text x="400" y="200" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "Datasets so large that traditional tools" : "Conjuntos de datos tan grandes que las herramientas"}</text>
              <text x="400" y="225" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="16" opacity={animate?1:0} className="transition-opacity duration-700">{en ? "cannot process them" : "tradicionales no pueden procesarlos"}</text>
              {(en ? [
                { x: 200, label: "Volume", sub: "Terabytes+", icon: "📦" },
                { x: 400, label: "Velocity", sub: "Real time", icon: "⚡" },
                { x: 600, label: "Variety", sub: "Text, img, video", icon: "🎨" },
              ] : [
                { x: 200, label: "Volumen", sub: "Terabytes+", icon: "📦" },
                { x: 400, label: "Velocidad", sub: "Tiempo real", icon: "⚡" },
                { x: 600, label: "Variedad", sub: "Texto, img, video", icon: "🎨" },
              ]).map((v, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*300}ms` }}>
                  <circle cx={v.x} cy="320" r="45" fill="hsl(30,90%,10%)" stroke="hsl(30,90%,35%)" strokeWidth="1.5" />
                  <text x={v.x} y="315" textAnchor="middle" fontSize="24">{v.icon}</text>
                  <text x={v.x} y="385" textAnchor="middle" fill="hsl(30,90%,65%)" fontSize="14" fontWeight="600">{v.label}</text>
                  <text x={v.x} y="405" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="12">{v.sub}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The 3 V's of Big Data" : "Las 3 V's del Big Data"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Where Does the Data Come From?" : "¿De dónde salen los datos?"}</text>
              {(en ? [
                { y: 120, icon: "🌐", text: "Internet: billions of indexed web pages" },
                { y: 180, icon: "📱", text: "Social media: 500M tweets/day, 2B posts/day on FB" },
                { y: 240, icon: "📷", text: "ImageNet: 14 million hand-labeled images" },
                { y: 300, icon: "📚", text: "Books, Wikipedia, Reddit, GitHub code" },
                { y: 360, icon: "🎥", text: "YouTube: 500 hours of video uploaded every minute" },
              ] : [
                { y: 120, icon: "🌐", text: "Internet: billones de páginas web indexadas" },
                { y: 180, icon: "📱", text: "Redes sociales: 500M tweets/día, 2B posts/día en FB" },
                { y: 240, icon: "📷", text: "ImageNet: 14 millones de imágenes etiquetadas a mano" },
                { y: 300, icon: "📚", text: "Libros, Wikipedia, Reddit, código de GitHub" },
                { y: 360, icon: "🎥", text: "YouTube: 500 horas de video subidas cada minuto" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="130" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="175" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(30,90%,50%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "GPT-4 trained on ~13 trillion tokens from the internet" : "GPT-4 entrenó con ~13 trillones de tokens de internet"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Why Does It Matter for AI?" : "¿Por qué importa para la IA?"}</text>
              <text x="400" y="120" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-500">{en ? "More data = better AI (scaling laws)" : "Más datos = mejor IA (scaling laws)"}</text>
              {(en ? [
                { x: 200, h: 60, label: "Little data", perf: "Poor" },
                { x: 350, h: 130, label: "Medium data", perf: "Fair" },
                { x: 500, h: 220, label: "Big Data", perf: "Good" },
                { x: 650, h: 280, label: "Internet-scale", perf: "GPT-4" },
              ] : [
                { x: 200, h: 60, label: "Pocos datos", perf: "Mala" },
                { x: 350, h: 130, label: "Datos medios", perf: "Regular" },
                { x: 500, h: 220, label: "Big Data", perf: "Buena" },
                { x: 650, h: 280, label: "Internet-scale", perf: "GPT-4" },
              ]).map((bar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={bar.x-40} y={380-bar.h} width="80" height={bar.h} rx="8" fill="hsl(30,90%,25%)" stroke="hsl(30,90%,45%)" strokeWidth="1" />
                  <text x={bar.x} y={375-bar.h} textAnchor="middle" fill="hsl(30,90%,65%)" fontSize="12" fontWeight="600">{bar.perf}</text>
                  <text x={bar.x} y="410" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{bar.label}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(30,90%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 150, icon: "📊", text: "Big Data = massive data (volume, velocity, variety)" },
                { y: 200, icon: "⛽", text: "It is the essential fuel of modern AI" },
                { y: 250, icon: "📈", text: "More data → better performance (scaling laws)" },
                { y: 300, icon: "🌐", text: "The internet generated the data AI needed" },
                { y: 350, icon: "🔑", text: "Without Big Data, Deep Learning wouldn't have taken off" },
              ] : [
                { y: 150, icon: "📊", text: "Big Data = datos masivos (volumen, velocidad, variedad)" },
                { y: 200, icon: "⛽", text: "Es el combustible esencial de la IA moderna" },
                { y: 250, icon: "📈", text: "Más datos → mejor rendimiento (scaling laws)" },
                { y: 300, icon: "🌐", text: "Internet generó los datos que la IA necesitaba" },
                { y: 350, icon: "🔑", text: "Sin Big Data, el Deep Learning no habría despegado" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(30,90%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
