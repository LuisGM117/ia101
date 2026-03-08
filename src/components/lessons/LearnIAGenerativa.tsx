import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIAGenerativa() {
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
        <h2 className="text-3xl font-bold text-foreground">{en ? "Generative AI (GenAI)" : "IA Generativa (GenAI)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Creating entirely new content that never existed before" : "Crear contenido completamente nuevo que nunca existió"}</p>
      </div>
      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glowViolet"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <linearGradient id="bgGradGen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(280,25%,7%)" /><stop offset="100%" stopColor="hsl(0,0%,5%)" /></linearGradient>
            <linearGradient id="genCardGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(280,25%,12%)" /><stop offset="100%" stopColor="hsl(280,15%,7%)" /></linearGradient>
          </defs>
          <rect width="800" height="500" rx="16" fill="url(#bgGradGen)" />

          {step === 0 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "What Does Generative AI Do?" : "¿Qué hace la IA Generativa?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "It creates new content — text, images, audio, video, code" : "Crea contenido nuevo — texto, imágenes, audio, video, código"}</text>

              {/* Prompt input */}
              <rect x="150" y="110" width="500" height="60" rx="14" fill="hsl(0,0%,10%)" stroke="hsl(280,40%,30%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-500" />
              <text x="180" y="135" fill="hsl(0,0%,45%)" fontSize="12">💬 Prompt:</text>
              <text x="180" y="158" fill="hsl(0,0%,80%)" fontSize="14" fontStyle="italic">{en ? '"Write me a poem about the sea"' : '"Escríbeme un poema sobre el mar"'}</text>

              {/* Arrow down */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "400ms" }}>
                <line x1="400" y1="175" x2="400" y2="215" stroke="hsl(280,60%,45%)" strokeWidth="2" />
                <polygon points="393,210 407,210 400,222" fill="hsl(280,60%,45%)" />
              </g>

              {/* Model */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "600ms" }}>
                <rect x="280" y="225" width="240" height="80" rx="16" fill="hsl(280,25%,11%)" stroke="hsl(280,60%,40%)" strokeWidth="1.5" />
                <text x="400" y="260" textAnchor="middle" fontSize="28">✨🧠✨</text>
                <text x="400" y="290" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="12" fontWeight="600">{en ? "Generates token by token" : "Genera token por token"}</text>
              </g>

              {/* Arrow down */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "800ms" }}>
                <line x1="400" y1="310" x2="400" y2="340" stroke="hsl(280,60%,45%)" strokeWidth="2" />
                <polygon points="393,335 407,335 400,347" fill="hsl(280,60%,45%)" />
              </g>

              {/* Output */}
              <g opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}>
                <rect x="120" y="350" width="560" height="65" rx="14" fill="hsl(150,20%,9%)" stroke="hsl(150,40%,30%)" strokeWidth="1.5" />
                <text x="400" y="378" textAnchor="middle" fill="hsl(0,0%,85%)" fontSize="14" fontStyle="italic">{en ? '"The waves dance beneath the silver moon, whispering..."' : '"Las olas danzan bajo la luna plateada, susurrando..."'}</text>
                <text x="400" y="403" textAnchor="middle" fill="hsl(150,50%,50%)" fontSize="11">🆕 {en ? "Content that did NOT exist before" : "Contenido que NO existía antes"}</text>
              </g>

              <text x="400" y="460" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1300ms" }}>{en ? "This is the defining feature: creation, not classification" : "Esta es la característica definitoria: creación, no clasificación"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "Types of Generative AI" : "Tipos de IA Generativa"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "AI can generate any type of content" : "La IA puede generar cualquier tipo de contenido"}</text>

              {(en ? [
                { x: 130, y: 155, icon: "📝", label: "Text", models: "GPT-4, Claude, LLaMA", examples: "Essays, code, emails, chat", color: "hsl(220,60%,50%)" },
                { x: 310, y: 155, icon: "🖼️", label: "Images", models: "DALL-E 3, Midjourney, Flux", examples: "Art, photos, designs", color: "hsl(280,60%,50%)" },
                { x: 490, y: 155, icon: "🎵", label: "Audio", models: "Suno, ElevenLabs, Udio", examples: "Music, voices, effects", color: "hsl(150,60%,45%)" },
                { x: 670, y: 155, icon: "🎬", label: "Video", models: "Sora, Runway, Kling", examples: "Clips, animations, VFX", color: "hsl(30,70%,50%)" },
                { x: 200, y: 330, icon: "💻", label: "Code", models: "Copilot, Cursor, Claude", examples: "Functions, apps, debug", color: "hsl(200,70%,50%)" },
                { x: 400, y: 330, icon: "🧬", label: "3D / Science", models: "AlphaFold, Point-E", examples: "Proteins, molecules, 3D", color: "hsl(170,60%,45%)" },
                { x: 600, y: 330, icon: "🎮", label: "Games", models: "Procedural gen, NPCs", examples: "Levels, dialogue, assets", color: "hsl(0,60%,50%)" },
              ] : [
                { x: 130, y: 155, icon: "📝", label: "Texto", models: "GPT-4, Claude, LLaMA", examples: "Ensayos, código, emails", color: "hsl(220,60%,50%)" },
                { x: 310, y: 155, icon: "🖼️", label: "Imágenes", models: "DALL-E 3, Midjourney, Flux", examples: "Arte, fotos, diseños", color: "hsl(280,60%,50%)" },
                { x: 490, y: 155, icon: "🎵", label: "Audio", models: "Suno, ElevenLabs, Udio", examples: "Música, voces, efectos", color: "hsl(150,60%,45%)" },
                { x: 670, y: 155, icon: "🎬", label: "Video", models: "Sora, Runway, Kling", examples: "Clips, animaciones, VFX", color: "hsl(30,70%,50%)" },
                { x: 200, y: 330, icon: "💻", label: "Código", models: "Copilot, Cursor, Claude", examples: "Funciones, apps, debug", color: "hsl(200,70%,50%)" },
                { x: 400, y: 330, icon: "🧬", label: "3D / Ciencia", models: "AlphaFold, Point-E", examples: "Proteínas, moléculas, 3D", color: "hsl(170,60%,45%)" },
                { x: 600, y: 330, icon: "🎮", label: "Juegos", models: "Gen. procedural, NPCs", examples: "Niveles, diálogo, assets", color: "hsl(0,60%,50%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*160}ms` }}>
                  <rect x={item.x-65} y={item.y-20} width="130" height="120" rx="14" fill="url(#genCardGrad)" stroke={item.color} strokeWidth="1" opacity="0.9" />
                  <text x={item.x} y={item.y+15} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y+40} textAnchor="middle" fill={item.color} fontSize="12" fontWeight="700">{item.label}</text>
                  <text x={item.x} y={item.y+58} textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="8">{item.models}</text>
                  <text x={item.x} y={item.y+75} textAnchor="middle" fill="hsl(0,0%,38%)" fontSize="8">{item.examples}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "How Does Text Generation Work?" : "¿Cómo funciona la Generación de Texto?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Next-token prediction: one word at a time" : "Predicción del siguiente token: una palabra a la vez"}</text>

              {/* Input tokens */}
              <rect x="80" y="110" width="640" height="55" rx="10" fill="hsl(0,0%,9%)" stroke="hsl(280,30%,20%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-500" />
              {(en ? ["The", "cat", "sat", "on", "the", "warm", "___"] : ["El", "gato", "se", "sentó", "en", "la", "___"]).map((word, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-500" style={{ transitionDelay: `${i*150}ms` }}>
                  <rect x={100+i*85} y="120" width={i===6?70:70} height="35" rx="8" fill={i===6?"hsl(280,40%,18%)":"hsl(0,0%,14%)"} stroke={i===6?"hsl(280,60%,50%)":"hsl(0,0%,22%)"} strokeWidth={i===6?2:1} />
                  <text x={135+i*85} y="143" textAnchor="middle" fill={i===6?"hsl(280,70%,65%)":"hsl(0,0%,75%)"} fontSize="14" fontWeight={i===6?"bold":"normal"} fontFamily="monospace">{word}</text>
                </g>
              ))}

              {/* Probability distribution */}
              <text x="400" y="200" textAnchor="middle" fill="hsl(0,0%,60%)" fontSize="13" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "1000ms" }}>{en ? "Model calculates probabilities for next token:" : "El modelo calcula probabilidades para el siguiente token:"}</text>

              {(en ? [
                { word: "rug", prob: 42, color: "hsl(280,60%,45%)" },
                { word: "blanket", prob: 23, color: "hsl(280,40%,35%)" },
                { word: "table", prob: 15, color: "hsl(280,30%,30%)" },
                { word: "chair", prob: 8, color: "hsl(280,20%,25%)" },
                { word: "floor", prob: 7, color: "hsl(280,15%,22%)" },
                { word: "other", prob: 5, color: "hsl(280,10%,20%)" },
              ] : [
                { word: "alfombra", prob: 42, color: "hsl(280,60%,45%)" },
                { word: "manta", prob: 23, color: "hsl(280,40%,35%)" },
                { word: "mesa", prob: 15, color: "hsl(280,30%,30%)" },
                { word: "silla", prob: 8, color: "hsl(280,20%,25%)" },
                { word: "suelo", prob: 7, color: "hsl(280,15%,22%)" },
                { word: "otro", prob: 5, color: "hsl(280,10%,20%)" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${1200+i*150}ms` }}>
                  <text x="195" y={238+i*32} fill="hsl(0,0%,65%)" fontSize="12" textAnchor="end" fontFamily="monospace">{item.word}</text>
                  <rect x="205" y={224+i*32} width={item.prob*4.5} height="18" rx="4" fill={item.color} />
                  <text x={215+item.prob*4.5} y={238+i*32} fill="hsl(0,0%,55%)" fontSize="11">{item.prob}%</text>
                </g>
              ))}

              {/* Temperature explanation */}
              <rect x="450" y="220" width="270" height="120" rx="12" fill="hsl(280,15%,8%)" stroke="hsl(280,40%,25%)" strokeWidth="0.8" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }} />
              <text x="585" y="248" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="13" fontWeight="bold" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }}>🌡️ {en ? "Temperature" : "Temperatura"}</text>
              <text x="585" y="270" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }}>{en ? "Low (0.1): always picks top word" : "Baja (0.1): siempre elige la top"}</text>
              <text x="585" y="290" textAnchor="middle" fill="hsl(0,0%,55%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }}>{en ? "High (1.0): more random/creative" : "Alta (1.0): más aleatoria/creativa"}</text>
              <text x="585" y="318" textAnchor="middle" fill="hsl(280,50%,55%)" fontSize="10" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2000ms" }}>{en ? "Controls creativity vs accuracy" : "Controla creatividad vs precisión"}</text>

              <text x="400" y="460" textAnchor="middle" fill="hsl(280,60%,55%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "2200ms" }}>{en ? "This process repeats thousands of times to generate full text" : "Este proceso se repite miles de veces para generar texto completo"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "How Do Image Models Work?" : "¿Cómo funcionan los modelos de imagen?"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Diffusion models: start from noise, refine to art" : "Modelos de difusión: comienzan desde ruido, refinan hasta arte"}</text>

              {/* Diffusion process */}
              {(en ? [
                { x: 100, label: "Pure Noise", step: "Step 0" },
                { x: 250, label: "Shapes appear", step: "Step 250" },
                { x: 400, label: "Details form", step: "Step 500" },
                { x: 550, label: "Refinement", step: "Step 750" },
                { x: 700, label: "Final Image", step: "Step 1000" },
              ] : [
                { x: 100, label: "Ruido puro", step: "Paso 0" },
                { x: 250, label: "Formas aparecen", step: "Paso 250" },
                { x: 400, label: "Detalles se forman", step: "Paso 500" },
                { x: 550, label: "Refinamiento", step: "Paso 750" },
                { x: 700, label: "Imagen final", step: "Paso 1000" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*350}ms` }}>
                  <rect x={item.x-50} y="120" width="100" height="100" rx="12" fill={`hsl(280,${10+i*15}%,${8+i*3}%)`} stroke={`hsl(280,${20+i*10}%,${25+i*8}%)`} strokeWidth="1" />
                  {/* Noise visualization */}
                  {Array.from({ length: 16 }).map((_, j) => {
                    const nx = item.x-40 + (j%4)*22;
                    const ny = 130 + Math.floor(j/4)*22;
                    const clarity = i * 25;
                    return <rect key={j} x={nx} y={ny} width="18" height="18" rx="2" fill={`hsl(280,${clarity}%,${15+Math.random()*(clarity/2)}%)`} opacity="0.8" />;
                  })}
                  <text x={item.x} y="245" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="11" fontWeight="bold">{item.step}</text>
                  <text x={item.x} y="265" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="9">{item.label}</text>
                  {i < 4 && <text x={item.x+65} y="175" fill="hsl(280,50%,45%)" fontSize="16">→</text>}
                </g>
              ))}

              {/* Text conditioning */}
              <rect x="150" y="300" width="500" height="55" rx="12" fill="hsl(280,15%,8%)" stroke="hsl(280,40%,25%)" strokeWidth="1" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }} />
              <text x="400" y="322" textAnchor="middle" fill="hsl(280,60%,60%)" fontSize="12" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }}>{en ? "Text prompt guides the denoising process via CLIP embeddings" : "El prompt de texto guía el proceso de denoise via CLIP embeddings"}</text>
              <text x="400" y="342" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="10" opacity={animate?1:0} className="transition-opacity duration-1000" style={{ transitionDelay: "1800ms" }}>{en ? '"A cat sitting on a rainbow" → CLIP → guides noise removal direction' : '"Un gato sentado en un arcoíris" → CLIP → guía la dirección del denoise'}</text>

              {/* Models */}
              <text x="400" y="390" textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="12" opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: "2000ms" }}>{en ? "Key models:" : "Modelos clave:"}</text>
              {["DALL-E 3", "Midjourney v6", "Stable Diffusion", "Flux"].map((model, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${2200+i*150}ms` }}>
                  <rect x={130+i*150} y="405" width="130" height="30" rx="8" fill="hsl(280,20%,12%)" stroke="hsl(280,40%,30%)" strokeWidth="0.8" />
                  <text x={195+i*150} y="425" textAnchor="middle" fill="hsl(280,60%,65%)" fontSize="11" fontWeight="600">{model}</text>
                </g>
              ))}
            </g>
          )}

          {step === 4 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "The GenAI Timeline" : "La Línea de Tiempo de GenAI"}</text>

              <line x1="100" y1="110" x2="100" y2="440" stroke="hsl(280,40%,20%)" strokeWidth="2" />

              {(en ? [
                { y: 120, year: "2014", event: "GANs (Goodfellow)", desc: "First generative adversarial networks", highlight: false },
                { y: 165, year: "2017", event: "Transformers", desc: '"Attention Is All You Need"', highlight: true },
                { y: 210, year: "2020", event: "GPT-3", desc: "175B params — text generation at scale", highlight: true },
                { y: 255, year: "2021", event: "DALL-E 1", desc: "Text-to-image generation arrives", highlight: false },
                { y: 300, year: "2022", event: "ChatGPT + Stable Diffusion", desc: "GenAI reaches the masses — 100M users in 2 months", highlight: true },
                { y: 345, year: "2023", event: "GPT-4 + Midjourney v5", desc: "Multimodal AI + photorealistic images", highlight: true },
                { y: 390, year: "2024", event: "Sora, Claude 3, Flux", desc: "Video generation, 200K context, open models", highlight: true },
                { y: 435, year: "2025", event: "AI Agents + Reasoning", desc: "o3, DeepSeek-R1, autonomous coding", highlight: false },
              ] : [
                { y: 120, year: "2014", event: "GANs (Goodfellow)", desc: "Primeras redes adversarias generativas", highlight: false },
                { y: 165, year: "2017", event: "Transformers", desc: '"Attention Is All You Need"', highlight: true },
                { y: 210, year: "2020", event: "GPT-3", desc: "175B params — generación de texto a escala", highlight: true },
                { y: 255, year: "2021", event: "DALL-E 1", desc: "Llega la generación texto-a-imagen", highlight: false },
                { y: 300, year: "2022", event: "ChatGPT + Stable Diffusion", desc: "GenAI llega a las masas — 100M usuarios en 2 meses", highlight: true },
                { y: 345, year: "2023", event: "GPT-4 + Midjourney v5", desc: "IA multimodal + imágenes fotorrealistas", highlight: true },
                { y: 390, year: "2024", event: "Sora, Claude 3, Flux", desc: "Generación de video, 200K contexto, modelos abiertos", highlight: true },
                { y: 435, year: "2025", event: "Agentes IA + Razonamiento", desc: "o3, DeepSeek-R1, coding autónomo", highlight: false },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*160}ms` }}>
                  <circle cx="100" cy={item.y} r={item.highlight?6:4} fill={item.highlight?"hsl(280,60%,55%)":"hsl(0,0%,35%)"} filter={item.highlight?"url(#glowViolet)":""} />
                  <text x="125" y={item.y+1} fill={item.highlight?"hsl(280,70%,65%)":"hsl(0,0%,50%)"} fontSize="12" fontWeight="bold">{item.year}</text>
                  <text x="185" y={item.y+1} fill={item.highlight?"hsl(0,0%,80%)":"hsl(0,0%,50%)"} fontSize="12" fontWeight={item.highlight?"bold":"normal"}>{item.event}</text>
                  <text x="185" y={item.y+17} fill="hsl(0,0%,42%)" fontSize="10">{item.desc}</text>
                </g>
              ))}
            </g>
          )}

          {step === 5 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "Impact & Numbers" : "Impacto y Números"}</text>
              <text x="400" y="80" textAnchor="middle" fill="hsl(0,0%,50%)" fontSize="13">{en ? "Generative AI is reshaping every industry" : "La IA Generativa está transformando cada industria"}</text>

              {/* Big stats */}
              {(en ? [
                { x: 200, y: 160, stat: "200M+", label: "ChatGPT weekly users", icon: "👥" },
                { x: 400, y: 160, stat: "$1.3T", label: "Projected market by 2032", icon: "💰" },
                { x: 600, y: 160, stat: "40%", label: "of work tasks automatable", icon: "⚡" },
              ] : [
                { x: 200, y: 160, stat: "200M+", label: "Usuarios semanales ChatGPT", icon: "👥" },
                { x: 400, y: 160, stat: "$1.3T", label: "Mercado proyectado 2032", icon: "💰" },
                { x: 600, y: 160, stat: "40%", label: "de tareas automatizables", icon: "⚡" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*300}ms` }}>
                  <rect x={item.x-80} y={item.y-15} width="160" height="90" rx="14" fill="hsl(280,15%,9%)" stroke="hsl(280,40%,25%)" strokeWidth="1" />
                  <text x={item.x} y={item.y+15} textAnchor="middle" fontSize="20">{item.icon}</text>
                  <text x={item.x} y={item.y+42} textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold">{item.stat}</text>
                  <text x={item.x} y={item.y+62} textAnchor="middle" fill="hsl(0,0%,45%)" fontSize="9">{item.label}</text>
                </g>
              ))}

              {/* Industry impact */}
              {(en ? [
                { y: 290, icon: "✍️", industry: "Content Creation", impact: "10x faster writing, design, video production" },
                { y: 330, icon: "💻", industry: "Software Development", impact: "55% faster coding with AI assistants (GitHub data)" },
                { y: 370, icon: "🎓", industry: "Education", impact: "Personalized tutoring, instant feedback, curriculum design" },
                { y: 410, icon: "🏥", industry: "Healthcare", impact: "Drug discovery 4x faster, clinical note automation" },
                { y: 450, icon: "⚖️", industry: "Legal", impact: "Contract review 90% faster, case research automation" },
              ] : [
                { y: 290, icon: "✍️", industry: "Creación de Contenido", impact: "10x más rápido en escritura, diseño, producción video" },
                { y: 330, icon: "💻", industry: "Desarrollo de Software", impact: "55% más rápido con asistentes IA (datos GitHub)" },
                { y: 370, icon: "🎓", industry: "Educación", impact: "Tutoría personalizada, feedback instantáneo" },
                { y: 410, icon: "🏥", industry: "Salud", impact: "Descubrimiento de fármacos 4x más rápido" },
                { y: 450, icon: "⚖️", industry: "Legal", impact: "Revisión contratos 90% más rápido" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${900+i*170}ms` }}>
                  <text x="100" y={item.y} fontSize="16">{item.icon}</text>
                  <text x="130" y={item.y} fill="hsl(280,60%,60%)" fontSize="12" fontWeight="600">{item.industry}</text>
                  <text x="720" y={item.y} textAnchor="end" fill="hsl(0,0%,50%)" fontSize="10">{item.impact}</text>
                </g>
              ))}
            </g>
          )}

          {step === 6 && (
            <g>
              <text x="400" y="50" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="22" fontWeight="bold" filter="url(#glowViolet)">{en ? "Summary" : "Resumen"}</text>
              <rect x="80" y="85" width="640" height="330" rx="20" fill="hsl(0,0%,8%)" stroke="hsl(280,50%,25%)" strokeWidth="1.5" opacity={animate?1:0} className="transition-opacity duration-500" />

              {(en ? [
                { y: 135, icon: "✨", text: "GenAI creates new content that never existed before" },
                { y: 180, icon: "📝", text: "Generates text, images, audio, video, code, and 3D" },
                { y: 225, icon: "🔤", text: "Text models work by next-token prediction" },
                { y: 270, icon: "🎨", text: "Image models use diffusion (noise → image)" },
                { y: 315, icon: "🌡️", text: "Temperature controls creativity vs accuracy" },
                { y: 360, icon: "💡", text: "ChatGPT, DALL-E, Midjourney, Sora, Claude — all GenAI" },
              ] : [
                { y: 135, icon: "✨", text: "GenAI crea contenido nuevo que nunca existió antes" },
                { y: 180, icon: "📝", text: "Genera texto, imágenes, audio, video, código y 3D" },
                { y: 225, icon: "🔤", text: "Los modelos de texto funcionan prediciendo el siguiente token" },
                { y: 270, icon: "🎨", text: "Los modelos de imagen usan difusión (ruido → imagen)" },
                { y: 315, icon: "🌡️", text: "La temperatura controla creatividad vs precisión" },
                { y: 360, icon: "💡", text: "ChatGPT, DALL-E, Midjourney, Sora, Claude — todos son GenAI" },
              ]).map((item, i) => (
                <g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{ transitionDelay: `${i*180}ms` }}>
                  <text x="140" y={item.y} fontSize="22">{item.icon}</text>
                  <text x="180" y={item.y} fill="hsl(0,0%,85%)" fontSize="15">{item.text}</text>
                </g>
              ))}

              <text x="400" y="455" textAnchor="middle" fill="hsl(280,70%,65%)" fontSize="15" fontWeight="600" opacity={animate?1:0} className="transition-opacity duration-1000">{en ? "Mark this concept as completed! ↑" : "¡Marca este concepto como completado! ↑"}</text>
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
