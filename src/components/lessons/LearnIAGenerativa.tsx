import { m } from "./kit/motion";
import {
  Brain,
  Clapperboard,
  Code2,
  Coins,
  Dna,
  FileText,
  Gamepad2,
  GraduationCap,
  Hospital,
  Image,
  Lightbulb,
  MessageSquare,
  Palette,
  PenLine,
  Scale,
  Sparkles,
  Thermometer,
  Type,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
  DrawLine,
  FadeText,
  FlowDots,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  Typewriter,
  useDeck,
  wrapWords,
} from "./kit";

const GREEN = "hsl(150,55%,55%)";
const BLUE = "hsl(215,70%,64%)";
const GOLD = "hsl(42,85%,60%)";
const ORANGE = "hsl(30,75%,60%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnIAGenerativa() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Generative AI (GenAI)" : "IA Generativa (GenAI)"}
      subtitle={
        en
          ? "Creating entirely new content that never existed before"
          : "Crear contenido completamente nuevo que nunca existió"
      }
      hue={280}
      sat={65}
      slides={[
        WhatSlide,
        TypesSlide,
        TextGenSlide,
        DiffusionSlide,
        TimelineSlide,
        ImpactSlide,
        SummarySlide,
      ]}
    />
  );
}

function DownArrow({
  y1,
  y2,
  color,
  delay,
}: {
  y1: number;
  y2: number;
  color: string;
  delay: number;
}) {
  return (
    <g>
      <DrawLine
        x1={400}
        y1={y1}
        x2={400}
        y2={y2}
        stroke={color}
        strokeWidth="2.2"
        delay={delay}
        duration={0.3}
      />
      <m.path
        d={`M394,${y2 - 8} L400,${y2} L406,${y2 - 8}`}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
      />
      <FlowDots
        path={`M400,${y1} L400,${y2 - 4}`}
        count={2}
        dur={0.9}
        r={3}
        color={color}
        delay={delay + 0.3}
      />
    </g>
  );
}

/* ───────────── 0. What does GenAI do? Prompt → model → brand-new text ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "It creates new content — text, images, audio, video, code"
            : "Crea contenido nuevo — texto, imágenes, audio, video, código"
        }
      >
        {en ? "What Does Generative AI Do?" : "¿Qué hace la IA Generativa?"}
      </SlideTitle>
      <Card x={150} y={100} w={500} h={64} r={14} delay={0.1} stroke={tone(35)}>
        <MessageSquare
          x={172}
          y={112}
          width={15}
          height={15}
          color={INK.muted}
        />
        <text x="194" y="124" fill={INK.muted} fontSize="12.5">
          Prompt:
        </text>
      </Card>
      <Typewriter
        x="172"
        y="150"
        fill={INK.text}
        fontSize="14.5"
        fontStyle="italic"
        delay={0.4}
        speed={30}
        text={
          en
            ? '"Write me a poem about the sea"'
            : '"Escríbeme un poema sobre el mar"'
        }
      />

      <DownArrow y1={168} y2={212} color={tone(55)} delay={1.5} />

      <Card
        x={270}
        y={216}
        w={260}
        h={84}
        r={16}
        delay={1.7}
        stroke={tone(50)}
        fill={tone(11)}
        glow
      >
        <text
          x="400"
          y="286"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="13"
          fontWeight="700"
        >
          {en ? "Generates token by token" : "Genera token por token"}
        </text>
      </Card>
      <Pulse scale={1.1} duration={1.6} delay={1.9}>
        <Brain x={384} y={228} width={32} height={32} color={tone(72)} />
      </Pulse>
      {[352, 448].map((x, k) => (
        <m.g
          key={x}
          style={{ transformOrigin: "50% 50%" }}
          initial={{ opacity: 0 }}
          animate={
            reduced
              ? { opacity: 1 }
              : { opacity: 1, rotate: k ? -360 : 360, scale: [1, 1.2, 1] }
          }
          transition={
            reduced
              ? { delay: 2 }
              : {
                  opacity: { delay: 2 },
                  rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1.6, repeat: Infinity },
                }
          }
        >
          <Sparkles x={x - 11} y={233} width={22} height={22} color={GOLD} />
        </m.g>
      ))}

      <DownArrow y1={304} y2={340} color={GREEN} delay={2.2} />

      <Card
        x={110}
        y={344}
        w={580}
        h={74}
        r={14}
        delay={2.4}
        stroke={GREEN}
        fill="hsl(150,25%,8%)"
      />
      <Typewriter
        x="400"
        y="372"
        textAnchor="middle"
        fill={INK.text}
        fontSize="14"
        fontStyle="italic"
        delay={2.6}
        speed={34}
        text={
          en
            ? '"The waves dance beneath the silver moon, whispering..."'
            : '"Las olas danzan bajo la luna plateada, susurrando..."'
        }
      />
      <Reveal from="up" delay={4.2}>
        <Sparkles x={250} y={389} width={15} height={15} color={GREEN} />
        <text
          x="410"
          y="401"
          textAnchor="middle"
          fill={GREEN}
          fontSize="12.5"
          fontWeight="700"
        >
          {en
            ? "Content that did NOT exist before"
            : "Contenido que NO existía antes"}
        </text>
      </Reveal>

      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={4.4}
      >
        {en
          ? "This is the defining feature: creation, not classification"
          : "Esta es la característica definitoria: creación, no clasificación"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Types of GenAI ───────────── */

