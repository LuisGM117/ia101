import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSupervisado() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Supervised Learning" : "Aprendizaje Supervisado"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Teaching the machine with labeled examples" : "Enseñar a la máquina con ejemplos etiquetados"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr2" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "How Does It Work?" : "¿Cómo funciona?"}</text>
              <text x="400" y="100" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Like a teacher grading exams" : "Como un profesor que corrige exámenes"}</text>
              {[
                { x: 130, emoji: "🐱", label: en ? "Cat ✓" : "Gato ✓" },
                { x: 270, emoji: "🐶", label: en ? "Dog ✓" : "Perro ✓" },
                { x: 410, emoji: "🐱", label: en ? "Cat ✓" : "Gato ✓" },
                { x: 550, emoji: "🐶", label: en ? "Dog ✓" : "Perro ✓" },
                { x: 690, emoji: "🐱", label: en ? "Cat ✓" : "Gato ✓" },
              ].map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <rect x={item.x - 45} y="140" width="90" height="90" rx="12" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1" />
                  <text x={item.x} y="185" textAnchor="middle" fontSize="35">{item.emoji}</text>
                  <text x={item.x} y="215" textAnchor="middle" fill="hsl(25, 100%, 60%)" fontSize="11" fontWeight="600">{item.label}</text>
                </g>
              ))}
              <text x="400" y="265" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="12">{en ? "↑ Data with labels (the correct answer)" : "↑ Datos con etiquetas (la respuesta correcta)"}</text>
              <line x1="400" y1="280" x2="400" y2="320" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr2)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="300" y="330" width="200" height="60" rx="14" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="355" textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="bold">{en ? "🧠 Model" : "🧠 Modelo"}</text>
              <text x="400" y="375" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="11">{en ? "Learns patterns" : "Aprende patrones"}</text>
              <text x="400" y="450" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "The AI sees thousands of labeled examples and learns the differences" : "La IA ve miles de ejemplos etiquetados y aprende las diferencias"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "The Learning Process" : "El Proceso de Aprendizaje"}</text>
              {(en ? [
                { x: 130, y: 200, icon: "📦", title: "Data", sub: "Thousands of examples" },
                { x: 310, y: 200, icon: "🏷️", title: "Labels", sub: "Correct answer" },
                { x: 490, y: 200, icon: "🧠", title: "Train", sub: "Adjust weights" },
                { x: 670, y: 200, icon: "✅", title: "Predict", sub: "New data" },
              ] : [
                { x: 130, y: 200, icon: "📦", title: "Datos", sub: "Miles de ejemplos" },
                { x: 310, y: 200, icon: "🏷️", title: "Etiquetas", sub: "Respuesta correcta" },
                { x: 490, y: 200, icon: "🧠", title: "Entrena", sub: "Ajusta pesos" },
                { x: 670, y: 200, icon: "✅", title: "Predice", sub: "Nuevos datos" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 250}ms` }}>
                  <rect x={item.x - 70} y={item.y - 50} width="140" height="120" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 5} textAnchor="middle" fontSize="30">{item.icon}</text>
                  <text x={item.x} y={item.y + 25} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="13" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 45} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="11">{item.sub}</text>
                  {i < 3 && <line x1={item.x + 70} y1={item.y} x2={item.x + 110} y2={item.y} stroke="hsl(25, 100%, 50%)" strokeWidth="1.5" markerEnd="url(#arr2)" />}
                </g>
              ))}
              <rect x="150" y="340" width="500" height="50" rx="10" fill="hsl(25, 100%, 10%)" stroke="hsl(25, 100%, 30%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="370" textAnchor="middle" fill="hsl(0, 0%, 75%)" fontSize="14">{en ? "After training, it can classify data it has never seen" : "Después de entrenar, puede clasificar datos que nunca ha visto"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Real-World Examples" : "Ejemplos en el Mundo Real"}</text>
              {(en ? [
                { x: 200, y: 170, icon: "📧", title: "Spam Filter", desc: "Is it spam or not?" },
                { x: 600, y: 170, icon: "🏥", title: "Diagnosis", desc: "Tumor or not?" },
                { x: 200, y: 330, icon: "💰", title: "House Prices", desc: "Predict value $" },
                { x: 600, y: 330, icon: "🎯", title: "Recommendations", desc: "Will you like it?" },
              ] : [
                { x: 200, y: 170, icon: "📧", title: "Filtro de Spam", desc: "¿Es spam o no?" },
                { x: 600, y: 170, icon: "🏥", title: "Diagnóstico", desc: "¿Tumor o no?" },
                { x: 200, y: 330, icon: "💰", title: "Precio de casas", desc: "Predecir valor $" },
                { x: 600, y: 330, icon: "🎯", title: "Recomendaciones", desc: "¿Te gustará?" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 100} y={item.y - 50} width="200" height="100" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 10} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 15} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 35} textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="12">{item.desc}</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "All of them need historical data with the correct answer" : "Todos necesitan datos históricos con la respuesta correcta"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "🏷️", text: "Trained with data + labels (correct answers)" },
                { y: 210, icon: "🔁", text: "Compares its prediction with the label and corrects itself" },
                { y: 260, icon: "🎯", text: "Can then predict on new, unseen data" },
                { y: 310, icon: "📊", text: "Most common type of ML in the industry" },
                { y: 360, icon: "💡", text: "E.g.: spam, diagnoses, pricing, recommendations" },
              ] : [
                { y: 160, icon: "🏷️", text: "Se entrena con datos + etiquetas (respuestas correctas)" },
                { y: 210, icon: "🔁", text: "Compara su predicción con la etiqueta y se corrige" },
                { y: 260, icon: "🎯", text: "Después puede predecir sobre datos nuevos" },
                { y: 310, icon: "📊", text: "Tipo más común de ML en la industria" },
                { y: 360, icon: "💡", text: "Ej: spam, diagnósticos, precios, recomendaciones" },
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
