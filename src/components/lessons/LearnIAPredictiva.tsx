import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIAPredictiva() {
  const [step, setStep] = useState(0);
  const maxSteps = 7;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);
  useEffect(() => { setAnimate(false); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Predictive AI" : "IA Predictiva"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Analyzing the past to predict the future" : "Analizar el pasado para predecir el futuro"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowTeal"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradPred" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(180,25%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="predBarGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(180,60%,40%)" /><stop offset="100%" stopColor="hsl(180,50%,18%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradPred)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "What Is Predictive AI?" : "¿Qué es la IA Predictiva?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Learning from historical data to forecast what comes next" : "Aprender de datos históricos para anticipar lo que viene"}</text>

              {/* Pipeline: Data → Model → Prediction */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                <rect x="70" y="150" width="180" height="130" rx="16" fill="hsl(200,25%,10%)" stroke="hsl(200,50%,35%)" strokeWidth="1.5" />
                <text x="160" y="195" textAnchor="middle" fontSize="35">📊</text>
                <text x="160" y="230" textAnchor="middle" fill="hsl(200,60%,65%)" fontSize="14" fontWeight="700">{en ? "Past Data" : "Datos Pasados"}</text>
                <text x="160" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{en ? "Sales, clicks, weather..." : "Ventas, clics, clima..."}</text>
              </g>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "300ms" }}>
                <line x1="260" y1="215" x2="300" y2="215" stroke="hsl(180,50%,40%)" strokeWidth="2" />
                <polygon points="295,208 310,215 295,222" fill="hsl(180,50%,40%)" />
              </g>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "500ms" }}>
                <rect x="310" y="150" width="180" height="130" rx="16" fill="hsl(180,25%,10%)" stroke="hsl(180,60%,35%)" strokeWidth="1.5" />
                <text x="400" y="195" textAnchor="middle" fontSize="35">🧠</text>
                <text x="400" y="230" textAnchor="middle" fill="hsl(180,60%,60%)" fontSize="14" fontWeight="700">{en ? "ML Model" : "Modelo ML"}</text>
                <text x="400" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{en ? "Finds patterns" : "Encuentra patrones"}</text>
              </g>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "700ms" }}>
                <line x1="500" y1="215" x2="540" y2="215" stroke="hsl(180,50%,40%)" strokeWidth="2" />
                <polygon points="535,208 550,215 535,222" fill="hsl(180,50%,40%)" />
              </g>

              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "900ms" }}>
                <rect x="550" y="150" width="180" height="130" rx="16" fill="hsl(150,25%,10%)" stroke="hsl(150,50%,35%)" strokeWidth="1.5" />
                <text x="640" y="195" textAnchor="middle" fontSize="35">🔮</text>
                <text x="640" y="230" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="14" fontWeight="700">{en ? "Prediction" : "Predicción"}</text>
                <text x="640" y="255" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{en ? "What happens next?" : "¿Qué pasa después?"}</text>
              </g>

              {/* Key formula */}
              <rect x="200" y="330" width="400" height="55" rx="14" fill="hsl(180,20%,8%)" stroke="hsl(180,60%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }} />
              <text x="400" y="363" textAnchor="middle" fill="hsl(180,60%,65%)" fontSize="18" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "Past → Pattern → Future" : "Pasado → Patrón → Futuro"}</text>

              <text x="400" y="430" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "It doesn't create anything new — it only guesses what will happen" : "No crea nada nuevo — solo adivina qué pasará"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "Two Types of Prediction" : "Dos Tipos de Predicción"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Classification (categories) vs Regression (numbers)" : "Clasificación (categorías) vs Regresión (números)"}</text>

              {/* Classification */}
              <rect x="60" y="100" width="320" height="310" rx="16" fill="hsl(180,15%,8%)" stroke="hsl(180,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="220" y="130" textAnchor="middle" fill="hsl(180,60%,60%)" fontSize="16" fontWeight="bold">{en ? "🏷️ Classification" : "🏷️ Clasificación"}</text>
              <text x="220" y="155" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">{en ? "Output: a category" : "Output: una categoría"}</text>

              {(en ? [
                { y: 190, q: "Is this email spam?", a: "YES / NO" },
                { y: 225, q: "Is this transaction fraud?", a: "FRAUD / LEGIT" },
                { y: 260, q: "What disease does this X-ray show?", a: "PNEUMONIA / NORMAL" },
                { y: 295, q: "Will this customer leave?", a: "CHURN / STAY" },
              ] : [
                { y: 190, q: "¿Este email es spam?", a: "SÍ / NO" },
                { y: 225, q: "¿Esta transacción es fraude?", a: "FRAUDE / LEGÍTIMA" },
                { y: 260, q: "¿Qué enfermedad muestra esta X-ray?", a: "NEUMONÍA / NORMAL" },
                { y: 295, q: "¿Se irá este cliente?", a: "CHURN / QUEDARSE" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200}ms` }}>
                  <text x="85" y={item.y} fill="hsl(0,0%,60%)" fontSize="10">{item.q}</text>
                  <text x="85" y={item.y+15} fill="hsl(180,60%,55%)" fontSize="10" fontWeight="bold">→ {item.a}</text>
                </g>
              ))}

              {/* Regression */}
              <rect x="420" y="100" width="320" height="310" rx="16" fill="hsl(30,15%,8%)" stroke="hsl(30,60%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: "200ms" }} />
              <text x="580" y="130" textAnchor="middle" fill="hsl(30,70%,55%)" fontSize="16" fontWeight="bold">{en ? "📈 Regression" : "📈 Regresión"}</text>
              <text x="580" y="155" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12">{en ? "Output: a number" : "Output: un número"}</text>

              {(en ? [
                { y: 190, q: "How much will we sell in December?", a: "$2.4M" },
                { y: 225, q: "What will the stock price be tomorrow?", a: "$185.50" },
                { y: 260, q: "What temperature will it be at 3PM?", a: "28.5°C" },
                { y: 295, q: "How many users will sign up next week?", a: "12,340" },
              ] : [
                { y: 190, q: "¿Cuánto venderemos en diciembre?", a: "$2.4M" },
                { y: 225, q: "¿Cuál será el precio de la acción mañana?", a: "$185.50" },
                { y: 260, q: "¿Qué temperatura hará a las 3PM?", a: "28.5°C" },
                { y: 295, q: "¿Cuántos usuarios se registrarán?", a: "12,340" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200+200}ms` }}>
                  <text x="445" y={item.y} fill="hsl(0,0%,60%)" fontSize="10">{item.q}</text>
                  <text x="445" y={item.y+15} fill="hsl(30,70%,55%)" fontSize="10" fontWeight="bold">→ {item.a}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(180,50%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Both answer: 'What will happen?' — just in different formats" : "Ambas responden: '¿Qué pasará?' — solo en formatos diferentes"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "Industry Applications" : "Aplicaciones en la Industria"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Predictive AI drives decisions in every major industry" : "La IA Predictiva impulsa decisiones en cada industria"}</text>

              {(en ? [
                { x: 130, y: 155, icon: "💳", label: "Fraud Detection", sub: "Banks, PayPal", stat: "99.5%", statLabel: "accuracy" },
                { x: 310, y: 155, icon: "📈", label: "Sales Forecast", sub: "Amazon, Walmart", stat: "$2T+", statLabel: "optimized" },
                { x: 490, y: 155, icon: "🏥", label: "Disease Risk", sub: "Hospitals, pharma", stat: "30%", statLabel: "earlier detection" },
                { x: 670, y: 155, icon: "👤", label: "Churn", sub: "Netflix, Spotify", stat: "15%", statLabel: "retention boost" },
                { x: 130, y: 320, icon: "🏭", label: "Maintenance", sub: "GE, Siemens", stat: "25%", statLabel: "less downtime" },
                { x: 310, y: 320, icon: "🌤️", label: "Weather", sub: "NOAA, Google", stat: "10-day", statLabel: "forecast" },
                { x: 490, y: 320, icon: "📊", label: "Ad Targeting", sub: "Google, Meta", stat: "$500B", statLabel: "market" },
                { x: 670, y: 320, icon: "🚗", label: "Insurance", sub: "Risk pricing", stat: "20%", statLabel: "loss reduction" },
              ] : [
                { x: 130, y: 155, icon: "💳", label: "Detección Fraude", sub: "Bancos, PayPal", stat: "99.5%", statLabel: "precisión" },
                { x: 310, y: 155, icon: "📈", label: "Pronóstico Ventas", sub: "Amazon, Walmart", stat: "$2T+", statLabel: "optimizado" },
                { x: 490, y: 155, icon: "🏥", label: "Riesgo Enfermedad", sub: "Hospitales, farma", stat: "30%", statLabel: "detección temprana" },
                { x: 670, y: 155, icon: "👤", label: "Churn", sub: "Netflix, Spotify", stat: "15%", statLabel: "más retención" },
                { x: 130, y: 320, icon: "🏭", label: "Mantenimiento", sub: "GE, Siemens", stat: "25%", statLabel: "menos downtime" },
                { x: 310, y: 320, icon: "🌤️", label: "Clima", sub: "NOAA, Google", stat: "10 días", statLabel: "pronóstico" },
                { x: 490, y: 320, icon: "📊", label: "Ads Targeting", sub: "Google, Meta", stat: "$500B", statLabel: "mercado" },
                { x: 670, y: 320, icon: "🚗", label: "Seguros", sub: "Precios de riesgo", stat: "20%", statLabel: "menos pérdidas" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*140}ms` }}>
                  <rect x={item.x-65} y={item.y-20} width="130" height="115" rx="12" fill="hsl(180,12%,9%)" stroke="hsl(180,30%,22%)" strokeWidth="0.8" />
                  <text x={item.x} y={item.y+10} textAnchor="middle" fontSize="24">{item.icon}</text>
                  <text x={item.x} y={item.y+33} textAnchor="middle" fill="hsl(180,60%,65%)" fontSize="11" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y+50} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="9">{item.sub}</text>
                  <text x={item.x} y={item.y+72} textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="13" fontWeight="bold">{item.stat}</text>
                  <text x={item.x} y={item.y+85} textAnchor="middle" fill="hsl(0,0%,38%)" fontSize="8">{item.statLabel}</text>
                </g>
              ))}
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "How Prediction Works: Example" : "Cómo Funciona la Predicción: Ejemplo"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Fraud detection in credit card transactions" : "Detección de fraude en transacciones de tarjeta"}</text>

              {/* Feature table */}
              <rect x="100" y="100" width="600" height="35" rx="8" fill="hsl(180,30%,12%)" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? ["Feature", "Normal", "This Transaction"] : ["Característica", "Normal", "Esta Transacción"]).map((h, i) => (
                <text key={i} x={[200,400,600][i]} y="123" textAnchor="middle" fill="hsl(180,60%,65%)" fontSize="12" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-500">{h}</text>
              ))}

              {(en ? [
                { feature: "Amount", normal: "$50-200", current: "$4,999", flag: true },
                { feature: "Time", normal: "9AM-10PM", current: "3:47 AM", flag: true },
                { feature: "Location", normal: "New York", current: "Lagos, Nigeria", flag: true },
                { feature: "Merchant", normal: "Amazon, grocery", current: "Unknown crypto exchange", flag: true },
                { feature: "Frequency", normal: "2-3/day", current: "15th today", flag: true },
              ] : [
                { feature: "Monto", normal: "$50-200", current: "$4,999", flag: true },
                { feature: "Hora", normal: "9AM-10PM", current: "3:47 AM", flag: true },
                { feature: "Ubicación", normal: "CDMX", current: "Lagos, Nigeria", flag: true },
                { feature: "Comercio", normal: "Amazon, super", current: "Exchange crypto desconocido", flag: true },
                { feature: "Frecuencia", normal: "2-3/día", current: "15ª hoy", flag: true },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*200}ms` }}>
                  <rect x="100" y={140+i*45} width="600" height="38" rx="6" fill={i%2===0?"hsl(0,0%,8%)":"hsl(0,0%,10%)"} stroke="hsl(0,0%,15%)" strokeWidth="0.5" />
                  <text x="200" y={164+i*45} textAnchor="middle" fill="hsl(0,0%,70%)" fontSize="12">{row.feature}</text>
                  <text x="400" y={164+i*45} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11">{row.normal}</text>
                  <text x="600" y={164+i*45} textAnchor="middle" fill="hsl(0,60%,55%)" fontSize="11" fontWeight="bold">{row.current}</text>
                  <text x="720" y={164+i*45} fill="hsl(0,70%,50%)" fontSize="14">⚠️</text>
                </g>
              ))}

              {/* Result */}
              <rect x="200" y="390" width="400" height="55" rx="14" fill="hsl(0,30%,10%)" stroke="hsl(0,60%,40%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }} />
              <text x="400" y="415" textAnchor="middle" fill="hsl(0,70%,55%)" fontSize="16" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>🚨 {en ? "FRAUD: 99.7% confidence" : "FRAUDE: 99.7% confianza"}</text>
              <text x="400" y="435" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="11" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "Transaction blocked automatically" : "Transacción bloqueada automáticamente"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "Predictive vs Generative AI" : "IA Predictiva vs IA Generativa"}</text>

              <rect x="60" y="90" width="320" height="320" rx="16" fill="hsl(180,15%,8%)" stroke="hsl(180,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="420" y="90" width="320" height="320" rx="16" fill="hsl(280,15%,8%)" stroke="hsl(280,50%,35%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              <text x="220" y="120" textAnchor="middle" fill="hsl(180,60%,60%)" fontSize="16" fontWeight="bold">🔮 {en ? "Predictive" : "Predictiva"}</text>
              <text x="580" y="120" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="16" fontWeight="bold">✨ {en ? "Generative" : "Generativa"}</text>

              {(en ? [
                { y: 160, pred: "Analyzes → Predicts", gen: "Analyzes → Creates" },
                { y: 195, pred: "Output: number or category", gen: "Output: new content" },
                { y: 230, pred: '"Sales will rise 15%"', gen: '"Write me an essay..."' },
                { y: 265, pred: "Doesn't create — classifies", gen: "Creates what didn't exist" },
                { y: 300, pred: "Regression, classification", gen: "Text, images, audio, video" },
                { y: 335, pred: "Used since 1990s", gen: "Mainstream since 2022" },
                { y: 370, pred: "Drives business decisions", gen: "Drives creative tasks" },
              ] : [
                { y: 160, pred: "Analiza → Predice", gen: "Analiza → Crea" },
                { y: 195, pred: "Output: número o categoría", gen: "Output: contenido nuevo" },
                { y: 230, pred: '"Ventas subirán 15%"', gen: '"Escríbeme un ensayo..."' },
                { y: 265, pred: "No crea — clasifica", gen: "Crea lo que no existía" },
                { y: 300, pred: "Regresión, clasificación", gen: "Texto, imágenes, audio, video" },
                { y: 335, pred: "Usada desde los 1990s", gen: "Mainstream desde 2022" },
                { y: 370, pred: "Impulsa decisiones de negocio", gen: "Impulsa tareas creativas" },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*150}ms` }}>
                  <text x="85" y={row.y} fill="hsl(0,0%,60%)" fontSize="10">{row.pred}</text>
                  <text x="445" y={row.y} fill="hsl(0,0%,70%)" fontSize="10">{row.gen}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Both are complementary — modern AI uses both" : "Ambas son complementarias — la IA moderna usa ambas"}</text>
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "Common Algorithms" : "Algoritmos Comunes"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The tools in the Predictive AI toolbox" : "Las herramientas en la caja de la IA Predictiva"}</text>

              {(en ? [
                { y: 115, icon: "📏", name: "Linear Regression", use: "Predict continuous values (price, temp)", complexity: 1 },
                { y: 170, icon: "🌳", name: "Decision Trees", use: "Classification with interpretable rules", complexity: 2 },
                { y: 225, icon: "🌲", name: "Random Forest", use: "Many trees voting together (ensemble)", complexity: 3 },
                { y: 280, icon: "📊", name: "XGBoost", use: "State-of-the-art for tabular data", complexity: 3 },
                { y: 335, icon: "🧠", name: "Neural Networks", use: "Complex patterns in large datasets", complexity: 4 },
                { y: 390, icon: "⏰", name: "Time Series (LSTM)", use: "Predict sequences over time", complexity: 4 },
              ] : [
                { y: 115, icon: "📏", name: "Regresión Lineal", use: "Predecir valores continuos (precio, temp)", complexity: 1 },
                { y: 170, icon: "🌳", name: "Árboles de Decisión", use: "Clasificación con reglas interpretables", complexity: 2 },
                { y: 225, icon: "🌲", name: "Random Forest", use: "Muchos árboles votando juntos (ensemble)", complexity: 3 },
                { y: 280, icon: "📊", name: "XGBoost", use: "Estado del arte para datos tabulares", complexity: 3 },
                { y: 335, icon: "🧠", name: "Redes Neuronales", use: "Patrones complejos en grandes datasets", complexity: 4 },
                { y: 390, icon: "⏰", name: "Series de Tiempo (LSTM)", use: "Predecir secuencias en el tiempo", complexity: 4 },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <rect x="80" y={item.y-18} width="560" height="42" rx="8" fill={i%2===0?"hsl(180,8%,9%)":"hsl(180,8%,7%)"} stroke="hsl(180,20%,18%)" strokeWidth="0.5" />
                  <text x="110" y={item.y+5} fontSize="18">{item.icon}</text>
                  <text x="140" y={item.y+5} fill="hsl(180,60%,65%)" fontSize="13" fontWeight="600">{item.name}</text>
                  <text x="640" y={item.y+5} textAnchor="end" fill="hsl(0,0%,50%)" fontSize="10">{item.use}</text>
                  {/* Complexity dots */}
                  {Array.from({ length: 4 }).map((_, j) => (
                    <circle key={j} cx={665+j*16} cy={item.y} r="4" fill={j < item.complexity ? "hsl(180,60%,45%)" : "hsl(0,0%,15%)"} />
                  ))}
                </g>
              ))}

              <text x="720" y="95" textAnchor="end" fill="hsl(0,0%,40%)" fontSize="9">{en ? "Complexity" : "Complejidad"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="22" fontWeight="bold" filter="url(#glowTeal)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(180,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "📊", text: "Predictive AI analyzes past data to forecast the future" },
                { y: 180, icon: "🏷️", text: "Two types: Classification (categories) & Regression (numbers)" },
                { y: 225, icon: "💳", text: "Powers fraud detection, sales forecasting, diagnostics" },
                { y: 270, icon: "🌳", text: "Algorithms: Linear Reg, Decision Trees, XGBoost, NNs" },
                { y: 315, icon: "❌", text: "Doesn't create content — only classifies and predicts" },
                { y: 360, icon: "🤝", text: "Complementary to Generative AI in modern systems" },
              ] : [
                { y: 135, icon: "📊", text: "La IA Predictiva analiza datos pasados para anticipar el futuro" },
                { y: 180, icon: "🏷️", text: "Dos tipos: Clasificación (categorías) y Regresión (números)" },
                { y: 225, icon: "💳", text: "Potencia detección de fraude, pronósticos, diagnósticos" },
                { y: 270, icon: "🌳", text: "Algoritmos: Reg. Lineal, Árboles, XGBoost, Redes Neuronales" },
                { y: 315, icon: "❌", text: "No crea contenido — solo clasifica y predice" },
                { y: 360, icon: "🤝", text: "Complementaria a la IA Generativa en sistemas modernos" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(180,60%,55%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