function TypesSlide() {
  const { en, reduced } = useDeck();
  const types: {
    icon: LucideIcon;
    label: string;
    models: string;
    examples: string;
    color: string;
  }[] = en
    ? [
        {
          icon: FileText,
          label: "Text",
          models: "GPT-4, Claude, LLaMA",
          examples: "Essays, code, emails, chat",
          color: BLUE,
        },
        {
          icon: Image,
          label: "Images",
          models: "DALL-E 3, Midjourney, Flux",
          examples: "Art, photos, designs",
          color: "hsl(280,60%,68%)",
        },
        {
          icon: Sparkles,
          label: "Audio",
          models: "Suno, ElevenLabs, Udio",
          examples: "Music, voices, effects",
          color: GREEN,
        },
        {
          icon: Clapperboard,
          label: "Video",
          models: "Sora, Runway, Kling",
          examples: "Clips, animations, VFX",
          color: ORANGE,
        },
        {
          icon: Code2,
          label: "Code",
          models: "Copilot, Cursor, Claude",
          examples: "Functions, apps, debug",
          color: "hsl(200,70%,60%)",
        },
        {
          icon: Dna,
          label: "3D / Science",
          models: "AlphaFold, Point-E",
          examples: "Proteins, molecules, 3D",
          color: "hsl(170,60%,55%)",
        },
        {
          icon: Gamepad2,
          label: "Games",
          models: "Procedural gen, NPCs",
          examples: "Levels, dialogue, assets",
          color: "hsl(0,65%,62%)",
        },
      ]
    : [
        {
          icon: FileText,
          label: "Texto",
          models: "GPT-4, Claude, LLaMA",
          examples: "Ensayos, código, emails",
          color: BLUE,
        },
        {
          icon: Image,
          label: "Imágenes",
          models: "DALL-E 3, Midjourney, Flux",
          examples: "Arte, fotos, diseños",
          color: "hsl(280,60%,68%)",
        },
        {
          icon: Sparkles,
          label: "Audio",
          models: "Suno, ElevenLabs, Udio",
          examples: "Música, voces, efectos",
          color: GREEN,
        },
        {
          icon: Clapperboard,
          label: "Video",
          models: "Sora, Runway, Kling",
          examples: "Clips, animaciones, VFX",
          color: ORANGE,
        },
        {
          icon: Code2,
          label: "Código",
          models: "Copilot, Cursor, Claude",
          examples: "Funciones, apps, debug",
          color: "hsl(200,70%,60%)",
        },
        {
          icon: Dna,
          label: "3D / Ciencia",
          models: "AlphaFold, Point-E",
          examples: "Proteínas, moléculas, 3D",
          color: "hsl(170,60%,55%)",
        },
        {
          icon: Gamepad2,
          label: "Juegos",
          models: "Gen. procedural, NPCs",
          examples: "Niveles, diálogo, assets",
          color: "hsl(0,65%,62%)",
        },
      ];
  const pos = (i: number) =>
    i < 4 ? { x: 106 + i * 196, y: 94 } : { x: 204 + (i - 4) * 196, y: 278 };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "AI can generate any type of content"
            : "La IA puede generar cualquier tipo de contenido"
        }
      >
        {en ? "Types of Generative AI" : "Tipos de IA Generativa"}
      </SlideTitle>
      {types.map((t, i) => {
        const { x, y } = pos(i);
        const d = 0.2 + i * 0.14;
        const iy = y + 36;
        const models = wrapWords(t.models, 20);
        const examples = wrapWords(t.examples, 22);
        return (
          <g key={t.label}>
            <Card
              x={x - 94}
              y={y}
              w={188}
              h={172}
              r={14}
              delay={d}
              stroke={t.color}
              fill="hsl(280,20%,8%)"
            >
              <text
                x={x}
                y={y + 84}
                textAnchor="middle"
                fill={t.color}
                fontSize="14.5"
                fontWeight="800"
              >
                {t.label}
              </text>
              {models.map((line, j) => (
                <text
                  key={`m${j}`}
                  x={x}
                  y={y + 106 + j * 17}
                  textAnchor="middle"
                  fill={INK.body}
                  fontSize="12"
                >
                  {line}
                </text>
              ))}
              {examples.map((line, j) => (
                <text
                  key={`e${j}`}
                  x={x}
                  y={y + 110 + (models.length + j) * 17}
                  textAnchor="middle"
                  fill={INK.muted}
                  fontSize="12"
                >
                  {line}
                </text>
              ))}
            </Card>
            {i === 2 ? (
              // Audio: a live equalizer
              <g>
                {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                  <m.rect
                    key={k}
                    x={x - 31 + k * 9}
                    width="6"
                    rx="3"
                    fill={t.color}
                    initial={{ y: iy - 4, height: 8 }}
                    animate={
                      reduced
                        ? { y: iy - 10, height: 20 }
                        : {
                            y: [iy - 4, iy - 18, iy - 8, iy - 4],
                            height: [8, 36, 16, 8],
                          }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 0.9 + (k % 3) * 0.25,
                            repeat: Infinity,
                            delay: d + k * 0.08,
                          }
                    }
                  />
                ))}
              </g>
            ) : (
              <IconBadge
                icon={t.icon}
                x={x}
                y={iy}
                size={44}
                color={t.color}
                delay={d + 0.15}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 2. Text generation: probabilities → the next token ───────────── */

function TextGenSlide() {
  const { en, tone, reduced } = useDeck();
  const words = en
    ? ["The", "cat", "sat", "on", "the", "warm"]
    : ["El", "gato", "se", "sentó", "en", "la"];
  const probs = en
    ? [
        { word: "rug", prob: 42 },
        { word: "blanket", prob: 23 },
        { word: "table", prob: 15 },
        { word: "chair", prob: 8 },
        { word: "floor", prob: 7 },
        { word: "other", prob: 5 },
      ]
    : [
        { word: "alfombra", prob: 42 },
        { word: "manta", prob: 23 },
        { word: "mesa", prob: 15 },
        { word: "silla", prob: 8 },
        { word: "suelo", prob: 7 },
        { word: "otro", prob: 5 },
      ];
  const c = tone(65);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Next-token prediction: one word at a time"
            : "Predicción del siguiente token: una palabra a la vez"
        }
      >
        {en
          ? "How Does Text Generation Work?"
          : "¿Cómo funciona la Generación de Texto?"}
      </SlideTitle>
      <Card
        x={70}
        y={98}
        w={660}
        h={56}
        r={10}
        delay={0.1}
        stroke={INK.stroke}
      />
      {words.map((w, i) => (
        <Reveal key={i} from="scale" delay={0.2 + i * 0.12}>
          <rect
            x={86 + i * 90}
            y={108}
            width="80"
            height="36"
            rx="8"
            fill={INK.panelHi}
            stroke={INK.stroke}
          />
          <text
            x={126 + i * 90}
            y={131}
            textAnchor="middle"
            fill={INK.text}
            fontSize="13.5"
            fontFamily={MONO}
          >
            {w}
          </text>
        </Reveal>
      ))}
      {/* The blank slot fills in with the winning token */}
      <m.rect
        x={626}
        y={108}
        width="94"
        height="36"
        rx="8"
        fill={tone(16)}
        stroke={c}
        strokeWidth="2"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0.5, 1, 0.5] }}
        transition={
          reduced ? { delay: 1 } : { duration: 1.2, repeat: Infinity, delay: 1 }
        }
      />
      <m.text
        x={673}
        y={131}
        textAnchor="middle"
        fill={c}
        fontSize="13.5"
        fontWeight="800"
        fontFamily={MONO}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 3.4, duration: 0.2 }}
      >
        ___
      </m.text>
      <Typewriter
        x="673"
        y="131"
        textAnchor="middle"
        fill={c}
        fontSize="13"
        fontWeight="800"
        fontFamily={MONO}
        delay={3.6}
        speed={20}
        text={probs[0].word}
      />

      <FadeText
        x="400"
        y="186"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={0.9}
      >
        {en
          ? "Model calculates probabilities for next token:"
          : "El modelo calcula probabilidades para el siguiente token:"}
      </FadeText>
      {probs.map((p, i) => {
        const y = 206 + i * 32;
        const d = 1.2 + i * 0.15;
        return (
          <g key={p.word}>
            <FadeText
              x="150"
              y={y + 14}
              textAnchor="end"
              fill={i === 0 ? c : INK.body}
              fontSize="12.5"
              fontFamily={MONO}
              fontWeight={i === 0 ? 800 : 400}
              delay={d}
            >
              {p.word}
            </FadeText>
            <GrowBar
              x={160}
              y={y}
              w={p.prob * 5}
              h={20}
              r={4}
              fill={tone(30 + p.prob, 0.9)}
              delay={d + 0.05}
              duration={0.8}
            />
            <CountUp
              x={170 + p.prob * 5}
              y={y + 15}
              fill={INK.muted}
              fontSize="12"
              to={p.prob}
              suffix="%"
              delay={d + 0.05}
              duration={0.8}
            />
          </g>
        );
      })}
      {/* Highlight the sampled winner */}
      <m.rect
        x={156}
        y={202}
        width={250}
        height="28"
        rx="6"
        fill="none"
        stroke={c}
        strokeWidth="1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      />

      <Card
        x={436}
        y={204}
        w={328}
        h={160}
        r={12}
        delay={1.4}
        stroke={tone(35)}
        fill="hsl(280,20%,8%)"
      >
        <Thermometer x={526} y={217} width={18} height={18} color={c} />
        <text
          x="610"
          y="232"
          textAnchor="middle"
          fill={c}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "Temperature" : "Temperatura"}
        </text>
        <text x="600" y="258" textAnchor="middle" fill={INK.body} fontSize="12">
          {en
            ? "Low (0.1): almost always the top word"
            : "Baja (0.1): casi siempre la más probable"}
        </text>
        <text x="600" y="280" textAnchor="middle" fill={INK.body} fontSize="12">
          {en
            ? "High (1.0): more random/creative"
            : "Alta (1.0): más aleatoria/creativa"}
        </text>
        <text
          x="600"
          y="306"
          textAnchor="middle"
          fill={c}
          fontSize="12.5"
          fontWeight="700"
        >
          {en
            ? "Controls creativity vs accuracy"
            : "Controla creatividad vs precisión"}
        </text>
      </Card>
      {/* A temperature slider moving back and forth */}
      <rect x="480" y="334" width="240" height="6" rx="3" fill={INK.panelHi} />
      <FadeText
        x="480"
        y="356"
        fill={BLUE}
        fontSize="12"
        fontWeight="700"
        delay={1.8}
      >
        0.1
      </FadeText>
      <FadeText
        x="720"
        y="356"
        textAnchor="end"
        fill={ORANGE}
        fontSize="12"
        fontWeight="700"
        delay={1.8}
      >
        1.0
      </FadeText>
      <m.circle
        cx={480}
        cy={337}
        r="8"
        fill={c}
        stroke={INK.bg}
        strokeWidth="2"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, x: [0, 240, 0] }}
        transition={
          reduced
            ? { delay: 1.8 }
            : {
                opacity: { delay: 1.8 },
                x: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.8,
                },
              }
        }
      />

      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={c}
        fontSize="14"
        fontWeight="700"
        delay={3.8}
      >
        {en
          ? "This process repeats thousands of times to generate full text"
          : "Este proceso se repite miles de veces para generar texto completo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Diffusion: noise slowly turns into a picture ───────────── */

/** Deterministic pseudo-random value in [0, 1). */
const noise = (a: number, b: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

function DiffusionSlide() {
  const { en, tone, reduced } = useDeck();
  const frames = en
    ? [
        { label: "Pure Noise", step: "Step 0" },
        { label: "Shapes appear", step: "Step 250" },
        { label: "Details form", step: "Step 500" },
        { label: "Refinement", step: "Step 750" },
        { label: "Final Image", step: "Step 1000" },
      ]
    : [
        { label: "Ruido puro", step: "Paso 0" },
        { label: "Formas aparecen", step: "Paso 250" },
        { label: "Detalles se forman", step: "Paso 500" },
        { label: "Refinamiento", step: "Paso 750" },
        { label: "Imagen final", step: "Paso 1000" },
      ];
  // Target picture on a 5×5 grid: a little sun
  const target = (r: number, c: number) => {
    const dx = c - 2;
    const dy = r - 2;
    const d = Math.sqrt(dx * dx + dy * dy);
    return d < 1.2
      ? 1
      : d < 2.3 && (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))
        ? 0.7
        : 0.05;
  };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Diffusion models: start from noise, refine to art"
            : "Modelos de difusión: comienzan desde ruido, refinan hasta arte"
        }
      >
        {en
          ? "How Do Image Models Work?"
          : "¿Cómo funcionan los modelos de imagen?"}
      </SlideTitle>
      {frames.map((f, i) => {
        const cx = 100 + i * 150;
        const t = i / 4;
        const d = 0.2 + i * 0.4;
        return (
          <g key={f.step}>
            <Card
              x={cx - 55}
              y={100}
              w={110}
              h={110}
              r={12}
              delay={d}
              stroke={tone(30 + i * 8)}
              fill={INK.panel}
            />
            {Array.from({ length: 25 }).map((_, k) => {
              const r = Math.floor(k / 5);
              const c = k % 5;
              const n = noise(k, i);
              const v = (1 - t) * n + t * target(r, c);
              const light = 12 + v * 58;
              const sat = 15 + t * 60;
              return (
                <m.rect
                  key={k}
                  x={cx - 46 + c * 19}
                  y={109 + r * 19}
                  width="16"
                  height="16"
                  rx="2"
                  fill={`hsl(${i === 4 && v > 0.6 ? 45 : 280},${sat}%,${light}%)`}
                  initial={{ opacity: 0 }}
                  animate={
                    i === 0 && !reduced
                      ? { opacity: [0.4, 1, 0.5, 0.9] }
                      : { opacity: 1 }
                  }
                  transition={
                    i === 0 && !reduced
                      ? {
                          duration: 0.6 + n,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: d,
                        }
                      : { duration: 0.4, delay: d + 0.2 + n * 0.3 }
                  }
                />
              );
            })}
            <FadeText
              x={cx}
              y="234"
              textAnchor="middle"
              fill={tone(70)}
              fontSize="13"
              fontWeight="800"
              delay={d + 0.2}
            >
              {f.step}
            </FadeText>
            <FadeText
              x={cx}
              y="254"
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.25}
            >
              {f.label}
            </FadeText>
            {i < 4 && (
              <FlowDots
                path={`M${cx + 58},155 L${cx + 92},155`}
                count={1}
                dur={0.9}
                r={3}
                color={tone(65)}
                delay={d + 0.4}
              />
            )}
          </g>
        );
      })}
      <Card
        x={110}
        y={286}
        w={580}
        h={64}
        r={12}
        delay={2.2}
        stroke={tone(35)}
        fill="hsl(280,20%,8%)"
      >
        <text
          x="400"
          y="312"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "Text prompt guides the denoising process via CLIP embeddings"
            : "El prompt de texto guía el proceso de denoise via CLIP embeddings"}
        </text>
        <text
          x="400"
          y="334"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en
            ? '"A cat sitting on a rainbow" → CLIP → guides noise removal direction'
            : '"Un gato sentado en un arcoíris" → CLIP → guía la dirección del denoise'}
        </text>
      </Card>
      <FadeText
        x="400"
        y="384"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13"
        delay={2.6}
      >
        {en ? "Key models:" : "Modelos clave:"}
      </FadeText>
      {["DALL-E 3", "Midjourney v6", "Stable Diffusion", "Flux"].map(
        (md, i) => (
          <m.g
            key={md}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 14,
              delay: 2.8 + i * 0.15,
            }}
          >
            <rect
              x={105 + i * 150}
              y="398"
              width="140"
              height="32"
              rx="8"
              fill={tone(13)}
              stroke={tone(40)}
            />
            <text
              x={175 + i * 150}
              y="419"
              textAnchor="middle"
              fill={tone(74)}
              fontSize="12.5"
              fontWeight="700"
            >
              {md}
            </text>
          </m.g>
        ),
      )}
    </g>
  );
}

