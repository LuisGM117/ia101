import type { ReactNode } from "react";
import { m } from "./kit/motion";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Brain,
  Building2,
  Code2,
  Coins,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Image,
  Languages,
  Lightbulb,
  MessageSquare,
  Music,
  Newspaper,
  PenLine,
  Rocket,
  ScrollText,
  Theater,
  Users,
  Video,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
  DrawLine,
  DrawPath,
  FadeText,
  FlowDots,
  FlowGlyphs,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Neuron,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,60%,55%)";
const PURPLE = "hsl(270,60%,68%)";
const ORANGE = "hsl(30,80%,60%)";
const PINK = "hsl(330,65%,65%)";

export function LearnLLMs() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Foundation Models (LLMs)" : "Modelos Fundacionales (LLMs)"}
      subtitle={
        en
          ? "Giant general-purpose models"
          : "Modelos gigantes de propósito general"
      }
      hue={220}
      sat={80}
      slides={[
        WhatSlide,
        ScaleSlide,
        MajorSlide,
        FoundationSlide,
        DataSlide,
        MultimodalSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Glowing core with a ring of particles orbiting it. */
function Core({
  x,
  y,
  r,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  r: number;
  delay?: number;
  children?: ReactNode;
}) {
  const { tone, reduced } = useDeck();
  return (
    <g>
      <Neuron x={x} y={y} r={r} delay={delay}>
        {children}
      </Neuron>
      <m.g
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={{
          opacity: { delay: delay + 0.4 },
          rotate: { duration: 14, repeat: Infinity, ease: "linear" },
        }}
      >
        <circle
          cx={x}
          cy={y}
          r={r + 16}
          fill="none"
          stroke={tone(40, 0.5)}
          strokeDasharray="2 7"
        />
        {[0, 1, 2].map((k) => (
          <circle
            key={k}
            cx={x + Math.cos((k * 2 * Math.PI) / 3) * (r + 16)}
            cy={y + Math.sin((k * 2 * Math.PI) / 3) * (r + 16)}
            r="3.5"
            fill={tone(75)}
          />
        ))}
      </m.g>
    </g>
  );
}

/* ───────────── 0. What is an LLM? One model, many tasks ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const tasks: { angle: number; label: string; icon: LucideIcon }[] = [
    { angle: -90, label: "Chat", icon: MessageSquare },
    { angle: -30, label: en ? "Code" : "Código", icon: Code2 },
    { angle: 30, label: en ? "Analysis" : "Análisis", icon: BarChart3 },
    { angle: 90, label: en ? "Translation" : "Traducción", icon: Languages },
    { angle: 150, label: en ? "Summary" : "Resumen", icon: ScrollText },
    { angle: 210, label: en ? "Text" : "Texto", icon: PenLine },
  ];
  const c = { x: 400, y: 244 };
  const params = en ? "Billions of parameters" : "Miles de millones de parámetros";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Large Language Model — Giant Language Model"
            : "Large Language Model — Modelo de Lenguaje Grande"
        }
      >
        {en ? "What is an LLM?" : "¿Qué es un LLM?"}
      </SlideTitle>
      <Core x={c.x} y={c.y} r={58} delay={0.2}>
        <text
          x={c.x}
          y={c.y + 7}
          textAnchor="middle"
          fill={tone(80)}
          fontSize="22"
          fontWeight="900"
        >
          LLM
        </text>
      </Core>
      {tasks.map((t, i) => {
        const rad = (t.angle * Math.PI) / 180;
        const x = c.x + Math.cos(rad) * 225;
        const y = c.y + Math.sin(rad) * 128;
        const from = {
          x: c.x + Math.cos(rad) * 78,
          y: c.y + Math.sin(rad) * 78,
        };
        const to = { x: x - Math.cos(rad) * 70, y: y - Math.sin(rad) * 20 };
        const d = 0.6 + i * 0.15;
        return (
          <g key={t.label}>
            <DrawLine
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={tone(35)}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              delay={d}
              duration={0.4}
            />
            <FlowDots
              path={`M${from.x},${from.y} L${to.x},${to.y}`}
              count={1}
              dur={1.4}
              r={3}
              color={tone(75)}
              delay={d + 0.6}
            />
            <Reveal from="scale" spring delay={d + 0.2}>
              <rect
                x={x - 66}
                y={y - 18}
                width="132"
                height="36"
                rx="12"
                fill={tone(10)}
                stroke={tone(45)}
                strokeWidth="1.5"
              />
              <t.icon
                x={x - 54}
                y={y - 9}
                width={18}
                height={18}
                color={tone(70)}
              />
              <text
                x={x - 28}
                y={y + 5}
                fill={INK.text}
                fontSize="13"
                fontWeight="600"
              >
                {t.label}
              </text>
            </Reveal>
          </g>
        );
      })}
      {/* Drawn after the connectors, on an opaque pill, so the line to "Translation" passes behind it */}
      <Reveal from="fade" delay={0.8}>
        <rect
          x={c.x - (params.length * 12.5 * 0.6) / 2 - 8}
          y={c.y + 88}
          width={params.length * 12.5 * 0.6 + 16}
          height={18}
          rx={9}
          fill={INK.bg}
        />
        <text x={c.x} y={c.y + 101} textAnchor="middle" fill={INK.muted} fontSize="12.5">
          {params}
        </text>
      </Reveal>
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.8}
      >
        {en
          ? "A single model that handles many different tasks"
          : "Un solo modelo que hace muchas tareas diferentes"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The scale of LLMs ───────────── */

function ScaleSlide() {
  const { en, tone, reduced } = useDeck();
  const models = [
    {
      label: "GPT-2 (2019)",
      w: 3,
      to: 1.5,
      decimals: 1,
      prefix: "",
      suffix: "B",
      color: tone(40),
    },
    {
      label: "GPT-3 (2020)",
      w: 30,
      to: 175,
      decimals: 0,
      prefix: "",
      suffix: "B",
      color: tone(46),
    },
    {
      label: "Llama 3.1 (2024)",
      w: 69,
      to: 405,
      decimals: 0,
      prefix: "",
      suffix: "B",
      color: tone(52),
    },
    {
      label: "DeepSeek V4-Pro (2026)",
      w: 274,
      to: 1.6,
      decimals: 1,
      prefix: "",
      suffix: "T",
      color: tone(58),
    },
    {
      label: "Kimi K3 (2026)",
      w: 480,
      to: 2.8,
      decimals: 1,
      prefix: "",
      suffix: "T",
      color: PURPLE,
    },
  ];
  const k = 0.92;
  return (
    <g>
      <SlideTitle>
        {en ? "The Scale of LLMs" : "La Escala de los LLMs"}
      </SlideTitle>
      {models.map((md, i) => {
        const y = 92 + i * 58;
        const d = 0.3 + i * 0.25;
        const w = md.w * k;
        return (
          <g key={md.label}>
            <FadeText
              x="60"
              y={y + 20}
              fill={INK.text}
              fontSize="13.5"
              fontWeight="600"
              delay={d}
            >
              {md.label}
            </FadeText>
            <rect
              x="250"
              y={y}
              width={480 * k}
              height="30"
              rx="7"
              fill={INK.panel}
            />
            <GrowBar
              x={250}
              y={y}
              w={w}
              h={30}
              r={7}
              fill={md.color}
              delay={d + 0.2}
              duration={1.2}
            />
            {/* A shine sweeps across each bar */}
            {!reduced && w > 40 && (
              <m.rect
                x={250}
                y={y}
                width="24"
                height="30"
                rx="7"
                fill="hsla(0,0%,100%,0.18)"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: [0, w - 24], opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.8,
                  delay: d + 1.6,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
              />
            )}
            <CountUp
              x={260 + w}
              y={y + 20}
              fill={INK.text}
              fontSize="13.5"
              fontWeight="800"
              to={md.to}
              decimals={md.decimals}
              prefix={md.prefix}
              suffix={md.suffix}
              delay={d + 0.2}
              duration={1.2}
            />
          </g>
        );
      })}
      <Card
        x={110}
        y={382}
        w={580}
        h={66}
        r={14}
        delay={1.8}
        stroke={tone(45)}
        fill={tone(6)}
      >
        <text
          x="400"
          y="408"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14.5"
          fontWeight="700"
        >
          {en
            ? "Parameters = connections learned from data"
            : "Parámetros = conexiones aprendidas de los datos"}
        </text>
        <text
          x="400"
          y="432"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "More parameters ≠ always better (efficiency matters)"
            : "Más parámetros ≠ siempre mejor (la eficiencia importa)"}
        </text>
      </Card>
      <FadeText
        x="400"
        y="474"
        textAnchor="middle"
        fill={INK.dim}
        fontSize="12"
        delay={2.1}
      >
        {en
          ? "Only models with a published size · B = billion, T = trillion · Data: Dec 2026"
          : "Solo modelos con tamaño publicado · B = mil millones, T = billón · Datos: dic 2026"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. The major LLMs ───────────── */

function MajorSlide() {
  const { en, tone, reduced } = useDeck();
  const models = [
    {
      name: "GPT-6.3 Astra (OpenAI)",
      params: "?",
      note: en ? "Most well-known" : "El más conocido",
      color: GREEN,
    },
    {
      name: "Claude Opus 5.6 (Anthropic)",
      params: "?",
      note: en ? "Safety focus" : "Énfasis en seguridad",
      color: PURPLE,
    },
    {
      name: "Gemini Carbon (Google)",
      params: "?",
      note: en ? "Native multimodal" : "Multimodal nativo",
      color: "hsl(210,75%,62%)",
    },
    {
      name: "Mistral Large 4 (Mistral)",
      params: "1.05T",
      note: en ? "Open weights, multimodal" : "Pesos abiertos, multimodal",
      color: ORANGE,
    },
    {
      name: "DeepSeek V4-Pro",
      params: "1.6T",
      note: en ? "Open weights, MoE" : "Pesos abiertos, MoE",
      color: "hsl(0,0%,72%)",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "The Major LLMs" : "Los Principales LLMs"}</SlideTitle>
      {models.map((md, i) => {
        const y = 78 + i * 64;
        const d = 0.2 + i * 0.2;
        return (
          <g key={md.name}>
            <Card
              x={70}
              y={y}
              w={660}
              h={52}
              r={12}
              delay={d}
              stroke={md.color}
            >
              <text
                x="132"
                y={y + 32}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {md.name}
              </text>
              <rect
                x="400"
                y={y + 13}
                width="86"
                height="26"
                rx="7"
                fill={tone(12)}
                stroke={tone(40)}
              />
              <text
                x="443"
                y={y + 31}
                textAnchor="middle"
                fill={md.color}
                fontSize="13"
                fontWeight="800"
              >
                {md.params}
              </text>
              <text x="508" y={y + 31} fill={INK.body} fontSize="13">
                {md.note}
              </text>
            </Card>
            {/* Each model is a little living orb */}
            <Reveal from="scale" spring delay={d + 0.15}>
              <m.circle
                cx="102"
                cy={y + 26}
                r="11"
                fill={md.color}
                fillOpacity="0.85"
                animate={
                  reduced
                    ? undefined
                    : { r: [10, 12.5, 10], fillOpacity: [0.85, 1, 0.85] }
                }
                transition={{
                  duration: 2 + i * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle cx="98" cy={y + 22} r="3" fill="hsla(0,0%,100%,0.6)" />
            </Reveal>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="13"
        delay={1.4}
      >
        {en
          ? "? = size not published · Data: Dec 2026"
          : "? = tamaño no publicado · Datos: dic 2026"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Why "foundation"? Layers stack up ───────────── */

function FoundationSlide() {
  const { en, tone } = useDeck();
  const layers = [
    {
      y: 292,
      w: 360,
      label: en ? "Pre-training (internet)" : "Pre-entrenamiento (internet)",
      icon: BookOpen,
      hue: 220,
    },
    {
      y: 240,
      w: 280,
      label: "Fine-tuning (SFT)",
      icon: GraduationCap,
      hue: 250,
    },
    {
      y: 188,
      w: 210,
      label: en ? "RLHF alignment" : "Alineación RLHF",
      icon: Users,
      hue: 280,
    },
    {
      y: 136,
      w: 150,
      label: en ? "Applications" : "Aplicaciones",
      icon: Rocket,
      hue: 310,
    },
  ];
  const cost = en ? "Cost: $10M-$100M+ to train from scratch" : "Costo: $10M-$100M+ entrenar uno desde cero";
  // Pill sized to its content: padding 20 + coin 20 + gap 8 + text (0.6em per glyph) + padding 20
  const costW = 68 + cost.length * 13.5 * 0.6;
  return (
    <g>
      <SlideTitle>
        {en ? 'Why "Foundation"?' : '¿Por qué "Fundacionales"?'}
      </SlideTitle>
      <DrawPath
        d="M400,84 L150,336 L650,336 Z"
        stroke={tone(30)}
        strokeWidth="1.5"
        strokeDasharray="6 5"
        delay={0.1}
        duration={1.2}
      />
      {layers.map((l, i) => {
        const d = 0.4 + i * 0.4;
        const x = 400 - l.w / 2;
        return (
          <m.g
            key={l.label}
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 16,
              delay: d,
            }}
          >
            <rect
              x={x}
              y={l.y}
              width={l.w}
              height="42"
              rx="9"
              fill={`hsl(${l.hue},55%,14%)`}
              stroke={`hsl(${l.hue},55%,48%)`}
              strokeWidth="1.5"
            />
            <l.icon
              x={x + 14}
              y={l.y + 12}
              width={18}
              height={18}
              color={`hsl(${l.hue},70%,72%)`}
            />
            <text
              x={x + 40}
              y={l.y + 26}
              fill={INK.text}
              fontSize="13"
              fontWeight="600"
            >
              {l.label}
            </text>
          </m.g>
        );
      })}
      {/* Knowledge rises from the base to the apps */}
      <FlowDots
        path="M400,330 L400,140"
        count={3}
        dur={2.4}
        r={3.5}
        color={tone(78)}
        delay={2.2}
      />

      <FadeText
        x="400"
        y="376"
        textAnchor="middle"
        fill={INK.text}
        fontSize="15"
        fontWeight="600"
        delay={2.2}
      >
        {en
          ? "The foundation upon which all AI apps are built"
          : "La base sobre la que se construyen las apps de IA"}
      </FadeText>
      <Reveal from="up" delay={2.5}>
        <rect
          x={400 - costW / 2}
          y="398"
          width={costW}
          height="40"
          rx="20"
          fill={tone(9)}
          stroke={tone(45)}
        />
        <Coins x={400 - costW / 2 + 20} y={408} width={20} height={20} color="hsl(45,85%,62%)" />
        <text
          x={400 - costW / 2 + 48}
          y="423"
          fill={tone(72)}
          fontSize="13.5"
          fontWeight="700"
        >
          {cost}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 4. What do they learn from? ───────────── */

function DataSlide() {
  const { en, tone, ids } = useDeck();
  const sources: {
    angle: number;
    label: string;
    icon: LucideIcon;
    glyphs: string[];
  }[] = [
    {
      angle: -90,
      label: en ? "Web" : "Internet",
      icon: Globe,
      glyphs: ["www", "html"],
    },
    {
      angle: -30,
      label: en ? "Books" : "Libros",
      icon: BookOpen,
      glyphs: ["Aa", "¶"],
    },
    {
      angle: 30,
      label: en ? "Code" : "Código",
      icon: Code2,
      glyphs: ["{ }", "def"],
    },
    {
      angle: 90,
      label: en ? "News" : "Noticias",
      icon: Newspaper,
      glyphs: ["“…”"],
    },
    { angle: 150, label: "Wikipedia", icon: BookMarked, glyphs: ["W", "[1]"] },
    { angle: 210, label: "Papers", icon: FlaskConical, glyphs: ["∑", "E=mc²"] },
  ];
  const c = { x: 400, y: 254 };
  return (
    <g>
      <SlideTitle>
        {en ? "What Do They Learn From?" : "¿De qué aprenden?"}
      </SlideTitle>
      <Reveal from="scale" delay={0.2}>
        <Pulse scale={1.04} duration={3}>
          <circle
            cx={c.x}
            cy={c.y}
            r="100"
            fill={tone(7)}
            stroke={tone(40)}
            strokeWidth="2"
            filter={`url(#${ids.glow})`}
          />
          <Brain
            x={c.x - 18}
            y={c.y - 62}
            width={36}
            height={36}
            color={tone(68)}
          />
          <text
            x={c.x}
            y={c.y + 4}
            textAnchor="middle"
            fill={tone(72)}
            fontSize="13"
            fontWeight="800"
          >
            {en ? "TRAINING DATA" : "DATOS DE ENTRENAMIENTO"}
          </text>
        </Pulse>
      </Reveal>
      <CountUp
        x={c.x}
        y={c.y + 34}
        textAnchor="middle"
        fill={INK.body}
        fontSize={en ? 15 : 13}
        fontWeight="700"
        to={15}
        prefix="~"
        suffix={en ? "T+ tokens" : " billones de tokens"}
        delay={0.6}
        duration={2}
      />
      {sources.map((s, i) => {
        const rad = (s.angle * Math.PI) / 180;
        const x = c.x + Math.cos(rad) * 250;
        const y = c.y + Math.sin(rad) * 150;
        // Top/bottom sources sit only ~20px from the core: their connector starts just past the
        // label (top) or the badge (bottom), and they carry no flowing glyphs (no room for them).
        const vertical = Math.abs(Math.cos(rad)) < 0.01;
        const start = vertical
          ? { x, y: s.angle < 0 ? y + 36 : y - 31 }
          : { x: x - Math.cos(rad) * 30, y: y - Math.sin(rad) * 26 };
        const end = {
          x: c.x + Math.cos(rad) * 104,
          y: c.y + Math.sin(rad) * 104,
        };
        const d = 0.6 + i * 0.18;
        return (
          <g key={s.label}>
            <DrawLine
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke={tone(30)}
              strokeWidth="1.2"
              strokeDasharray="3 4"
              delay={d}
              duration={0.5}
            />
            {!vertical && (
              <FlowGlyphs
                path={`M${start.x},${start.y} L${end.x},${end.y}`}
                glyphs={s.glyphs}
                dur={2.6}
                color={tone(72)}
                delay={d + 0.7}
                fontSize={12}
                fontWeight={600}
              />
            )}
            <IconBadge
              icon={s.icon}
              x={x}
              y={y - 8}
              size={38}
              delay={d + 0.1}
            />
            <FadeText
              x={x}
              y={y + 28}
              textAnchor="middle"
              fill={INK.body}
              fontSize="13"
              fontWeight="600"
              delay={d + 0.2}
            >
              {s.label}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="470"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2}
      >
        {en
          ? "They read virtually all of human knowledge"
          : "Leen prácticamente todo el conocimiento humano"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Multimodal ───────────── */

function MultimodalSlide() {
  const { en, tone } = useDeck();
  const hub = { x: 400, y: 262 };
  const modes: {
    x: number;
    y: number;
    icon: LucideIcon;
    label: string;
    desc: string;
    color: string;
  }[] = [
    {
      x: 140,
      y: 140,
      icon: FileText,
      label: en ? "Text" : "Texto",
      desc: en ? "Read & write" : "Leer y escribir",
      color: tone(65),
    },
    {
      x: 400,
      y: 118,
      icon: Image,
      label: en ? "Images" : "Imágenes",
      desc: en ? "See & generate" : "Ver y generar",
      color: PURPLE,
    },
    {
      x: 660,
      y: 140,
      icon: Music,
      label: "Audio",
      desc: en ? "Listen & speak" : "Escuchar y hablar",
      color: PINK,
    },
    {
      x: 220,
      y: 372,
      icon: Video,
      label: "Video",
      desc: en ? "Watch & create" : "Ver y crear",
      color: "hsl(350,65%,65%)",
    },
    {
      x: 580,
      y: 372,
      icon: Code2,
      label: en ? "Code" : "Código",
      desc: en ? "Read & write" : "Leer y escribir",
      color: "hsl(160,60%,55%)",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Multimodal: Beyond Text" : "Multimodal: Más allá del texto"}
      </SlideTitle>
      {modes.map((md, i) => {
        const d = 0.3 + i * 0.2;
        const path = `M${md.x},${md.y} L${hub.x},${hub.y}`;
        return (
          <g key={md.label}>
            <DrawLine
              x1={md.x}
              y1={md.y}
              x2={hub.x}
              y2={hub.y}
              stroke={md.color}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              delay={d + 0.3}
              duration={0.5}
            />
            <FlowDots
              path={path}
              count={2}
              dur={1.8}
              r={3}
              color={md.color}
              delay={d + 0.8}
            />
            <Card
              x={md.x - 75}
              y={md.y - 42}
              w={150}
              h={84}
              r={14}
              delay={d}
              stroke={md.color}
              fill={INK.panel}
            >
              <text
                x={md.x}
                y={md.y + 18}
                textAnchor="middle"
                fill={INK.text}
                fontSize="13.5"
                fontWeight="800"
              >
                {md.label}
              </text>
              <text
                x={md.x}
                y={md.y + 34}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {md.desc}
              </text>
            </Card>
            <md.icon
              x={md.x - 11}
              y={md.y - 32}
              width={22}
              height={22}
              color={md.color}
            />
          </g>
        );
      })}
      <Core x={hub.x} y={hub.y} r={60} delay={1.2}>
        <text
          x={hub.x}
          y={hub.y + 5}
          textAnchor="middle"
          fill={tone(80)}
          fontSize="14"
          fontWeight="900"
        >
          {en ? "ONE model" : "UN modelo"}
        </text>
      </Core>
      <FadeText
        x={hub.x}
        y={hub.y + 92}
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={1.6}
      >
        {en ? "understands everything" : "entiende todo"}
      </FadeText>
      <FadeText
        x="400"
        y="474"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "The GPT, Gemini and Claude families are already multimodal"
          : "Las familias GPT, Gemini y Claude ya son multimodales"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={70}
        y={74}
        w={660}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={124}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={
          en
            ? [
                {
                  icon: Brain,
                  text: "Models with billions of parameters",
                  color: tone(68),
                },
                {
                  icon: Globe,
                  text: "Trained on internet → general knowledge",
                  color: GREEN,
                },
                {
                  icon: Wrench,
                  text: "One model, many tasks (text, code, analysis)",
                  color: ORANGE,
                },
                {
                  icon: Building2,
                  text: "Foundation of current AI applications",
                  color: tone(68),
                },
                {
                  icon: Theater,
                  text: "Multimodal: text, image, audio, video, code",
                  color: PINK,
                },
                {
                  icon: Lightbulb,
                  text: "GPT, Claude, Gemini, Llama, Mistral, DeepSeek",
                  color: "hsl(45,85%,62%)",
                },
              ]
            : [
                {
                  icon: Brain,
                  text: "Modelos con miles de millones de parámetros",
                  color: tone(68),
                },
                {
                  icon: Globe,
                  text: "Entrenados con internet → conocimiento general",
                  color: GREEN,
                },
                {
                  icon: Wrench,
                  text: "Un modelo, muchas tareas (texto, código, análisis)",
                  color: ORANGE,
                },
                {
                  icon: Building2,
                  text: "Base de las aplicaciones de IA actuales",
                  color: tone(68),
                },
                {
                  icon: Theater,
                  text: "Multimodales: texto, imagen, audio, video, código",
                  color: PINK,
                },
                {
                  icon: Lightbulb,
                  text: "GPT, Claude, Gemini, Llama, Mistral, DeepSeek",
                  color: "hsl(45,85%,62%)",
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
