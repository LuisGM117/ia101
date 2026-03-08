import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnVisionComputadora() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Computer Vision (CV)" : "Visión por Computadora (CV)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Giving eyes to AI — understanding the visual world" : "Darle ojos a la IA — entender el mundo visual"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowCyan"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradCV" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(200,30%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="pixelGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="hsl(200,60%,30%)" /><stop offset="100%" stopColor="hsl(200,40%,15%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradCV)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "How Does AI See?" : "¿Cómo ve una IA?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Images are just grids of numbers — AI finds patterns in them" : "Las imágenes son solo cuadrículas de números — la IA encuentra patrones en ellas"}</text>

              {/* Pixel grid */}
              <g opacity={animate?1:0} className="transition-opacity duration-700">
                <rect x="80" y="110" width="200" height="200" rx="8" fill="hsl(0,0%,8%)" stroke="hsl(200,40%,25%)" strokeWidth="1" />
                {Array.from({ length: 64 }).map((_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const val = [45,30,25,20,20,25,30,45, 30,60,70,75,75,70,60,30, 25,70,85,90,90,85,70,25, 20,75,90,95,95,90,75,20, 20,75,90,95,95,90,75,20, 25,70,85,90,90,85,70,25, 30,60,70,75,75,70,60,30, 45,30,25,20,20,25,30,45][i];
                  return <rect key={i} x={85+col*24} y={115+row*24} width="20" height="20" rx="2" fill={`hsl(200,40%,${val}%)`} opacity={animate?1:0} className="transition-opacity duration-300" style={{ transitionDelay: `${i*20}ms` }} />;
                })}
                <text x="180" y="335" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="12" fontWeight="600">{en ? "Image = Pixel Matrix" : "Imagen = Matriz de Píxeles"}</text>
              </g>

              {/* Arrow */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }}>
                <line x1="300" y1="210" x2="380" y2="210" stroke="hsl(200,60%,45%)" strokeWidth="2" />
                <polygon points="375,200 395,210 375,220" fill="hsl(200,60%,45%)" />
              </g>

              {/* Neural network */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>
                <rect x="400" y="140" width="160" height="140" rx="16" fill="hsl(200,25%,10%)" stroke="hsl(200,60%,35%)" strokeWidth="1.5" />
                <text x="480" y="200" textAnchor="middle" fontSize="35">🧠</text>
                <text x="480" y="235" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="12" fontWeight="600">CNN</text>
                <text x="480" y="255" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10">{en ? "Convolutional Net" : "Red Convolucional"}</text>
              </g>

              {/* Arrow */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}>
                <line x1="575" y1="210" x2="625" y2="210" stroke="hsl(200,60%,45%)" strokeWidth="2" />
                <polygon points="620,200 640,210 620,220" fill="hsl(200,60%,45%)" />
              </g>

              {/* Output */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1200ms" }}>
                <rect x="645" y="160" width="110" height="100" rx="14" fill="hsl(150,30%,10%)" stroke="hsl(150,50%,35%)" strokeWidth="1.5" />
                <text x="700" y="200" textAnchor="middle" fontSize="30">🐱</text>
                <text x="700" y="225" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="14" fontWeight="bold">{en ? "Cat" : "Gato"}</text>
                <text x="700" y="245" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="12">98.5%</text>
              </g>

              <rect x="150" y="380" width="500" height="50" rx="12" fill="hsl(0,0%,8%)" stroke="hsl(200,40%,20%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }} />
              <text x="400" y="410" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "AI converts pixels into numbers and detects visual patterns" : "La IA convierte píxeles en números y detecta patrones visuales"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "CNN: How a Network Sees" : "CNN: Cómo ve una Red Neuronal"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Each layer detects increasingly complex features" : "Cada capa detecta características cada vez más complejas"}</text>

              {(en ? [
                { x: 100, label: "Layer 1", sub: "Edges", desc: "Lines, corners", icon: "╱╲", color: "hsl(200,60%,35%)" },
                { x: 250, label: "Layer 2", sub: "Textures", desc: "Fur, patterns", icon: "▓░", color: "hsl(190,55%,38%)" },
                { x: 400, label: "Layer 3", sub: "Parts", desc: "Eyes, ears, nose", icon: "👁️", color: "hsl(180,50%,40%)" },
                { x: 550, label: "Layer 4", sub: "Shapes", desc: "Face, body", icon: "🔷", color: "hsl(170,50%,42%)" },
                { x: 700, label: "Output", sub: "Object", desc: "It's a cat!", icon: "🐱", color: "hsl(150,55%,40%)" },
              ] : [
                { x: 100, label: "Capa 1", sub: "Bordes", desc: "Líneas, esquinas", icon: "╱╲", color: "hsl(200,60%,35%)" },
                { x: 250, label: "Capa 2", sub: "Texturas", desc: "Pelo, patrones", icon: "▓░", color: "hsl(190,55%,38%)" },
                { x: 400, label: "Capa 3", sub: "Partes", desc: "Ojos, orejas, nariz", icon: "👁️", color: "hsl(180,50%,40%)" },
                { x: 550, label: "Capa 4", sub: "Formas", desc: "Cara, cuerpo", icon: "🔷", color: "hsl(170,50%,42%)" },
                { x: 700, label: "Salida", sub: "Objeto", desc: "¡Un gato!", icon: "🐱", color: "hsl(150,55%,40%)" },
              ]).map((layer, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*280}ms` }}>
                  <rect x={layer.x-55} y="120" width="110" height="220" rx="12" fill="hsl(0,0%,9%)" stroke={layer.color} strokeWidth="2" />
                  <text x={layer.x} y="155" textAnchor="middle" fill={layer.color} fontSize="13" fontWeight="700">{layer.label}</text>
                  <text x={layer.x} y="210" textAnchor="middle" fontSize="28">{layer.icon}</text>
                  <text x={layer.x} y="260" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="14" fontWeight="600">{layer.sub}</text>
                  <text x={layer.x} y="285" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="10">{layer.desc}</text>
                  {i < 4 && (
                    <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*280+100}ms` }}>
                      <line x1={layer.x+55} y1="230" x2={layer.x+95} y2="230" stroke="hsl(200,50%,40%)" strokeWidth="1.5" />
                      <polygon points={`${layer.x+90},224 ${layer.x+100},230 ${layer.x+90},236`} fill="hsl(200,50%,40%)" />
                    </g>
                  )}
                </g>
              ))}

              <rect x="120" y="380" width="560" height="50" rx="12" fill="hsl(200,15%,8%)" stroke="hsl(200,50%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }} />
              <text x="400" y="410" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1600ms" }}>{en ? "Simple → Complex: the hierarchy of visual understanding" : "Simple → Complejo: la jerarquía de comprensión visual"}</text>
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "Core CV Tasks" : "Tareas Fundamentales de CV"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Different ways AI interprets visual information" : "Diferentes formas en que la IA interpreta información visual"}</text>

              {(en ? [
                { x: 200, y: 160, icon: "🏷️", title: "Classification", desc: "What is in the image?", example: '"This is a cat"' },
                { x: 600, y: 160, icon: "📦", title: "Object Detection", desc: "Where are the objects?", example: "Bounding boxes + labels" },
                { x: 200, y: 310, icon: "🎨", title: "Segmentation", desc: "Pixel-level understanding", example: "Every pixel classified" },
                { x: 600, y: 310, icon: "🏃", title: "Pose Estimation", desc: "Where are body joints?", example: "Skeleton tracking" },
              ] : [
                { x: 200, y: 160, icon: "🏷️", title: "Clasificación", desc: "¿Qué hay en la imagen?", example: '"Esto es un gato"' },
                { x: 600, y: 160, icon: "📦", title: "Detección de Objetos", desc: "¿Dónde están los objetos?", example: "Cajas + etiquetas" },
                { x: 200, y: 310, icon: "🎨", title: "Segmentación", desc: "Comprensión a nivel píxel", example: "Cada píxel clasificado" },
                { x: 600, y: 310, icon: "🏃", title: "Estimación de Pose", desc: "¿Dónde están las articulaciones?", example: "Seguimiento del esqueleto" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*250}ms` }}>
                  <rect x={item.x-120} y={item.y-25} width="240" height="120" rx="14" fill="hsl(200,15%,9%)" stroke="hsl(200,40%,25%)" strokeWidth="1" />
                  <text x={item.x} y={item.y+8} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y+35} textAnchor="middle" fill="hsl(200,70%,65%)" fontSize="14" fontWeight="700">{item.title}</text>
                  <text x={item.x} y={item.y+55} textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="11">{item.desc}</text>
                  <text x={item.x} y={item.y+75} textAnchor="middle" fill="hsl(0,0%,40%)" fontSize="10" fontStyle="italic">{item.example}</text>
                </g>
              ))}

              <text x="400" y="460" textAnchor="middle" fill="hsl(200,60%,55%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1200ms" }}>{en ? "Each task requires different architectures and training" : "Cada tarea requiere diferentes arquitecturas y entrenamiento"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "Evolution of Computer Vision" : "Evolución de la Visión por Computadora"}</text>

              <line x1="100" y1="130" x2="700" y2="130" stroke="hsl(200,40%,20%)" strokeWidth="2" />

              {(en ? [
                { x: 130, year: "1966", event: "Summer Vision Project (MIT)", desc: "Thought CV would take 1 summer", color: "hsl(0,0%,40%)" },
                { x: 230, year: "1999", event: "SIFT Features", desc: "Hand-crafted feature detection", color: "hsl(0,0%,45%)" },
                { x: 330, year: "2009", event: "ImageNet Created", desc: "14M labeled images, 1000 classes", color: "hsl(200,40%,45%)" },
                { x: 430, year: "2012", event: "AlexNet", desc: "CNN crushes ImageNet (15.3%)", color: "hsl(200,60%,50%)" },
                { x: 530, year: "2015", event: "ResNet", desc: "Surpasses human accuracy", color: "hsl(150,50%,45%)" },
                { x: 630, year: "2020+", event: "Vision Transformers", desc: "ViT, CLIP, DALL-E, SAM", color: "hsl(150,60%,50%)" },
              ] : [
                { x: 130, year: "1966", event: "Summer Vision Project (MIT)", desc: "Pensaron que tomaría 1 verano", color: "hsl(0,0%,40%)" },
                { x: 230, year: "1999", event: "Features SIFT", desc: "Detección manual de features", color: "hsl(0,0%,45%)" },
                { x: 330, year: "2009", event: "ImageNet Creado", desc: "14M imágenes etiquetadas", color: "hsl(200,40%,45%)" },
                { x: 430, year: "2012", event: "AlexNet", desc: "CNN aplasta ImageNet (15.3%)", color: "hsl(200,60%,50%)" },
                { x: 530, year: "2015", event: "ResNet", desc: "Supera precisión humana", color: "hsl(150,50%,45%)" },
                { x: 630, year: "2020+", event: "Vision Transformers", desc: "ViT, CLIP, DALL-E, SAM", color: "hsl(150,60%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*220}ms` }}>
                  <circle cx={item.x} cy="130" r="6" fill={item.color} filter={i>=3?"url(#glowCyan)":""} />
                  <line x1={item.x} y1="140" x2={item.x} y2={170+i%2*30} stroke="hsl(0,0%,20%)" strokeWidth="1" strokeDasharray="3 3" />
                  <rect x={item.x-55} y={175+i%2*30} width="110" height="80" rx="10" fill="hsl(0,0%,9%)" stroke={item.color} strokeWidth="0.8" />
                  <text x={item.x} y={195+i%2*30} textAnchor="middle" fill={item.color} fontSize="12" fontWeight="bold">{item.year}</text>
                  <text x={item.x} y={215+i%2*30} textAnchor="middle" fill="hsl(0,0%,75%)" fontSize="9" fontWeight="600">{item.event}</text>
                  <text x={item.x} y={235+i%2*30} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="8">{item.desc}</text>
                </g>
              ))}

              <rect x="150" y="400" width="500" height="45" rx="10" fill="hsl(200,15%,8%)" stroke="hsl(200,50%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }} />
              <text x="400" y="428" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="13" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1500ms" }}>{en ? "From 'it'll take one summer' to surpassing human vision" : "De 'tomará un verano' a superar la visión humana"}</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Computer Vision is everywhere — you use it daily" : "La Visión por Computadora está en todas partes — la usas a diario"}</text>

              {(en ? [
                { x: 130, y: 155, icon: "📱", label: "Face ID", sub: "30,000 IR dots", desc: "Unlocks in 0.1s" },
                { x: 310, y: 155, icon: "🚗", label: "Self-Driving", sub: "8 cameras", desc: "360° perception" },
                { x: 490, y: 155, icon: "🏥", label: "Medical AI", sub: "X-rays, MRIs", desc: "Detects tumors" },
                { x: 670, y: 155, icon: "🛰️", label: "Satellites", sub: "Earth observation", desc: "Climate tracking" },
                { x: 130, y: 320, icon: "🏭", label: "Quality Control", sub: "Defect detection", desc: "99.9% accuracy" },
                { x: 310, y: 320, icon: "🛡️", label: "Security", sub: "Surveillance", desc: "Anomaly detection" },
                { x: 490, y: 320, icon: "🎮", label: "AR/VR", sub: "Spatial tracking", desc: "Hand tracking" },
                { x: 670, y: 320, icon: "🎨", label: "Generative", sub: "DALL-E, Midjourney", desc: "Create from text" },
              ] : [
                { x: 130, y: 155, icon: "📱", label: "Face ID", sub: "30,000 puntos IR", desc: "Desbloquea en 0.1s" },
                { x: 310, y: 155, icon: "🚗", label: "Autos Autónomos", sub: "8 cámaras", desc: "Percepción 360°" },
                { x: 490, y: 155, icon: "🏥", label: "IA Médica", sub: "Rayos X, MRIs", desc: "Detecta tumores" },
                { x: 670, y: 155, icon: "🛰️", label: "Satélites", sub: "Observación terrestre", desc: "Monitoreo climático" },
                { x: 130, y: 320, icon: "🏭", label: "Control Calidad", sub: "Detección defectos", desc: "99.9% precisión" },
                { x: 310, y: 320, icon: "🛡️", label: "Seguridad", sub: "Vigilancia", desc: "Detección anomalías" },
                { x: 490, y: 320, icon: "🎮", label: "AR/VR", sub: "Tracking espacial", desc: "Seguimiento manos" },
                { x: 670, y: 320, icon: "🎨", label: "Generativa", sub: "DALL-E, Midjourney", desc: "Crear desde texto" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x={item.x-65} y={item.y-20} width="130" height="115" rx="12" fill="hsl(200,12%,9%)" stroke="hsl(200,30%,22%)" strokeWidth="0.8" />
                  <text x={item.x} y={item.y+15} textAnchor="middle" fontSize="26">{item.icon}</text>
                  <text x={item.x} y={item.y+40} textAnchor="middle" fill="hsl(200,70%,65%)" fontSize="11" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y+57} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">{item.sub}</text>
                  <text x={item.x} y={item.y+72} textAnchor="middle" fill="hsl(0,0%,38%)" fontSize="8">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "CNNs vs Vision Transformers" : "CNNs vs Vision Transformers"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "The new paradigm shift in Computer Vision" : "El nuevo cambio de paradigma en Visión por Computadora"}</text>

              <rect x="60" y="100" width="320" height="310" rx="16" fill="hsl(200,15%,8%)" stroke="hsl(200,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />
              <rect x="420" y="100" width="320" height="310" rx="16" fill="hsl(150,15%,8%)" stroke="hsl(150,50%,30%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              <text x="220" y="130" textAnchor="middle" fill="hsl(200,60%,60%)" fontSize="16" fontWeight="bold">CNN (2012+)</text>
              <text x="580" y="130" textAnchor="middle" fill="hsl(150,60%,55%)" fontSize="16" fontWeight="bold">ViT (2020+)</text>

              {(en ? [
                { y: 165, cnn: "Local patterns (convolutions)", vit: "Global attention (self-attention)" },
                { y: 200, cnn: "Fixed receptive field", vit: "Sees entire image at once" },
                { y: 235, cnn: "Translation invariant", vit: "Position-aware with embeddings" },
                { y: 270, cnn: "Efficient with less data", vit: "Needs massive datasets" },
                { y: 305, cnn: "AlexNet, ResNet, EfficientNet", vit: "ViT, DeiT, Swin, CLIP" },
                { y: 340, cnn: "Still great for edge devices", vit: "State-of-the-art on benchmarks" },
                { y: 375, cnn: "Inductive bias: locality", vit: "Learns bias from data" },
              ] : [
                { y: 165, cnn: "Patrones locales (convoluciones)", vit: "Atención global (self-attention)" },
                { y: 200, cnn: "Campo receptivo fijo", vit: "Ve toda la imagen a la vez" },
                { y: 235, cnn: "Invariante a traslación", vit: "Consciente de posición" },
                { y: 270, cnn: "Eficiente con menos datos", vit: "Necesita datasets masivos" },
                { y: 305, cnn: "AlexNet, ResNet, EfficientNet", vit: "ViT, DeiT, Swin, CLIP" },
                { y: 340, cnn: "Excelente para dispositivos edge", vit: "Estado del arte en benchmarks" },
                { y: 375, cnn: "Sesgo inductivo: localidad", vit: "Aprende sesgo de los datos" },
              ]).map((row, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i+1)*150}ms` }}>
                  <text x="85" y={row.y} fill="hsl(0,0%,60%)" fontSize="10">{row.cnn}</text>
                  <text x="445" y={row.y} fill="hsl(0,0%,72%)" fontSize="10">{row.vit}</text>
                </g>
              ))}

              <text x="400" y="450" textAnchor="middle" fill="hsl(150,60%,50%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1400ms" }}>{en ? "Modern models often combine both approaches" : "Los modelos modernos a menudo combinan ambos enfoques"}</text>
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="22" fontWeight="bold" filter="url(#glowCyan)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(200,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "👁️", text: "CV gives AI the ability to 'see' and understand images" },
                { y: 180, icon: "🔲", text: "Images = grids of numbers (pixel matrices)" },
                { y: 225, icon: "📐", text: "CNNs detect: edges → textures → parts → objects" },
                { y: 270, icon: "📈", text: "From 26% error (2011) to 3.6% (2015) — surpassed humans" },
                { y: 315, icon: "🔄", text: "Vision Transformers (ViT) are the new frontier" },
                { y: 360, icon: "💡", text: "Used in: Face ID, self-driving, medicine, DALL-E" },
              ] : [
                { y: 135, icon: "👁️", text: "CV le da a la IA la capacidad de 'ver' y entender imágenes" },
                { y: 180, icon: "🔲", text: "Imágenes = cuadrículas de números (matrices de píxeles)" },
                { y: 225, icon: "📐", text: "CNNs detectan: bordes → texturas → partes → objetos" },
                { y: 270, icon: "📈", text: "De 26% error (2011) a 3.6% (2015) — superó humanos" },
                { y: 315, icon: "🔄", text: "Vision Transformers (ViT) son la nueva frontera" },
                { y: 360, icon: "💡", text: "Usado en: Face ID, autos autónomos, medicina, DALL-E" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(200,70%,60%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