/* ───────────── 4. GenAI timeline ───────────── */

function TimelineSlide() {
  const { en, tone } = useDeck();
  const hi = tone(66);
  const lo = INK.muted;
  const items = en
    ? [
        {
          year: "2014",
          title: "GANs (Goodfellow)",
          desc: "First generative adversarial networks",
          color: lo,
        },
        {
          year: "2017",
          title: "Transformers",
          desc: '"Attention Is All You Need"',
          color: hi,
        },
        {
          year: "2020",
          title: "GPT-3",
          desc: "175B params — text generation at scale",
          color: hi,
        },
        {
          year: "2021",
          title: "DALL-E 1",
          desc: "Text-to-image generation arrives",
          color: lo,
        },
        {
          year: "2022",
          title: "ChatGPT + Stable Diffusion",
          desc: "GenAI reaches the masses — 100M users in 2 months",
          color: hi,
        },
        {
          year: "2023",
          title: "GPT-4 + Midjourney v5",
          desc: "Multimodal AI + photorealistic images",
          color: hi,
        },
        {
          year: "2024",
          title: "Sora, Claude 3, Flux",
          desc: "Video generation, 200K context, open models",
          color: hi,
        },
        {
          year: "2025",
          title: "AI Agents + Reasoning",
          desc: "o3, DeepSeek-R1, autonomous coding",
          color: lo,
        },
      ]
    : [
        {
          year: "2014",
          title: "GANs (Goodfellow)",
          desc: "Primeras redes adversarias generativas",
          color: lo,
        },
        {
          year: "2017",
          title: "Transformers",
          desc: '"Attention Is All You Need"',
          color: hi,
        },
        {
          year: "2020",
          title: "GPT-3",
          desc: "175B params — generación de texto a escala",
          color: hi,
        },
        {
          year: "2021",
          title: "DALL-E 1",
          desc: "Llega la generación texto-a-imagen",
          color: lo,
        },
        {
          year: "2022",
          title: "ChatGPT + Stable Diffusion",
          desc: "GenAI llega a las masas — 100M usuarios en 2 meses",
          color: hi,
        },
        {
          year: "2023",
          title: "GPT-4 + Midjourney v5",
          desc: "IA multimodal + imágenes fotorrealistas",
          color: hi,
        },
        {
          year: "2024",
          title: "Sora, Claude 3, Flux",
          desc: "Generación de video, 200K contexto, modelos abiertos",
          color: hi,
        },
        {
          year: "2025",
          title: "Agentes IA + Razonamiento",
          desc: "o3, DeepSeek-R1, coding autónomo",
          color: lo,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "The GenAI Timeline" : "La Línea de Tiempo de GenAI"}
      </SlideTitle>
      <Timeline
        x={100}
        y={88}
        dy={47}
        delay={0.2}
        stagger={0.25}
        titleSize={14}
        items={items}
      />
      <FlowDots
        path="M100,78 L100,427"
        count={2}
        dur={3.5}
        r={4}
        color={tone(72)}
        delay={2.4}
      />
    </g>
  );
}

