import { useState, useEffect } from "react";

export function LearnAlexNet() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">AlexNet</h2>
        <p className="text-muted-foreground text-lg">El modelo que demostró que el Deep Learning era el camino</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold">ImageNet 2012: El Momento Clave</text>
              <text x="400" y="120" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="15" opacity={animate?1:0} className="transition-opacity duration-500">Competencia anual: clasificar 1.2M imágenes en 1000 categorías</text>
              {/* Error bars */}
              {[
                { x: 200, h: 200, label: "Métodos clásicos", pct: "26%", color: "hsl(0,0%,35%)" },
                { x: 400, h: 200, label: "Mejor 2011", pct: "25.8%", color: "hsl(0,0%,40%)" },
                { x: 600, h: 100, label: "AlexNet 2012", pct: "15.3%", color: "hsl(150,60%,45%)" },
              ].map((bar, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*350}ms` }}>
                  <rect x={bar.x-50} y={380-bar.h} width="100" height={bar.h} rx="8" fill={bar.color} opacity="0.5" />
                  <text x={bar.x} y={375-bar.h} textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="16" fontWeight="bold">{bar.pct}</text>
                  <text x={bar.x} y="410" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="12">{bar.label}</text>
                </g>
              ))}
              <text x="400" y="160" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">Tasa de error (menor = mejor)</text>
              <text x="400" y="460" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">AlexNet redujo el error un 41% — fue un shock</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold">¿Qué hizo diferente AlexNet?</text>
              {[
                { y: 130, icon: "🧠", text: "Red neuronal convolucional profunda (8 capas)" },
                { y: 190, icon: "🎮", text: "Entrenada en GPUs de NVIDIA (60x más rápido)" },
                { y: 250, icon: "📸", text: "1.2 millones de imágenes de ImageNet" },
                { y: 310, icon: "✨", text: "Técnicas nuevas: ReLU, Dropout, Data Augmentation" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <text x="140" y={item.y} fontSize="24">{item.icon}</text>
                  <text x="185" y={item.y} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text>
                </g>
              ))}
              <rect x="150" y="370" width="500" height="50" rx="12" fill="hsl(150,60%,8%)" stroke="hsl(150,60%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" />
              <text x="400" y="400" textAnchor="middle" fill="hsl(150,60%,65%)" fontSize="14" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">La combinación de datos + GPUs + redes profundas = revolución</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold">Efecto Dominó</text>
              <text x="400" y="85" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="14">Después de AlexNet, todo cambió:</text>
              {[
                { y: 130, year: "2012", text: "AlexNet gana ImageNet → todos adoptan Deep Learning" },
                { y: 180, year: "2014", text: "GoogLeNet y VGGNet mejoran la arquitectura" },
                { y: 230, year: "2015", text: "ResNet supera a humanos en reconocimiento de imágenes" },
                { y: 280, year: "2017", text: "Transformers (\"Attention is All You Need\")" },
                { y: 330, year: "2020", text: "GPT-3 demuestra que escalar funciona" },
                { y: 380, year: "2022", text: "ChatGPT: la IA llega al público general" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="140" y={item.y} fill="hsl(150,60%,55%)" fontSize="14" fontWeight="bold">{item.year}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,75%)" fontSize="14">{item.text}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="55" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="22" fontWeight="bold">Resumen</text>
              <rect x="100" y="90" width="600" height="300" rx="20" fill="hsl(0,0%,9%)" stroke="hsl(150,60%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              {[
                { y: 150, icon: "🏆", text: "AlexNet ganó ImageNet 2012 aplastantemente" },
                { y: 200, icon: "🎮", text: "Primer uso exitoso de GPUs para entrenar redes" },
                { y: 250, icon: "📊", text: "Probó que Deep Learning > métodos clásicos" },
                { y: 300, icon: "🔥", text: "Inició la era moderna de la IA (2012-hoy)" },
                { y: 350, icon: "💡", text: "Sin AlexNet, no existirían ChatGPT ni DALL-E" },
              ].map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*200}ms` }}>
                  <text x="160" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="200" y={item.y} fill="hsl(0,0%,85%)" fontSize="16">{item.text}</text>
                </g>
              ))}
              <text x="400" y="440" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">¡Marca este concepto como completado! ↑</text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center justify-center gap-6">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">← Anterior</button>
        <div className="flex gap-2">{Array.from({ length: maxSteps }).map((_, i) => (<button key={i} onClick={() => setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === step ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />))}</div>
        <button onClick={() => setStep(Math.min(maxSteps - 1, step + 1))} disabled={step === maxSteps - 1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">Siguiente →</button>
      </div>
    </div>
  );
}
