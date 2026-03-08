import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnNoSupervisado() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Unsupervised Learning" : "Aprendizaje No Supervisado"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "The machine finds hidden patterns on its own" : "La máquina encuentra patrones ocultos por sí sola"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "How Does It Work?" : "¿Cómo funciona?"}</text>
              <text x="400" y="95" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "No labels — the machine discovers groups on its own" : "Sin etiquetas — la máquina descubre los grupos sola"}</text>
              {[
                { cx: 200, cy: 200, color: "hsl(0, 70%, 50%)" },
                { cx: 230, cy: 180, color: "hsl(0, 70%, 50%)" },
                { cx: 210, cy: 230, color: "hsl(0, 70%, 50%)" },
                { cx: 250, cy: 210, color: "hsl(0, 70%, 50%)" },
                { cx: 400, cy: 300, color: "hsl(200, 70%, 50%)" },
                { cx: 430, cy: 280, color: "hsl(200, 70%, 50%)" },
                { cx: 380, cy: 320, color: "hsl(200, 70%, 50%)" },
                { cx: 420, cy: 340, color: "hsl(200, 70%, 50%)" },
                { cx: 600, cy: 200, color: "hsl(120, 50%, 45%)" },
                { cx: 580, cy: 230, color: "hsl(120, 50%, 45%)" },
                { cx: 620, cy: 180, color: "hsl(120, 50%, 45%)" },
                { cx: 630, cy: 220, color: "hsl(120, 50%, 45%)" },
              ].map((dot, i) => (
                <circle key={i} cx={dot.cx} cy={dot.cy} r="10" fill={animate ? dot.color : "hsl(0, 0%, 40%)"} className="transition-all duration-1000" style={{ transitionDelay: `${i * 80}ms` }} />
              ))}
              {animate && (
                <>
                  <circle cx="222" cy="205" r="55" fill="none" stroke="hsl(0, 70%, 50%)" strokeWidth="1.5" strokeDasharray="5 3" className="transition-opacity duration-1000" opacity="0.5" />
                  <circle cx="407" cy="310" r="55" fill="none" stroke="hsl(200, 70%, 50%)" strokeWidth="1.5" strokeDasharray="5 3" className="transition-opacity duration-1000" opacity="0.5" />
                  <circle cx="607" cy="207" r="55" fill="none" stroke="hsl(120, 50%, 45%)" strokeWidth="1.5" strokeDasharray="5 3" className="transition-opacity duration-1000" opacity="0.5" />
                </>
              )}
              <text x="222" y="280" textAnchor="middle" fill="hsl(0, 70%, 60%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">{en ? "Group A" : "Grupo A"}</text>
              <text x="407" y="385" textAnchor="middle" fill="hsl(200, 70%, 60%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">{en ? "Group B" : "Grupo B"}</text>
              <text x="607" y="280" textAnchor="middle" fill="hsl(120, 50%, 55%)" fontSize="12" opacity={animate ? 1 : 0} className="transition-opacity duration-1000">{en ? "Group C" : "Grupo C"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "The AI groups similar data without knowing what they are" : "La IA agrupa datos similares sin saber qué son"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Supervised vs Unsupervised" : "Supervisado vs No Supervisado"}</text>
              <rect x="50" y="100" width="320" height="280" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="210" y="135" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="16" fontWeight="bold">{en ? "Supervised" : "Supervisado"}</text>
              <text x="210" y="175" textAnchor="middle" fontSize="30">🏷️ → 🧠 → ✅</text>
              <text x="210" y="210" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="13">{en ? '"This is a cat, this is a dog"' : '"Esto es un gato, esto es un perro"'}</text>
              <text x="210" y="240" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="12">{en ? "Needs human labels" : "Necesita etiquetas humanas"}</text>
              <text x="210" y="270" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="12">{en ? "Predicts known categories" : "Predice categorías conocidas"}</text>

              <rect x="430" y="100" width="320" height="280" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(200, 70%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="590" y="135" textAnchor="middle" fill="hsl(200, 70%, 50%)" fontSize="16" fontWeight="bold">{en ? "Unsupervised" : "No Supervisado"}</text>
              <text x="590" y="175" textAnchor="middle" fontSize="30">❓ → 🧠 → 🔍</text>
              <text x="590" y="210" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="13">{en ? '"Organize this data by similarity"' : '"Organiza estos datos por similitud"'}</text>
              <text x="590" y="240" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="12">{en ? "No labels needed" : "No necesita etiquetas"}</text>
              <text x="590" y="270" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="12">{en ? "Discovers unknown groups" : "Descubre grupos desconocidos"}</text>

              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "One learns with answers, the other discovers without them" : "Uno aprende con respuestas, el otro descubre sin ellas"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Real-World Examples" : "Ejemplos Reales"}</text>
              {(en ? [
                { x: 200, y: 180, icon: "🛒", title: "Customer Segmentation", desc: "Group similar buyers" },
                { x: 600, y: 180, icon: "🔴", title: "Anomaly Detection", desc: "Find banking fraud" },
                { x: 200, y: 340, icon: "🧬", title: "Genomics", desc: "Group similar genes" },
                { x: 600, y: 340, icon: "📰", title: "News Clustering", desc: "Google News categorizes topics" },
              ] : [
                { x: 200, y: 180, icon: "🛒", title: "Segmentación de clientes", desc: "Agrupar compradores similares" },
                { x: 600, y: 180, icon: "🔴", title: "Detección de anomalías", desc: "Encontrar fraudes bancarios" },
                { x: 200, y: 340, icon: "🧬", title: "Genómica", desc: "Agrupar genes similares" },
                { x: 600, y: 340, icon: "📰", title: "Agrupación de noticias", desc: "Google News categoriza temas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 55} width="220" height="110" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 10} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 18} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 38} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Ideal when you don't know what categories exist" : "Ideal cuando no sabes qué categorías existen"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "🔍", text: "The machine finds patterns without human labels" },
                { y: 210, icon: "📊", text: "Groups data by similarity (clustering)" },
                { y: 260, icon: "🔴", text: "Detects anomalies (data that doesn't fit)" },
                { y: 310, icon: "❌", text: "Doesn't predict — discovers hidden structure" },
                { y: 360, icon: "💡", text: "E.g.: customer segmentation, fraud detection" },
              ] : [
                { y: 160, icon: "🔍", text: "La máquina encuentra patrones sin etiquetas humanas" },
                { y: 210, icon: "📊", text: "Agrupa datos por similitud (clustering)" },
                { y: 260, icon: "🔴", text: "Detecta anomalías (datos que no encajan)" },
                { y: 310, icon: "❌", text: "No predice — descubre estructura oculta" },
                { y: 360, icon: "💡", text: "Ej: segmentación de clientes, detección de fraude" },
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