/* ───────────── 5. Impact & numbers ───────────── */

function ImpactSlide() {
  const { en, tone } = useDeck();
  const stats: {
    icon: LucideIcon;
    to: number;
    prefix?: string;
    suffix: string;
    decimals?: number;
    label: string;
  }[] = [
    {
      icon: Users,
      to: 900,
      suffix: "M",
      label: en ? "ChatGPT weekly (Feb 2026)" : "ChatGPT semanal (feb 2026)",
    },
    {
      icon: Coins,
      to: 1.3,
      prefix: "$",
      suffix: "T",
      decimals: 1,
      label: en ? "Projected market by 2032" : "Mercado proyectado 2032",
    },
    {
      icon: Zap,
      to: 40,
      suffix: "%",
      label: en ? "of work tasks automatable" : "de tareas automatizables",
    },
  ];
  const rows: { icon: LucideIcon; industry: string; impact: string }[] = en
    ? [
        {
          icon: PenLine,
          industry: "Content Creation",
          impact: "10x faster writing, design, video production",
        },
        {
          icon: Code2,
          industry: "Software Development",
          impact: "55% faster coding with AI assistants (GitHub data)",
        },
        {
          icon: GraduationCap,
          industry: "Education",
          impact: "Personalized tutoring, instant feedback, curriculum design",
        },
        {
          icon: Hospital,
          industry: "Healthcare",
          impact: "Drug discovery 4x faster, clinical note automation",
        },
        {
          icon: Scale,
          industry: "Legal",
          impact: "Contract review 90% faster, case research automation",
        },
      ]
    : [
        {
          icon: PenLine,
          industry: "Creación de Contenido",
          impact: "10x más rápido en escritura, diseño, producción video",
        },
        {
          icon: Code2,
          industry: "Desarrollo de Software",
          impact: "55% más rápido con asistentes IA (datos GitHub)",
        },
        {
          icon: GraduationCap,
          industry: "Educación",
          impact: "Tutoría personalizada, feedback instantáneo",
        },
        {
          icon: Hospital,
          industry: "Salud",
          impact: "Descubrimiento de fármacos 4x más rápido",
        },
        {
          icon: Scale,
          industry: "Legal",
          impact: "Revisión contratos 90% más rápido",
        },
      ];
  const c = tone(66);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Generative AI is reshaping every industry"
            : "La IA Generativa está transformando cada industria"
        }
      >
        {en ? "Impact & Numbers" : "Impacto y Números"}
      </SlideTitle>
      {stats.map((s, i) => {
        const x = 160 + i * 240;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.label}>
            <Card
              x={x - 106}
              y={94}
              w={212}
              h={104}
              r={14}
              delay={d}
              stroke={tone(35)}
              fill="hsl(280,20%,8%)"
              glow={i === 0}
            />
            <IconBadge
              icon={s.icon}
              x={x}
              y={120}
              size={32}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <CountUp
              x={x}
              y="166"
              textAnchor="middle"
              fill={c}
              fontSize="24"
              fontWeight="900"
              to={s.to}
              prefix={s.prefix}
              suffix={s.suffix}
              decimals={s.decimals ?? 0}
              delay={d + 0.2}
              duration={1.4}
            />
            <FadeText
              x={x}
              y="186"
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.3}
            >
              {s.label}
            </FadeText>
          </g>
        );
      })}
      {rows.map((r, i) => {
        const y = 216 + i * 48;
        const d = 1.2 + i * 0.17;
        return (
          <g key={r.industry}>
            <Card
              x={40}
              y={y}
              w={720}
              h={40}
              r={10}
              delay={d}
              stroke={INK.stroke}
              fill={i % 2 === 0 ? tone(7) : INK.panel}
            />
            <IconBadge
              icon={r.icon}
              x={66}
              y={y + 20}
              size={28}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="92"
              y={y + 25}
              fill={c}
              fontSize="13.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {r.industry}
            </FadeText>
            <FadeText
              x="296"
              y={y + 25}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {r.impact}
            </FadeText>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={60}
        y={74}
        w={680}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Sparkles,
                  text: "GenAI creates new content that never existed before",
                  color: GOLD,
                },
                {
                  icon: FileText,
                  text: "Generates text, images, audio, video, code, and 3D",
                  color: BLUE,
                },
                {
                  icon: Type,
                  text: "Text models work by next-token prediction",
                  color: c,
                },
                {
                  icon: Palette,
                  text: "Image models use diffusion (noise → image)",
                  color: c,
                },
                {
                  icon: Thermometer,
                  text: "Temperature controls creativity vs accuracy",
                  color: ORANGE,
                },
                {
                  icon: Lightbulb,
                  text: "ChatGPT, DALL-E, Midjourney, Sora, Claude — all GenAI",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: Sparkles,
                  text: "GenAI crea contenido nuevo que nunca existió antes",
                  color: GOLD,
                },
                {
                  icon: FileText,
                  text: "Genera texto, imágenes, audio, video, código y 3D",
                  color: BLUE,
                },
                {
                  icon: Type,
                  text: "Modelos de texto: predicen el siguiente token",
                  color: c,
                },
                {
                  icon: Palette,
                  text: "Modelos de imagen usan difusión (ruido → imagen)",
                  color: c,
                },
                {
                  icon: Thermometer,
                  text: "La temperatura controla creatividad vs precisión",
                  color: ORANGE,
                },
                {
                  icon: Lightbulb,
                  text: "ChatGPT, DALL-E, Midjourney, Sora, Claude — todos GenAI",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
