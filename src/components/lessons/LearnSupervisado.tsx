import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnSupervisado() {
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

  const accentColor = "hsl(25,100%,50%)";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Supervised Learning" : "Aprendizaje Supervisado"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Teaching the machine with labeled examples" : "Enseñar a la máquina con ejemplos etiquetados"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 520" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sl-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(25,15%,8%)" />
              <stop offset="100%" stopColor="hsl(25,10%,4%)" />
            </linearGradient>
            <linearGradient id="sl-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(25,100%,55%)" />
              <stop offset="100%" stopColor="hsl(35,90%,45%)" />
            </linearGradient>
            <filter id="sl-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id="sl-arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0,8 3,0 6" fill="hsl(25,100%,50%)" />
            </marker>
          </defs>
          <rect width="800" height="520" rx="16" fill="url(#sl-bg)" />

          {/* Step 0: Core Concept */}
          {step === 0 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "The Core Idea" : "La Idea Central"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Like a teacher grading exams — feedback drives learning" : "Como un profesor que corrige exámenes — la retroalimentación genera aprendizaje"}
              </text>

              {/* Teacher analogy */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <circle cx="200" cy="180" r="50" fill="hsl(25,30%,10%)" stroke="hsl(25,80%,40%)" strokeWidth="2" />
                <text x="200" y="175" textAnchor="middle" fontSize="38">👩‍🏫</text>
                <text x="200" y="205" textAnchor="middle" fill="hsl(25,80%,60%)" fontSize="11" fontWeight="600">{en ? "TEACHER" : "PROFESOR"}</text>
              </g>

              {/* Provides labels */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: "500ms" }}>
                <line x1="260" y1="180" x2="340" y2="180" stroke="hsl(25,100%,50%)" strokeWidth="2" markerEnd="url(#sl-arr)" />
                <text x="300" y="170" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{en ? "provides labels" : "da etiquetas"}</text>
              </g>

              {/* Examples with labels */}
              {[
                { x: 400, emoji: "🐱", label: en ? "Cat" : "Gato", delay: 600 },
                { x: 510, emoji: "🐶", label: en ? "Dog" : "Perro", delay: 750 },
                { x: 620, emoji: "🐱", label: en ? "Cat" : "Gato", delay: 900 },
              ].map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${item.delay}ms` }}>
                  <rect x={item.x - 40} y="145" width="80" height="75" rx="12" fill="hsl(0,0%,9%)" stroke="hsl(0,0%,20%)" strokeWidth="1" />
                  <text x={item.x} y="178" textAnchor="middle" fontSize="28">{item.emoji}</text>
                  <rect x={item.x - 25} y="195" width="50" height="18" rx="9" fill="hsl(25,80%,15%)" stroke="hsl(25,80%,40%)" strokeWidth="1" />
                  <text x={item.x} y="208" textAnchor="middle" fill="hsl(25,100%,65%)" fontSize="9" fontWeight="600">{item.label} ✓</text>
                </g>
              ))}

              {/* Arrow down to model */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1000ms" }}>
                <line x1="500" y1="230" x2="500" y2="280" stroke="hsl(25,100%,50%)" strokeWidth="2" markerEnd="url(#sl-arr)" />
              </g>

              {/* Model box */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1100ms" }}>
                <rect x="380" y="290" width="240" height="70" rx="16" fill="hsl(25,50%,8%)" stroke="hsl(25,80%,35%)" strokeWidth="2" />
                <text x="500" y="320" textAnchor="middle" fontSize="20">🧠</text>
                <text x="500" y="345" textAnchor="middle" fill="hsl(0,0%,80%)" fontSize="13" fontWeight="600">{en ? "Model learns patterns" : "Modelo aprende patrones"}</text>
              </g>

              {/* New data prediction */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1400ms" }}>
                <line x1="500" y1="370" x2="500" y2="410" stroke="hsl(150,60%,40%)" strokeWidth="2" markerEnd="url(#sl-arr)" />
                <rect x="400" y="420" width="200" height="55" rx="14" fill="hsl(150,30%,8%)" stroke="hsl(150,50%,30%)" strokeWidth="1.5" />
                <text x="440" y="445" textAnchor="middle" fontSize="22">🐱</text>
                <text x="440" y="465" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">{en ? "New image" : "Imagen nueva"}</text>
                <text x="540" y="452" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="14" fontWeight="700">{en ? "→ Cat!" : "→ ¡Gato!"}</text>
              </g>

              <text x="400" y="505" textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="11" opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: "1700ms" }}>
                {en ? "The model generalizes from examples to predict on new, unseen data" : "El modelo generaliza a partir de ejemplos para predecir con datos nuevos"}
              </text>
            </g>
          )}

          {/* Step 1: The Training Loop */}
          {step === 1 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "The Training Loop" : "El Ciclo de Entrenamiento"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "How the model learns step by step" : "Cómo aprende el modelo paso a paso"}
              </text>

              {(en ? [
                { x: 130, icon: "📦", title: "Input Data", sub: "Image of a cat", color: "hsl(200,50%,35%)" },
                { x: 300, icon: "🧠", title: "Model Predicts", sub: '"Dog?" (wrong!)', color: "hsl(280,50%,40%)" },
                { x: 470, icon: "❌", title: "Compare", sub: "Prediction ≠ Label", color: "hsl(0,60%,45%)" },
                { x: 640, icon: "⚙️", title: "Adjust Weights", sub: "Reduce the error", color: "hsl(25,80%,45%)" },
              ] : [
                { x: 130, icon: "📦", title: "Dato de Entrada", sub: "Imagen de un gato", color: "hsl(200,50%,35%)" },
                { x: 300, icon: "🧠", title: "Modelo Predice", sub: '"¿Perro?" (¡mal!)', color: "hsl(280,50%,40%)" },
                { x: 470, icon: "❌", title: "Comparar", sub: "Predicción ≠ Etiqueta", color: "hsl(0,60%,45%)" },
                { x: 640, icon: "⚙️", title: "Ajustar Pesos", sub: "Reducir el error", color: "hsl(25,80%,45%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x={item.x - 65} y="110" width="130" height="110" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx={item.x} cy="145" r="22" fill={item.color} opacity="0.15" />
                  <text x={item.x} y="152" textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y="185" textAnchor="middle" fill="hsl(0,0%,90%)" fontSize="11" fontWeight="600">{item.title}</text>
                  <text x={item.x} y="205" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{item.sub}</text>
                  {i < 3 && <line x1={item.x + 67} y1="165" x2={item.x + 103} y2="165" stroke={item.color} strokeWidth="1.5" markerEnd="url(#sl-arr)" />}
                </g>
              ))}

              {/* Loop arrow back */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1200ms" }}>
                <path d="M 640 225 Q 640 290 400 290 Q 130 290 130 225" fill="none" stroke="hsl(150,60%,40%)" strokeWidth="2" strokeDasharray="6 4" />
                <text x="400" y="285" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="12" fontWeight="600">
                  {en ? "🔄 Repeat thousands of times" : "🔄 Repetir miles de veces"}
                </text>
              </g>

              {/* After training */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "1500ms" }}>
                <rect x="180" y="330" width="440" height="100" rx="16" fill="hsl(150,20%,6%)" stroke="hsl(150,50%,25%)" strokeWidth="1.5" />
                <text x="400" y="365" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="15" fontWeight="700">
                  {en ? "After training:" : "Después del entrenamiento:"}
                </text>
                <text x="280" y="400" textAnchor="middle" fontSize="22">🐱</text>
                <text x="330" y="400" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">→</text>
                <text x="380" y="400" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="13" fontWeight="600">{en ? '"Cat!" ✅' : '"¡Gato!" ✅'}</text>
                <text x="520" y="400" textAnchor="middle" fontSize="22">🐶</text>
                <text x="555" y="400" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13">→</text>
                <text x="600" y="400" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="13" fontWeight="600">{en ? '"Dog!" ✅' : '"¡Perro!" ✅'}</text>
              </g>

              <text x="400" y="475" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">
                {en ? "This process is called backpropagation — adjusting weights to minimize error" : "Este proceso se llama backpropagation — ajustar pesos para minimizar el error"}
              </text>
            </g>
          )}

          {/* Step 2: Classification vs Regression */}
          {step === 2 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "Two Types of Tasks" : "Dos Tipos de Tareas"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "Classification (categories) vs. Regression (numbers)" : "Clasificación (categorías) vs. Regresión (números)"}
              </text>

              {/* Classification */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "200ms" }}>
                <rect x="55" y="95" width="320" height="320" rx="16" fill="hsl(200,20%,6%)" stroke="hsl(200,60%,30%)" strokeWidth="1.5" />
                <rect x="55" y="95" width="320" height="38" rx="16" fill="hsl(200,30%,10%)" />
                <text x="215" y="120" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="15" fontWeight="700">
                  🏷️ {en ? "Classification" : "Clasificación"}
                </text>
                <text x="215" y="160" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12" fontStyle="italic">
                  {en ? '"What category does this belong to?"' : '"¿A qué categoría pertenece?"'}
                </text>

                {(en ? [
                  { icon: "📧", text: "Spam or Not Spam" },
                  { icon: "🏥", text: "Benign or Malignant" },
                  { icon: "🖼️", text: "Cat, Dog, or Bird" },
                  { icon: "😊", text: "Positive or Negative sentiment" },
                ] : [
                  { icon: "📧", text: "Spam o No Spam" },
                  { icon: "🏥", text: "Benigno o Maligno" },
                  { icon: "🖼️", text: "Gato, Perro o Pájaro" },
                  { icon: "😊", text: "Sentimiento Positivo o Negativo" },
                ]).map((item, i) => (
                  <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${400 + i * 200}ms` }}>
                    <text x="90" y={200 + i * 40} fontSize="16">{item.icon}</text>
                    <text x="115" y={200 + i * 40} fill="hsl(0,0%,70%)" fontSize="12">{item.text}</text>
                  </g>
                ))}
                <text x="215" y="390" textAnchor="middle" fill="hsl(200,50%,50%)" fontSize="11" fontWeight="500">
                  {en ? "Output: discrete label" : "Salida: etiqueta discreta"}
                </text>
              </g>

              {/* Regression */}
              <g opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: "400ms" }}>
                <rect x="425" y="95" width="320" height="320" rx="16" fill="hsl(150,20%,6%)" stroke="hsl(150,50%,30%)" strokeWidth="1.5" />
                <rect x="425" y="95" width="320" height="38" rx="16" fill="hsl(150,30%,10%)" />
                <text x="585" y="120" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="15" fontWeight="700">
                  📈 {en ? "Regression" : "Regresión"}
                </text>
                <text x="585" y="160" textAnchor="middle" fill="hsl(0,0%,65%)" fontSize="12" fontStyle="italic">
                  {en ? '"What number will it be?"' : '"¿Qué número será?"'}
                </text>

                {(en ? [
                  { icon: "🏠", text: "House price: $425,000" },
                  { icon: "🌡️", text: "Temperature: 23.5°C" },
                  { icon: "📊", text: "Stock price: $182.30" },
                  { icon: "⏱️", text: "Delivery time: 35 min" },
                ] : [
                  { icon: "🏠", text: "Precio de casa: $425,000" },
                  { icon: "🌡️", text: "Temperatura: 23.5°C" },
                  { icon: "📊", text: "Precio de acción: $182.30" },
                  { icon: "⏱️", text: "Tiempo de entrega: 35 min" },
                ]).map((item, i) => (
                  <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${600 + i * 200}ms` }}>
                    <text x="460" y={200 + i * 40} fontSize="16">{item.icon}</text>
                    <text x="485" y={200 + i * 40} fill="hsl(0,0%,70%)" fontSize="12">{item.text}</text>
                  </g>
                ))}
                <text x="585" y="390" textAnchor="middle" fill="hsl(150,50%,50%)" fontSize="11" fontWeight="500">
                  {en ? "Output: continuous number" : "Salida: número continuo"}
                </text>
              </g>

              <text x="400" y="460" textAnchor="middle" fill="hsl(25,80%,55%)" fontSize="13" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1400ms" }}>
                {en ? "Both use labeled data — the difference is the type of output" : "Ambas usan datos etiquetados — la diferencia es el tipo de salida"}
              </text>
            </g>
          )}

          {/* Step 3: Real-World Examples */}
          {step === 3 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}
              </text>

              {(en ? [
                { icon: "📧", title: "Email Spam Filter", desc: "Gmail classifies millions of emails daily", stat: "99.9% accuracy", color: "hsl(200,60%,35%)" },
                { icon: "🏥", title: "Medical Diagnosis", desc: "Detects tumors in X-rays and MRIs", stat: "Rivals expert doctors", color: "hsl(0,50%,40%)" },
                { icon: "💰", title: "Credit Scoring", desc: "Banks predict default probability", stat: "Used for every loan", color: "hsl(150,50%,35%)" },
                { icon: "🎯", title: "Recommendations", desc: "Netflix, Spotify predict what you'll like", stat: "80% of Netflix views", color: "hsl(280,50%,40%)" },
                { icon: "🗣️", title: "Voice Assistants", desc: "Siri, Alexa convert speech to text", stat: "Billions of queries/day", color: "hsl(40,70%,40%)" },
              ] : [
                { icon: "📧", title: "Filtro de Spam", desc: "Gmail clasifica millones de emails diariamente", stat: "99.9% de precisión", color: "hsl(200,60%,35%)" },
                { icon: "🏥", title: "Diagnóstico Médico", desc: "Detecta tumores en radiografías y resonancias", stat: "Rivaliza con médicos expertos", color: "hsl(0,50%,40%)" },
                { icon: "💰", title: "Scoring Crediticio", desc: "Bancos predicen probabilidad de impago", stat: "Usado en cada préstamo", color: "hsl(150,50%,35%)" },
                { icon: "🎯", title: "Recomendaciones", desc: "Netflix, Spotify predicen lo que te gustará", stat: "80% de vistas en Netflix", color: "hsl(280,50%,40%)" },
                { icon: "🗣️", title: "Asistentes de Voz", desc: "Siri, Alexa convierten voz a texto", stat: "Billones de consultas/día", color: "hsl(40,70%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-600" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x="80" y={90 + i * 80} width="640" height="65" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={122 + i * 80} r="20" fill={item.color} opacity="0.15" />
                  <text x="125" y={128 + i * 80} textAnchor="middle" fontSize="22">{item.icon}</text>
                  <text x="165" y={113 + i * 80} fill="hsl(0,0%,90%)" fontSize="13" fontWeight="700">{item.title}</text>
                  <text x="165" y={133 + i * 80} fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x="680" y={128 + i * 80} textAnchor="end" fill={item.color} fontSize="10" fontWeight="600">{item.stat}</text>
                </g>
              ))}

              <text x="400" y="500" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12">
                {en ? "Supervised learning is the most widely used type of ML in production" : "El aprendizaje supervisado es el tipo de ML más usado en producción"}
              </text>
            </g>
          )}

          {/* Step 4: Key Challenges */}
          {step === 4 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "Key Challenges" : "Desafíos Clave"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "What can go wrong with supervised learning?" : "¿Qué puede salir mal con el aprendizaje supervisado?"}
              </text>

              {(en ? [
                { icon: "🏷️", title: "Labeling Cost", desc: "Humans must label thousands/millions of examples", detail: "Medical images need expert doctors to label", color: "hsl(40,70%,40%)" },
                { icon: "📉", title: "Overfitting", desc: "Model memorizes training data instead of learning patterns", detail: "Performs great on training data, fails on new data", color: "hsl(0,60%,45%)" },
                { icon: "⚖️", title: "Bias in Data", desc: "If training data is biased, the model will be too", detail: "Facial recognition failing on certain demographics", color: "hsl(280,50%,45%)" },
                { icon: "📊", title: "Data Quality", desc: "Garbage in = garbage out", detail: "Mislabeled or noisy data leads to poor models", color: "hsl(200,60%,40%)" },
              ] : [
                { icon: "🏷️", title: "Costo de Etiquetado", desc: "Humanos deben etiquetar miles/millones de ejemplos", detail: "Imágenes médicas necesitan médicos expertos", color: "hsl(40,70%,40%)" },
                { icon: "📉", title: "Sobreajuste (Overfitting)", desc: "El modelo memoriza los datos en vez de aprender patrones", detail: "Funciona perfecto en entrenamiento, falla con datos nuevos", color: "hsl(0,60%,45%)" },
                { icon: "⚖️", title: "Sesgo en los Datos", desc: "Si los datos están sesgados, el modelo también lo estará", detail: "Reconocimiento facial fallando en ciertas demografías", color: "hsl(280,50%,45%)" },
                { icon: "📊", title: "Calidad de Datos", desc: "Basura entra = basura sale", detail: "Datos mal etiquetados producen modelos pobres", color: "hsl(200,60%,40%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 300}ms` }}>
                  <rect x="80" y={100 + i * 100} width="640" height="82" rx="14" fill="hsl(0,0%,8%)" stroke={item.color} strokeWidth="1.5" />
                  <circle cx="125" cy={135 + i * 100} r="22" fill={item.color} opacity="0.12" />
                  <text x="125" y={142 + i * 100} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x="170" y={125 + i * 100} fill="hsl(0,0%,90%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x="170" y={147 + i * 100} fill="hsl(0,0%,55%)" fontSize="11.5">{item.desc}</text>
                  <text x="170" y={167 + i * 100} fill="hsl(0,0%,40%)" fontSize="10" fontStyle="italic">{item.detail}</text>
                </g>
              ))}
            </g>
          )}

          {/* Step 5: Supervised vs Other Paradigms */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "Supervised vs. Other Paradigms" : "Supervisado vs. Otros Paradigmas"}
              </text>
              <text x="400" y="70" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">
                {en ? "How does it compare to Unsupervised and Reinforcement Learning?" : "¿Cómo se compara con No Supervisado y por Refuerzo?"}
              </text>

              {(en ? [
                { icon: "🏷️", title: "Supervised", desc: "Learns from labeled data (input → correct answer)", strength: "Highest accuracy when labels are available", color: "hsl(25,100%,50%)", y: 95 },
                { icon: "🔍", title: "Unsupervised", desc: "Finds patterns in unlabeled data (no answers given)", strength: "Discovers hidden structure without human effort", color: "hsl(200,60%,50%)", y: 225 },
                { icon: "🎮", title: "Reinforcement", desc: "Learns by trial and error with rewards/penalties", strength: "Best for sequential decision-making tasks", color: "hsl(150,60%,45%)", y: 355 },
              ] : [
                { icon: "🏷️", title: "Supervisado", desc: "Aprende de datos etiquetados (entrada → respuesta correcta)", strength: "Mayor precisión cuando hay etiquetas disponibles", color: "hsl(25,100%,50%)", y: 95 },
                { icon: "🔍", title: "No Supervisado", desc: "Encuentra patrones en datos sin etiquetar (sin respuestas)", strength: "Descubre estructura oculta sin esfuerzo humano", color: "hsl(200,60%,50%)", y: 225 },
                { icon: "🎮", title: "Por Refuerzo", desc: "Aprende por prueba y error con premios/castigos", strength: "Mejor para tareas de decisiones secuenciales", color: "hsl(150,60%,45%)", y: 355 },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-700" style={{ transitionDelay: `${i * 350}ms` }}>
                  <rect x="80" y={item.y} width="640" height="110" rx="16" fill="hsl(0,0%,7%)" stroke={item.color} strokeWidth={i === 0 ? "2.5" : "1.5"} />
                  <circle cx="135" cy={item.y + 40} r="26" fill={item.color} opacity="0.15" />
                  <text x="135" y={item.y + 47} textAnchor="middle" fontSize="26">{item.icon}</text>
                  <text x="185" y={item.y + 30} fill="hsl(0,0%,90%)" fontSize="15" fontWeight="700">{item.title}</text>
                  <text x="185" y={item.y + 52} fill="hsl(0,0%,55%)" fontSize="12">{item.desc}</text>
                  <text x="185" y={item.y + 80} fill={item.color} fontSize="11" fontWeight="500">✦ {item.strength}</text>
                  {i === 0 && <text x="690" y={item.y + 20} textAnchor="end" fill={item.color} fontSize="10" fontWeight="700">{en ? "← YOU ARE HERE" : "← ESTÁS AQUÍ"}</text>}
                </g>
              ))}
            </g>
          )}

          {/* Step 6: Summary */}
          {step === 5 && (
            <g>
              <text x="400" y="45" textAnchor="middle" fill="url(#sl-accent)" fontSize="20" fontWeight="bold" filter="url(#sl-glow)">
                {en ? "Summary" : "Resumen"}
              </text>

              <g opacity={animate ? 1 : 0} className="transition-all duration-500">
                <rect x="100" y="75" width="600" height="380" rx="20" fill="hsl(0,0%,7%)" stroke="hsl(25,80%,25%)" strokeWidth="1.5" />
              </g>

              {(en ? [
                { icon: "🏷️", text: "Trained with data + labels (correct answers)" },
                { icon: "🔁", text: "Training loop: predict → compare → adjust → repeat" },
                { icon: "📊", text: "Two types: Classification (categories) & Regression (numbers)" },
                { icon: "🎯", text: "Can generalize to predict on new, unseen data" },
                { icon: "🌍", text: "Used in spam filters, medical diagnosis, recommendations" },
                { icon: "⚠️", text: "Challenges: labeling cost, overfitting, data bias" },
                { icon: "💡", text: "Most common type of ML deployed in production" },
              ] : [
                { icon: "🏷️", text: "Se entrena con datos + etiquetas (respuestas correctas)" },
                { icon: "🔁", text: "Ciclo: predecir → comparar → ajustar → repetir" },
                { icon: "📊", text: "Dos tipos: Clasificación (categorías) y Regresión (números)" },
                { icon: "🎯", text: "Puede generalizar para predecir con datos nuevos" },
                { icon: "🌍", text: "Usado en spam, diagnóstico médico, recomendaciones" },
                { icon: "⚠️", text: "Desafíos: costo de etiquetado, sobreajuste, sesgo" },
                { icon: "💡", text: "El tipo de ML más común en producción" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-all duration-500" style={{ transitionDelay: `${i * 150}ms` }}>
                  <text x="150" y={123 + i * 46} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x="180" y={123 + i * 46} fill="hsl(0,0%,85%)" fontSize="13">{item.text}</text>
                </g>
              ))}

              <text x="400" y="490" textAnchor="middle" fill="hsl(25,100%,50%)" fontSize="14" fontWeight="600" opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                {en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}
              </text>
            </g>
          )}

          {/* Step dots */}
          <g>
            {Array.from({ length: maxSteps }).map((_, i) => (
              <circle key={i} cx={400 + (i - (maxSteps - 1) / 2) * 18} cy="510" r={i === step ? 4 : 2.5} fill={i === step ? accentColor : "hsl(0,0%,25%)"} className="transition-all duration-300" />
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
