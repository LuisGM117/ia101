import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";

export function LearnIAGenerativa() {
  const [step, setStep] = useState(0);
  const maxSteps = 4;
  const [animate, setAnimate] = useState(false);
  const { lang, t } = useLanguage();
  const en = lang === "en";
  useEffect(() => { setAnimate(false); const t = setTimeout(() => setAnimate(true), 300); return () => clearTimeout(t); }, [step]);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">{en ? "Generative AI (GenAI)" : "IA Generativa (GenAI)"}</h2>
        <p className="text-muted-foreground text-lg">{en ? "Creating entirely new and original content" : "Crear contenido completamente nuevo e inédito"}</p>
      </div>

      <div className="flex justify-center">
        <svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="500" rx="16" fill="hsl(0, 0%, 7%)" />
          <defs>
            <marker id="arr7" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(25, 100%, 50%)" />
            </marker>
          </defs>

          {step === 0 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "What Does Generative AI Do?" : "¿Qué hace la IA Generativa?"}</text>
              <rect x="200" y="120" width="400" height="70" rx="14" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 25%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              <text x="400" y="150" textAnchor="middle" fill="hsl(0, 0%, 80%)" fontSize="15">{en ? '💬 "Write me a poem about the sea"' : '💬 "Escríbeme un poema sobre el mar"'}</text>
              <text x="400" y="175" textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="11">{en ? "User prompt" : "Prompt del usuario"}</text>
              <line x1="400" y1="200" x2="400" y2="240" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr7)" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <rect x="280" y="250" width="240" height="70" rx="14" fill="hsl(25, 100%, 12%)" stroke="hsl(25, 100%, 40%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-700" />
              <text x="400" y="280" textAnchor="middle" fontSize="25">✨🧠✨</text>
              <text x="400" y="305" textAnchor="middle" fill="hsl(0, 0%, 60%)" fontSize="12">{en ? "Generates token by token" : "Genera token por token"}</text>
              <line x1="400" y1="330" x2="400" y2="360" stroke="hsl(25, 100%, 50%)" strokeWidth="2" markerEnd="url(#arr7)" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <rect x="150" y="370" width="500" height="60" rx="14" fill="hsl(120, 30%, 10%)" stroke="hsl(120, 30%, 35%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-1000" />
              <text x="400" y="395" textAnchor="middle" fill="hsl(0, 0%, 85%)" fontSize="14" fontStyle="italic">{en ? '"The waves dance beneath the silver moon..."' : '"Las olas danzan bajo la luna plateada..."'}</text>
              <text x="400" y="420" textAnchor="middle" fill="hsl(120, 30%, 50%)" fontSize="11">{en ? "🆕 Content that did NOT exist before" : "🆕 Contenido que NO existía antes"}</text>
              <text x="400" y="470" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Creates text, images, code, music — all new" : "Crea texto, imágenes, código, música — todo nuevo"}</text>
            </g>
          )}

          {step === 1 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Types of Generation" : "Tipos de Generación"}</text>
              {(en ? [
                { x: 200, y: 180, icon: "📝", title: "Text", desc: "ChatGPT, Claude", examples: "Essays, code, emails" },
                { x: 600, y: 180, icon: "🖼️", title: "Images", desc: "DALL-E, Midjourney", examples: "Art, designs, photos" },
                { x: 200, y: 340, icon: "🎵", title: "Audio/Music", desc: "Suno, ElevenLabs", examples: "Songs, voices, effects" },
                { x: 600, y: 340, icon: "🎬", title: "Video", desc: "Sora, Runway", examples: "Clips, animations" },
              ] : [
                { x: 200, y: 180, icon: "📝", title: "Texto", desc: "ChatGPT, Claude", examples: "Ensayos, código, emails" },
                { x: 600, y: 180, icon: "🖼️", title: "Imágenes", desc: "DALL-E, Midjourney", examples: "Arte, diseños, fotos" },
                { x: 200, y: 340, icon: "🎵", title: "Audio/Música", desc: "Suno, ElevenLabs", examples: "Canciones, voces, efectos" },
                { x: 600, y: 340, icon: "🎬", title: "Video", desc: "Sora, Runway", examples: "Clips, animaciones" },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={item.x - 110} y={item.y - 55} width="220" height="110" rx="14" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1.5" />
                  <text x={item.x} y={item.y - 15} textAnchor="middle" fontSize="28">{item.icon}</text>
                  <text x={item.x} y={item.y + 10} textAnchor="middle" fill="hsl(0, 0%, 90%)" fontSize="14" fontWeight="600">{item.title}</text>
                  <text x={item.x} y={item.y + 28} textAnchor="middle" fill="hsl(25, 100%, 55%)" fontSize="11">{item.desc}</text>
                  <text x={item.x} y={item.y + 44} textAnchor="middle" fill="hsl(0, 0%, 50%)" fontSize="11">{item.examples}</text>
                </g>
              ))}
            </g>
          )}

          {step === 2 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "How Does It Generate Text?" : "¿Cómo genera texto?"}</text>
              <text x="400" y="95" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Next-token prediction, one by one" : "Predicción del siguiente token, uno por uno"}</text>
              <rect x="100" y="130" width="600" height="80" rx="12" fill="hsl(0, 0%, 10%)" stroke="hsl(0, 0%, 22%)" strokeWidth="1" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? ["The", "cat", "sat", "on", "the", "warm", "___"] : ["El", "gato", "se", "sentó", "en", "la", "___"]).map((word, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-500" style={{ transitionDelay: `${i * 200}ms` }}>
                  <rect x={120 + i * 80} y="150" width="70" height="40" rx="8" fill={i === 6 ? "hsl(25, 100%, 15%)" : "hsl(0, 0%, 15%)"} stroke={i === 6 ? "hsl(25, 100%, 50%)" : "hsl(0, 0%, 25%)"} strokeWidth={i === 6 ? 2 : 1} />
                  <text x={155 + i * 80} y="176" textAnchor="middle" fill={i === 6 ? "hsl(25, 100%, 50%)" : "hsl(0, 0%, 80%)"} fontSize="14" fontWeight={i === 6 ? "bold" : "normal"}>{word}</text>
                </g>
              ))}
              <text x="400" y="255" textAnchor="middle" fill="hsl(0, 0%, 70%)" fontSize="14">{en ? "Probabilities for the next token:" : "Probabilidades para el siguiente token:"}</text>
              {(en ? [
                { word: "rug", prob: 45, w: 180 },
                { word: "table", prob: 25, w: 100 },
                { word: "chair", prob: 15, w: 60 },
                { word: "bed", prob: 10, w: 40 },
              ] : [
                { word: "alfombra", prob: 45, w: 180 },
                { word: "mesa", prob: 25, w: 100 },
                { word: "silla", prob: 15, w: 60 },
                { word: "cama", prob: 10, w: 40 },
              ]).map((item, i) => (
                <g key={i} opacity={animate ? 1 : 0} className="transition-opacity duration-700" style={{ transitionDelay: `${(i + 7) * 150}ms` }}>
                  <text x="200" y={295 + i * 35} fill="hsl(0, 0%, 75%)" fontSize="13" textAnchor="end">{item.word}</text>
                  <rect x="210" y={280 + i * 35} width={item.w} height="20" rx="4" fill={i === 0 ? "hsl(25, 100%, 45%)" : "hsl(0, 0%, 25%)"} />
                  <text x={220 + item.w} y={295 + i * 35} fill="hsl(0, 0%, 60%)" fontSize="11">{item.prob}%</text>
                </g>
              ))}
              <text x="400" y="460" textAnchor="middle" fill="hsl(0, 0%, 55%)" fontSize="14">{en ? "Picks the most likely word (or uses temperature to vary)" : "Elige la palabra más probable (o usa temperatura para variar)"}</text>
            </g>
          )}

          {step === 3 && (
            <g>
              <text x="400" y="60" textAnchor="middle" fill="hsl(25, 100%, 50%)" fontSize="22" fontWeight="bold">{en ? "Summary" : "Resumen"}</text>
              <rect x="100" y="100" width="600" height="300" rx="20" fill="hsl(0, 0%, 9%)" stroke="hsl(25, 100%, 25%)" strokeWidth="1.5" opacity={animate ? 1 : 0} className="transition-opacity duration-500" />
              {(en ? [
                { y: 160, icon: "✨", text: "Creates new content that did NOT exist before" },
                { y: 210, icon: "📝", text: "Generates text, images, audio, video, and code" },
                { y: 260, icon: "🔤", text: "Works by predicting the next token" },
                { y: 310, icon: "🌡️", text: "Temperature controls how creative it is" },
                { y: 360, icon: "💡", text: "E.g.: ChatGPT, DALL-E, Midjourney, Sora" },
              ] : [
                { y: 160, icon: "✨", text: "Crea contenido nuevo que NO existía antes" },
                { y: 210, icon: "📝", text: "Genera texto, imágenes, audio, video y código" },
                { y: 260, icon: "🔤", text: "Funciona prediciendo el siguiente token" },
                { y: 310, icon: "🌡️", text: "La temperatura controla cuán creativa es" },
                { y: 360, icon: "💡", text: "Ej: ChatGPT, DALL-E, Midjourney, Sora" },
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
