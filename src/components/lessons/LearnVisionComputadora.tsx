import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnVisionComputadora() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Computer Vision (CV)" : "Visión por Computadora (CV)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Extracting meaning from pixels — giving eyes to AI" : "Extraer significado de píxeles — darle ojos a la IA"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr4" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "How Does AI See?" : "¿Cómo ve una IA?"}</text>
              <rect x="100" y="120" width="200" height="200" rx="8" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {Array.from({ length: 64 }).map((_, i) => {
                const row = Math.floor(i / 8);
                const col = i % 8;
                const brightness = Math.random() * 60 + 20;
                return (
                  <rect key={i} x={105 + col * 24} y={125 + row * 24} width="20" height="20" rx="2" fill={`hsl(0, 0%, ${brightness}%)`} opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: `${i * 15}ms` }} />
                );
              })}
              <text x="200" y="345" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{en ? "Image = Pixel matrix" : "Imagen = Matriz de píxeles"}</text>
              <line x1="310" y1="220" x2="400" y2="220" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr4)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="410" y="150" width="140" height="140" rx="14" fill="hsl(25, 100%, 10%)" stroke="hsl(25, 100%, 35%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="480" y="215" textAnchor="middle" fontSize="35">🧠</text>
              <text x="480" y="250" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="12">{en ? "Neural Network" : "Red Neuronal"}</text>
              <line x1="560" y1="220" x2="620" y2="220" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr4)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="630" y="185" width="120" height="70" rx="10" fill="hsl(120, 40%, 12%)" stroke="hsl(120, 40%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="690" y="215" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{en ? "🐱 Cat" : "🐱 Gato"}</text>
              <text x="690" y="240" textAnchor="middle" fill="hsl(120, 40%, 60%)" fontSize="12">98.5%</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "AI converts pixels into numbers and detects visual patterns" : "La IA convierte píxeles en números y detecta patrones visuales"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Convolutional Network (CNN) Layers" : "Capas de una Red Convolucional (CNN)"}</text>
              {(en ? [
                { x: 100, w: 120, label: "Edges", desc: "Simple lines", color: "hsl(200, 60%, 40%)" },
                { x: 260, w: 120, label: "Textures", desc: "Local patterns", color: "hsl(180, 50%, 40%)" },
                { x: 420, w: 120, label: "Parts", desc: "Eyes, ears", color: "hsl(160, 50%, 40%)" },
                { x: 580, w: 120, label: "Object", desc: "It's a cat!", color: "hsl(25, 100%, 40%)" },
              ] : [
                { x: 100, w: 120, label: "Bordes", desc: "Líneas simples", color: "hsl(200, 60%, 40%)" },
                { x: 260, w: 120, label: "Texturas", desc: "Patrones locales", color: "hsl(180, 50%, 40%)" },
                { x: 420, w: 120, label: "Partes", desc: "Ojos, orejas", color: "hsl(160, 50%, 40%)" },
                { x: 580, w: 120, label: "Objeto", desc: "¡Un gato!", color: "hsl(25, 100%, 40%)" },
              ]).map((layer, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x={layer.x} y="140" width={layer.w} height="200" rx="10" fill="hsl(0, 0%, 10%)" stroke={layer.color} strokeWidth="2" />
                  <text x={layer.x + layer.w / 2} y="230" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14" fontWeight="600">{layer.label}</text>
                  <text x={layer.x + layer.w / 2} y="260" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{layer.desc}</text>
                  {i < 3 && <line x1={layer.x + layer.w} y1="240" x2={layer.x + layer.w + 40} y2="240" stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr4)" />}
                </g>
              ))}
              <text x="400" y="400" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="14">{en ? "Each layer detects increasingly complex features" : "Cada capa detecta características más complejas"}</text>
              <text x="400" y="430" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="13">{en ? "From simple (edges) to complex (whole objects)" : "De lo simple (bordes) a lo complejo (objetos completos)"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Applications" : "Aplicaciones"}</text>
              {(en ? [
                { x: 200, y: 180, icon: "📱", title: "Face ID", desc: "Unlock with your face" },
                { x: 600, y: 180, icon: "🚗", title: "Self-driving cars", desc: "Detect pedestrians and signs" },
                { x: 200, y: 340, icon: "🏥", title: "AI Radiology", desc: "Detect tumors in X-rays" },
                { x: 600, y: 340, icon: "🏭", title: "Quality Control", desc: "Detect factory defects" },
              ] : [
                { x: 200, y: 180, icon: "📱", title: "Face ID", desc: "Desbloquear con tu cara" },
                { x: 600, y: 180, icon: "🚗", title: "Autos autónomos", desc: "Detectar peatones y señales" },
                { x: 200, y: 340, icon: "🏥", title: "Radiología IA", desc: "Detectar tumores en rayos X" },
                { x: 600, y: 340, icon: "🏭", title: "Control de calidad", desc: "Detectar defectos en fábricas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 55} width="220" height="110" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 10} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 18} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 38} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "👁️", text: 'Giving AI "eyes" to understand images' },
                { y: 210, icon: "🔲", text: "Converts pixels into numbers for processing" },
                { y: 260, icon: "📐", text: "Detects edges → textures → parts → objects" },
                { y: 310, icon: "🧠", text: "Uses Convolutional Neural Networks (CNNs)" },
                { y: 360, icon: "💡", text: "E.g.: Face ID, self-driving cars, medical imaging" },
              ] : [
                { y: 160, icon: "👁️", text: 'Darle "ojos" a la IA para entender imágenes' },
                { y: 210, icon: "🔲", text: "Convierte píxeles en números para procesar" },
                { y: 260, icon: "📐", text: "Detecta bordes → texturas → partes → objetos" },
                { y: 310, icon: "🧠", text: "Usa redes convolucionales (CNN)" },
                { y: 360, icon: "💡", text: "Ej: Face ID, autos autónomos, diagnóstico médico" },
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
