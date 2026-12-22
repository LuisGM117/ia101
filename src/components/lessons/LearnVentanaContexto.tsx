import { useId } from "react";
import { m } from "./kit/motion";
import {
  AlertTriangle,
  AppWindow,
  BookOpen,
  Brain,
  Coins,
  Database,
  Dna,
  EyeOff,
  File,
  FileText,
  Gauge,
  Landmark,
  Library,
  Lightbulb,
  Microscope,
  RefreshCw,
  Ruler,
  Scissors,
  Snail,
  StickyNote,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  DrawPath,
  FadeText,
  FlowDots,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,62%,60%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnVentanaContexto() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Context Window" : "Ventana de Contexto"}
      subtitle={
        en
          ? "The limit of how much the AI can remember"
          : "El límite de cuánto puede recordar la IA"
      }
      hue={200}
      sat={70}
      slides={[
        WhatSlide,
        SizesSlide,
        FitsSlide,
        MiddleSlide,
        BiggerSlide,
        ExtendSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. The window fills: prompt + history, then the response ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  return (
    <g>
      <SlideTitle>
        {en ? "What is the Context Window?" : "¿Qué es la Ventana de Contexto?"}
      </SlideTitle>
      <rect
        x="80"
        y="86"
        width="600"
        height="62"
        rx="10"
        fill={INK.panel}
        stroke={tone(45)}
        strokeWidth="1.5"
      />
      <GrowBar
        x={86}
        y={92}
        w={400}
        h={50}
        r={8}
        fill={tone(18)}
        delay={0.3}
        duration={1.2}
      />
      <FadeText
        x="286"
        y="122"
        textAnchor="middle"
        fill={tone(70)}
        fontSize="13.5"
        fontWeight="800"
        delay={1}
      >
        {"Prompt + " + (en ? "History" : "Historial")}
      </FadeText>
      <GrowBar
        x={492}
        y={92}
        w={182}
        h={50}
        r={8}
        fill="hsl(140,45%,16%)"
        delay={1.5}
        duration={0.9}
      />
      <FadeText
        x="583"
        y="122"
        textAnchor="middle"
        fill={GREEN}
        fontSize="13.5"
        fontWeight="800"
        delay={2}
      >
        {en ? "Response" : "Respuesta"}
      </FadeText>
      <Reveal from="scale" delay={0.1}>
        {/* Corner badge: an opaque disc so the window's outline doesn't run through the icon */}
        <circle cx={80} cy={86} r={16} fill={INK.bg} stroke={tone(45)} strokeWidth="1.5" />
        <AppWindow x={70} y={76} width={20} height={20} color={tone(70)} />
      </Reveal>
      {/* Tokens beyond the edge: invisible to the model */}
      {[0, 1].map((k) => (
        <m.rect
          key={k}
          x={694 + k * 36}
          y={100}
          width="30"
          height="34"
          rx="6"
          fill="none"
          stroke={INK.dim}
          strokeDasharray="4 3"
          initial={{ opacity: 0 }}
          animate={reduced ? { opacity: 0.6 } : { opacity: [0.2, 0.7, 0.2] }}
          transition={
            reduced
              ? { delay: 2.4 }
              : { duration: 2, repeat: Infinity, delay: 2.4 + k * 0.3 }
          }
        />
      ))}
      <Reveal from="up" delay={2.6}>
        <EyeOff x={717} y={152} width={18} height={18} color={RED} />
      </Reveal>
      <ConceptList
        x={110}
        y={208}
        dy={48}
        delay={2.4}
        fontSize={14.5}
        items={[
          {
            icon: AppWindow,
            text: en
              ? "Maximum number of processable tokens"
              : "Cantidad máxima de tokens procesables",
            color: tone(66),
          },
          {
            icon: Ruler,
            text: en
              ? "The AI's 'working memory'"
              : "La 'memoria de trabajo' de la IA",
            color: PURPLE,
          },
          {
            icon: BookOpen,
            text: en
              ? "Includes ALL: prompt + history + response"
              : "Incluye TODO: prompt + historial + respuesta",
            color: GREEN,
          },
          {
            icon: Scissors,
            text: en
              ? "If exceeded → it gets cut or rejected"
              : "Si se excede → se recorta o se rechaza",
            color: GOLD,
          },
          {
            icon: EyeOff,
            text: en
              ? "Whatever is left out, the model can't see"
              : "Lo que queda fuera, el modelo no lo ve",
            color: RED,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Window sizes race ───────────── */

function SizesSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { model: "GPT-3.5", year: "2022", tokens: "4K", words: "~3,000", w: 3 },
    { model: "GPT-4 Turbo", year: "2023", tokens: "128K", words: "~96,000", w: 27 },
    { model: "Gemini 1.5 Pro", year: "2024", tokens: "2M", words: "~1.5M", w: 424 },
    { model: "Claude Opus 5.6", year: "2026", tokens: "1M", words: "~555,000", w: 212 },
    { model: "GPT-6.3 Astra", year: "2026", tokens: "1.05M", words: "~790,000", w: 223 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Window Sizes" : "Tamaños de Ventana"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 82 + i * 70;
        const d = 0.2 + i * 0.25;
        const big = i === 2;
        return (
          <g key={r.model}>
            <FadeText
              x="50"
              y={y + 22}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="700"
              delay={d}
            >
              {r.model}
            </FadeText>
            <FadeText
              x="50"
              y={y + 42}
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.05}
            >
              {`${r.year} · ${r.words} ${en ? "words" : "palabras"}`}
            </FadeText>
            <rect
              x="250"
              y={y + 12}
              width="490"
              height="30"
              rx="7"
              fill={INK.panel}
            />
            <GrowBar
              x={250}
              y={y + 12}
              w={r.w}
              h={30}
              r={7}
              fill={tone(38 + r.w / 16, 0.85)}
              delay={d + 0.2}
              duration={big ? 1.8 : 0.9}
            />
            <Reveal from="scale" delay={d + (big ? 1.9 : 1)}>
              <text
                x={260 + r.w}
                y={y + 32}
                fill={tone(72)}
                fontSize="14"
                fontWeight="900"
              >
                {r.tokens}
              </text>
            </Reveal>
            {big && (
              <Pulse scale={1.06} duration={1.6} delay={2.4}>
                <rect
                  x="250"
                  y={y + 12}
                  width={r.w}
                  height="30"
                  rx="7"
                  fill="none"
                  stroke={tone(70)}
                  strokeWidth="1.5"
                />
              </Pulse>
            )}
          </g>
        );
      })}
      <Reveal from="up" delay={2.4}>
        <TrendingUp x={150} y={437} width={20} height={20} color={GREEN} />
        <text x="412" y="452" textAnchor="middle" fill={INK.body} fontSize="14">
          {en
            ? "In 2026 the usual size is ~1M tokens · Data: Dec 2026"
            : "En 2026 lo habitual es ~1M de tokens · Datos: dic 2026"}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. What fits: the pile of pages grows ───────────── */

function FitsSlide() {
  const { en, tone } = useDeck();
  const rows: {
    tokens: string;
    icon: LucideIcon;
    text: string;
    pages: number;
  }[] = [
    {
      tokens: "4K",
      icon: File,
      text: en ? "~10 pages of text" : "~10 páginas de texto",
      pages: 1,
    },
    {
      tokens: "32K",
      icon: StickyNote,
      text: en ? "A long essay or article" : "Un ensayo largo o artículo",
      pages: 2,
    },
    {
      tokens: "128K",
      icon: BookOpen,
      text: en ? "A short book (~300 pages)" : "Un libro corto (~300 páginas)",
      pages: 4,
    },
    {
      tokens: "200K",
      icon: Library,
      text: en ? "A complete novel" : "Una novela completa",
      pages: 6,
    },
    {
      tokens: "2M",
      icon: Landmark,
      text: en
        ? "~15 books or an entire codebase"
        : "~15 libros o un codebase entero",
      pages: 10,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "What Fits in Each Window?" : "¿Qué cabe en cada ventana?"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.tokens}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={tone(25)}
            />
            <rect
              x="54"
              y={y + 10}
              width="84"
              height="36"
              rx="8"
              fill={tone(10)}
              stroke={tone(40)}
            />
            <FadeText
              x="96"
              y={y + 33}
              textAnchor="middle"
              fill={tone(70)}
              fontSize="14"
              fontWeight="900"
              delay={d + 0.1}
            >
              {r.tokens}
            </FadeText>
            <IconBadge
              icon={r.icon}
              x={172}
              y={y + 28}
              size={32}
              color={tone(66)}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x="200"
              y={y + 33}
              fill={INK.text}
              fontSize="14.5"
              delay={d + 0.2}
            >
              {r.text}
            </FadeText>
            {Array.from({ length: r.pages }).map((_, k) => (
              <m.g
                key={k}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                  delay: d + 0.4 + k * 0.08,
                }}
              >
                <rect
                  x={500 + k * 23}
                  y={y + 13}
                  width="18"
                  height="30"
                  rx="3"
                  fill={k % 2 ? tone(22) : tone(28)}
                  stroke={tone(55)}
                  strokeWidth="0.8"
                />
                <line
                  x1={504 + k * 23}
                  y1={y + 21}
                  x2={514 + k * 23}
                  y2={y + 21}
                  stroke={tone(65)}
                  strokeWidth="1"
                />
                <line
                  x1={504 + k * 23}
                  y1={y + 27}
                  x2={514 + k * 23}
                  y2={y + 27}
                  stroke={tone(65)}
                  strokeWidth="1"
                />
              </m.g>
            ))}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 3. Lost in the middle: a U-shaped attention curve ───────────── */

function MiddleSlide() {
  const { en, tone, reduced } = useDeck();
  const curve = "M150,140 C260,140 300,236 400,236 C500,236 540,140 650,140";
  return (
    <g>
      <SlideTitle>
        {en ? "Lost in the Middle" : "Perdido en el Medio"}
      </SlideTitle>
      <Card
        x={80}
        y={78}
        w={640}
        h={220}
        r={12}
        delay={0.1}
        stroke={INK.stroke}
      />
      <FadeText
        x="104"
        y="106"
        fill={tone(70)}
        fontSize="13"
        fontWeight="800"
        delay={0.3}
      >
        {en ? "Attention Level" : "Nivel de Atención"}
      </FadeText>
      {/* The forgotten middle zone */}
      <m.rect
        x={300}
        y={118}
        width="200"
        height="132"
        rx="10"
        fill={RED}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.08 } : { opacity: [0.04, 0.16, 0.04] }}
        transition={
          reduced
            ? { delay: 1.6 }
            : { duration: 2.2, repeat: Infinity, delay: 1.6 }
        }
      />
      <DrawPath
        d={curve}
        stroke={tone(66)}
        strokeWidth="3"
        delay={0.5}
        duration={1.3}
      />
      <FlowDots
        path={curve}
        count={1}
        dur={3}
        r={5}
        color={tone(80)}
        delay={1.8}
      />
      {/* A document strip under the curve */}
      {Array.from({ length: 11 }).map((_, k) => {
        const mid = k >= 4 && k <= 6;
        return (
          <m.rect
            key={k}
            x={146 + k * 46}
            y={256}
            width="40"
            height="8"
            rx="3"
            fill={mid ? RED : GREEN}
            initial={{ opacity: 0 }}
            animate={{ opacity: mid ? 0.4 : 0.85 }}
            transition={{ delay: 1.2 + k * 0.05 }}
          />
        );
      })}
      <FadeText
        x="150"
        y="286"
        fill={GREEN}
        fontSize="12.5"
        fontWeight="700"
        delay={1.6}
      >
        {(en ? "Start" : "Inicio") + " ↑"}
      </FadeText>
      <FadeText
        x="400"
        y="286"
        textAnchor="middle"
        fill={RED}
        fontSize="12.5"
        fontWeight="700"
        delay={1.7}
      >
        {"↓ " + (en ? "Middle" : "Medio")}
      </FadeText>
      <FadeText
        x="650"
        y="286"
        textAnchor="end"
        fill={GREEN}
        fontSize="12.5"
        fontWeight="700"
        delay={1.8}
      >
        {(en ? "End" : "Final") + " ↑"}
      </FadeText>
      <ConceptList
        x={110}
        y={338}
        dy={44}
        delay={2}
        fontSize={14.5}
        items={[
          {
            icon: AlertTriangle,
            text: en
              ? "Information in the middle can be lost"
              : "Información en el medio se puede perder",
            color: RED,
          },
          {
            icon: Microscope,
            text: en
              ? "Empirically demonstrated (2023)"
              : "Demostrado empíricamente (2023)",
            color: PURPLE,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Tip: put important info at start or end"
              : "Tip: pon lo importante al inicio o final",
            color: GOLD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Bigger ≠ better: the window grows, cost rises, quality drops ───────────── */

function BiggerSlide() {
  const { en, tone, reduced } = useDeck();
  const loop = {
    duration: 4,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const,
    delay: 1.4,
  };
  return (
    <g>
      <SlideTitle>
        {en ? "Bigger ≠ Always Better" : "Más grande ≠ Siempre mejor"}
      </SlideTitle>
      <ConceptList
        x={60}
        y={104}
        dy={56}
        delay={0.3}
        fontSize={14}
        items={[
          {
            icon: Coins,
            text: en
              ? "More tokens = more cost per request"
              : "Más tokens = más costo por request",
            color: GOLD,
          },
          {
            icon: Snail,
            text: en
              ? "Large windows are slower"
              : "Ventanas grandes son más lentas",
            color: tone(66),
          },
          {
            icon: TrendingDown,
            text: en
              ? "Quality degrades with very long texts"
              : "La calidad decae con textos muy largos",
            color: RED,
          },
          {
            icon: Brain,
            text: en
              ? "Lost in the Middle worsens with more tokens"
              : "Lost in the Middle empeora con más tokens",
            color: PURPLE,
          },
          {
            icon: Zap,
            text: en
              ? "Sometimes RAG is better than a huge window"
              : "A veces es mejor RAG que ventana enorme",
            color: GOLD,
          },
          {
            icon: Target,
            text: en
              ? "The sweet spot depends on the use case"
              : "El sweet spot depende del caso de uso",
            color: GREEN,
          },
        ]}
      />
      <Card
        x={560}
        y={84}
        w={200}
        h={340}
        r={16}
        delay={0.5}
        stroke={tone(35)}
        fill={tone(7)}
      />
      {/* The window inflating */}
      <m.rect
        x={600}
        y={104}
        width="120"
        height="80"
        rx="8"
        fill={tone(16)}
        stroke={tone(60)}
        strokeWidth="1.5"
        style={{ transformOrigin: "50% 50%" }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={
          reduced ? { scale: 1, opacity: 1 } : { scale: [0.4, 1], opacity: 1 }
        }
        transition={
          reduced ? { delay: 1 } : { scale: loop, opacity: { delay: 1 } }
        }
      />
      <AppWindow x={648} y={132} width={24} height={24} color={tone(72)} />
      {/* Cost goes up, quality goes down */}
      {[
        { x: 610, icon: Coins, color: GOLD, up: true },
        { x: 680, icon: Gauge, color: RED, up: false },
      ].map((b) => (
        <g key={b.x}>
          <rect
            x={b.x}
            y={210}
            width="30"
            height="150"
            rx="6"
            fill={INK.panelHi}
          />
          <m.rect
            x={b.x}
            width="30"
            rx="6"
            fill={b.color}
            initial={{ y: 330, height: 30 }}
            animate={
              reduced
                ? { y: b.up ? 230 : 320, height: b.up ? 130 : 40 }
                : b.up
                  ? { y: [330, 220], height: [30, 140] }
                  : { y: [220, 330], height: [140, 30] }
            }
            transition={reduced ? { delay: 1 } : loop}
          />
          <b.icon x={b.x + 4} y={372} width={22} height={22} color={b.color} />
        </g>
      ))}
    </g>
  );
}

/* ───────────── 5. Extending context, each technique with a mini demo ───────────── */

function ExtendSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const rows: { icon: LucideIcon; label: string; desc: string }[] = [
    {
      icon: RefreshCw,
      label: "RAG",
      desc: en
        ? "Only send relevant chunks"
        : "Solo enviar fragmentos relevantes",
    },
    {
      icon: FileText,
      label: en ? "Summarization" : "Resumen",
      desc: en ? "Summarize old history" : "Resumir historial viejo",
    },
    {
      icon: Dna,
      label: "RoPE Scaling",
      desc: en
        ? "Extend window without retraining"
        : "Extender ventana sin re-entrenar",
    },
    {
      icon: AppWindow,
      label: en ? "Sliding Window" : "Ventana Deslizante",
      desc: en
        ? "Only last N tokens in full attention"
        : "Solo los últimos N tokens en atención completa",
    },
    {
      icon: Database,
      label: en ? "Memory Systems" : "Sistemas de Memoria",
      desc: en
        ? "External databases as memory"
        : "Bases de datos externas como memoria",
    },
  ];
  const loop = (delay: number, duration = 3) =>
    reduced
      ? { delay }
      : {
          duration,
          repeat: Infinity,
          repeatType: "reverse" as const,
          ease: "easeInOut" as const,
          delay,
        };
  const clip = useId();
  return (
    <g>
      <SlideTitle>
        {en ? "Extending Context" : "Extender el Contexto"}
      </SlideTitle>
      <defs>
        <clipPath id={clip}>
          <rect x="582" y="229" width="160" height="40" />
        </clipPath>
      </defs>
      {rows.map((r, i) => {
        const y = 76 + i * 72;
        const d = 0.2 + i * 0.2;
        const cy = y + 29;
        return (
          <g key={r.label}>
            <Card
              x={40}
              y={y}
              w={720}
              h={58}
              r={12}
              delay={d}
              stroke={tone(25)}
            />
            <IconBadge
              icon={r.icon}
              x={72}
              y={cy}
              size={32}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="102"
              y={y + 24}
              fill={c}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.label}
            </FadeText>
            <FadeText
              x="102"
              y={y + 44}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 &&
                // Six chunks; only the relevant two light up and get sent
                [0, 1, 2, 3, 4, 5].map((k) => {
                  const hit = k === 1 || k === 4;
                  return (
                    <m.rect
                      key={k}
                      x={580 + k * 27}
                      y={cy - 10}
                      width="22"
                      height="20"
                      rx="4"
                      fill={hit ? GREEN : INK.panelHi}
                      initial={{ opacity: 0.4, y: 0 }}
                      animate={
                        hit && !reduced
                          ? { opacity: [0.4, 1], y: [0, -6] }
                          : { opacity: hit ? 1 : 0.5 }
                      }
                      transition={loop(d + 0.5, 1.4)}
                    />
                  );
                })}
              {i === 1 && (
                // Many lines collapse into one short line
                <g>
                  {[0, 1, 2].map((k) => (
                    <m.rect
                      key={k}
                      x={590}
                      y={cy - 14 + k * 11}
                      height="6"
                      rx="3"
                      fill={c}
                      initial={{ width: 140, opacity: 1 }}
                      animate={
                        reduced
                          ? { width: 60, opacity: k ? 0 : 1 }
                          : { width: [140, 60], opacity: k ? [1, 0] : [1, 1] }
                      }
                      transition={loop(d + 0.5)}
                    />
                  ))}
                </g>
              )}
              {i === 2 && (
                // A positional wave stretches out
                <m.path
                  fill="none"
                  stroke={c}
                  strokeWidth="2"
                  initial={{
                    d: `M585,${cy} Q597,${cy - 14} 609,${cy} T633,${cy} T657,${cy} T681,${cy} T705,${cy} T729,${cy}`,
                  }}
                  animate={
                    reduced
                      ? {}
                      : {
                          d: [
                            `M585,${cy} Q597,${cy - 14} 609,${cy} T633,${cy} T657,${cy} T681,${cy} T705,${cy} T729,${cy}`,
                            `M585,${cy} Q609,${cy - 14} 633,${cy} T681,${cy} T729,${cy} T777,${cy} T825,${cy} T873,${cy}`,
                          ],
                        }
                  }
                  transition={loop(d + 0.5)}
                  clipPath={`url(#${clip})`}
                />
              )}
              {i === 3 && (
                <g>
                  {Array.from({ length: 8 }).map((_, k) => (
                    <rect
                      key={k}
                      x={588 + k * 19}
                      y={cy - 8}
                      width="15"
                      height="16"
                      rx="3"
                      fill={INK.panelHi}
                    />
                  ))}
                  <m.rect
                    x={586}
                    y={cy - 11}
                    width="76"
                    height="22"
                    rx="5"
                    fill={tone(40, 0.35)}
                    stroke={c}
                    strokeWidth="1.5"
                    initial={{ x: 0 }}
                    animate={reduced ? { x: 76 } : { x: [0, 76] }}
                    transition={loop(d + 0.5)}
                  />
                </g>
              )}
              {i === 4 && (
                <g>
                  <Database
                    x={588}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={PURPLE}
                  />
                  <AppWindow
                    x={712}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={c}
                  />
                  <FlowDots
                    path={`M618,${cy - 4} L706,${cy - 4}`}
                    count={2}
                    dur={1.4}
                    r={3}
                    color={PURPLE}
                    delay={d + 0.5}
                  />
                  <FlowDots
                    path={`M706,${cy + 5} L618,${cy + 5}`}
                    count={2}
                    dur={1.4}
                    r={3}
                    color={c}
                    delay={d + 1.2}
                  />
                </g>
              )}
            </m.g>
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
        fontSize={15}
        items={[
          {
            icon: AppWindow,
            text: en
              ? "Token processing limit at once"
              : "Límite de tokens procesables a la vez",
            color: c,
          },
          {
            icon: Ruler,
            text: en
              ? "From 4K tokens (2022) to ~1M as the usual size (2026)"
              : "De 4K tokens (2022) a ~1M como tamaño habitual (2026)",
            color: PURPLE,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Lost in the Middle: U-shaped attention"
              : "Lost in the Middle: atención en U",
            color: RED,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Key info at start or end of prompt"
              : "Info clave al inicio o final del prompt",
            color: GOLD,
          },
          {
            icon: Coins,
            text: en
              ? "Bigger = slower and more expensive"
              : "Más grande = más lento y caro",
            color: GOLD,
          },
          {
            icon: RefreshCw,
            text: en
              ? "RAG is often better than a huge window"
              : "RAG es a menudo mejor que ventana enorme",
            color: GREEN,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
