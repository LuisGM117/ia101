import { m } from "./kit/motion";
import {
  BarChart3,
  BookOpen,
  Brain,
  FileText,
  Frown,
  Globe,
  HelpCircle,
  Languages,
  Lightbulb,
  Link,
  Mail,
  MessageSquare,
  MessagesSquare,
  Mic,
  PenLine,
  RefreshCw,
  Rocket,
  ScrollText,
  Search,
  Smartphone,
  Smile,
  Tag,
  Type,
  Utensils,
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
  DrawPath,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
  wrapWords,
} from "./kit";

const GREEN = "hsl(150,55%,55%)";
const PURPLE = "hsl(280,55%,68%)";
const GOLD = "hsl(42,85%,60%)";
const RED = "hsl(0,65%,60%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnNLP() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={
        en
          ? "Natural Language Processing (NLP)"
          : "Procesamiento de Lenguaje Natural (NLP)"
      }
      subtitle={
        en
          ? "Teaching machines to read, understand, and generate human language"
          : "Enseñar a las máquinas a leer, comprender y generar lenguaje humano"
      }
      hue={220}
      sat={70}
      slides={[
        WhatSlide,
        TasksSlide,
        EvolutionSlide,
        TokenSlide,
        TransformerSlide,
        DailySlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What is NLP? A sentence goes in, meaning comes out ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const outs: {
    x: number;
    icon: LucideIcon;
    label: string;
    sub: string;
    color: string;
  }[] = en
    ? [
        {
          x: 190,
          icon: Smile,
          label: "Positive",
          sub: "Sentiment",
          color: GREEN,
        },
        {
          x: 400,
          icon: Utensils,
          label: "Restaurant",
          sub: "Topic",
          color: tone(65),
        },
        {
          x: 610,
          icon: Globe,
          label: "English",
          sub: "Language",
          color: PURPLE,
        },
      ]
    : [
        {
          x: 190,
          icon: Smile,
          label: "Positivo",
          sub: "Sentimiento",
          color: GREEN,
        },
        {
          x: 400,
          icon: Utensils,
          label: "Restaurante",
          sub: "Tema",
          color: tone(65),
        },
        { x: 610, icon: Globe, label: "Español", sub: "Idioma", color: PURPLE },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The bridge between human language and machine understanding"
            : "El puente entre el lenguaje humano y la comprensión de las máquinas"
        }
      >
        {en ? "What Is NLP?" : "¿Qué es NLP?"}
      </SlideTitle>
      <Card
        x={70}
        y={108}
        w={320}
        h={84}
        r={14}
        delay={0.1}
        stroke={tone(35)}
      />
      <Typewriter
        x="92"
        y="142"
        fill={INK.text}
        fontSize="16"
        fontStyle="italic"
        delay={0.3}
        speed={30}
        text={en ? '"The restaurant was' : '"El restaurante estaba'}
      />
      <Typewriter
        x="92"
        y="170"
        fill={INK.text}
        fontSize="16"
        fontStyle="italic"
        delay={1.1}
        speed={30}
        text={en ? 'absolutely amazing"' : 'absolutamente increíble"'}
      />

      <DrawLine
        x1={398}
        y1={150}
        x2={448}
        y2={150}
        stroke={tone(55)}
        strokeWidth="2.2"
        delay={1.8}
        duration={0.3}
      />
      <FlowDots
        path="M398,150 L448,150"
        count={2}
        dur={0.9}
        r={3}
        color={tone(70)}
        delay={2}
      />

      <Card
        x={456}
        y={104}
        w={170}
        h={92}
        r={16}
        delay={1.9}
        stroke={tone(50)}
        fill={tone(11)}
        glow
      >
        <text
          x="541"
          y="180"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "NLP Model" : "Modelo NLP"}
        </text>
      </Card>
      <Pulse scale={1.1} duration={1.6} delay={2.2}>
        <Brain x={523} y={120} width={36} height={36} color={tone(70)} />
      </Pulse>

      {outs.map((o, i) => {
        const d = 2.4 + i * 0.25;
        return (
          <g key={o.label}>
            <DrawLine
              x1={541}
              y1={196}
              x2={o.x}
              y2={268}
              stroke={tone(35)}
              strokeDasharray="4 3"
              delay={d}
              duration={0.4}
            />
            <FlowDots
              path={`M541,196 L${o.x},268`}
              count={1}
              dur={1.2}
              r={3}
              color={o.color}
              delay={d + 0.4}
            />
            <m.g
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 15,
                delay: d + 0.2,
              }}
            >
              <rect
                x={o.x - 90}
                y={270}
                width="180"
                height="62"
                rx="12"
                fill={INK.panelHi}
                stroke={o.color}
                strokeWidth="1.8"
              />
              <o.icon
                x={o.x - 70}
                y={283}
                width={20}
                height={20}
                color={o.color}
              />
              <text
                x={o.x + 12}
                y={299}
                textAnchor="middle"
                fill={INK.text}
                fontSize="14.5"
                fontWeight="800"
              >
                {o.label}
              </text>
              <text
                x={o.x}
                y={320}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12.5"
              >
                {o.sub}
              </text>
            </m.g>
          </g>
        );
      })}

      <Card x={110} y={380} w={580} h={52} r={12} delay={3.2} stroke={tone(28)}>
        <text
          x="400"
          y="411"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "NLP extracts structured meaning from unstructured text"
            : "NLP extrae significado estructurado de texto no estructurado"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. Core tasks ───────────── */

function TasksSlide() {
  const { en, tone, reduced } = useDeck();
  const icons: LucideIcon[] = [
    Smile,
    Languages,
    FileText,
    HelpCircle,
    Tag,
    MessagesSquare,
    PenLine,
    Link,
  ];
  const items = (
    en
      ? [
          { title: "Sentiment", desc: "Positive/negative?" },
          { title: "Translation", desc: "EN → ES → FR..." },
          { title: "Summarization", desc: "Condense long texts" },
          { title: "Q&A", desc: "Answer questions" },
          { title: "NER", desc: "Find names, places" },
          { title: "Chatbots", desc: "Dialogue systems" },
          { title: "Generation", desc: "Write new text" },
          { title: "Similarity", desc: "Compare meanings" },
        ]
      : [
          { title: "Sentimiento", desc: "¿Positivo/negativo?" },
          { title: "Traducción", desc: "ES → EN → FR..." },
          { title: "Resumen", desc: "Condensar textos" },
          { title: "Q&A", desc: "Responder preguntas" },
          { title: "NER", desc: "Nombres y lugares" },
          { title: "Chatbots", desc: "Sistemas de diálogo" },
          { title: "Generación", desc: "Escribir texto nuevo" },
          { title: "Similitud", desc: "Comparar significados" },
        ]
  ).map((it, i) => ({
    ...it,
    icon: icons[i],
    x: 112 + (i % 4) * 192,
    y: i < 4 ? 96 : 254,
  }));
  const c = tone(68);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The building blocks of language understanding"
            : "Los bloques de construcción de la comprensión del lenguaje"
        }
      >
        {en ? "Core NLP Tasks" : "Tareas Fundamentales de NLP"}
      </SlideTitle>
      {items.map((it, i) => {
        const d = 0.2 + i * 0.12;
        const iy = it.y + 44;
        return (
          <g key={it.title}>
            <Card
              x={it.x - 90}
              y={it.y}
              w={180}
              h={142}
              r={14}
              delay={d}
              stroke={tone(28)}
              fill={tone(7)}
            >
              <text
                x={it.x}
                y={it.y + 98}
                textAnchor="middle"
                fill={c}
                fontSize="14.5"
                fontWeight="800"
              >
                {it.title}
              </text>
              <text
                x={it.x}
                y={it.y + 120}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12.5"
              >
                {it.desc}
              </text>
            </Card>
            {/* Highlight ring that travels across the cards */}
            {!reduced && (
              <m.circle
                cx={it.x}
                cy={iy}
                r="26"
                fill="none"
                stroke={c}
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0], scale: [0.8, 1.15, 1.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 8 * 0.45 - 1.2 + 0.4,
                  delay: 1.4 + i * 0.45,
                }}
              />
            )}
            {i === 0 ? (
              <Reveal from="scale" spring delay={d + 0.15}>
                <circle
                  cx={it.x}
                  cy={iy}
                  r="22"
                  fill={INK.panelHi}
                  stroke={tone(40)}
                />
                <m.g
                  animate={reduced ? undefined : { opacity: [1, 1, 0, 0, 1] }}
                  transition={{
                    duration: 3,
                    times: [0, 0.45, 0.5, 0.95, 1],
                    repeat: Infinity,
                  }}
                >
                  <Smile
                    x={it.x - 13}
                    y={iy - 13}
                    width={26}
                    height={26}
                    color={GREEN}
                  />
                </m.g>
                <m.g
                  initial={{ opacity: 0 }}
                  animate={reduced ? undefined : { opacity: [0, 0, 1, 1, 0] }}
                  transition={{
                    duration: 3,
                    times: [0, 0.45, 0.5, 0.95, 1],
                    repeat: Infinity,
                  }}
                >
                  <Frown
                    x={it.x - 13}
                    y={iy - 13}
                    width={26}
                    height={26}
                    color={RED}
                  />
                </m.g>
              </Reveal>
            ) : (
              <IconBadge
                icon={it.icon}
                x={it.x}
                y={iy}
                size={44}
                color={c}
                delay={d + 0.15}
                ripple={false}
              />
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="448"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14.5"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "NLP is the foundation of chatbots, translators, and voice assistants"
          : "NLP es la base de chatbots, traductores y asistentes de voz"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Evolution: each era a taller bar ───────────── */

function EvolutionSlide() {
  const { en, tone } = useDeck();
  const eras: {
    era: string;
    period: string;
    desc: string;
    icon: LucideIcon;
    color: string;
    h: number;
  }[] = en
    ? [
        {
          era: "Rules",
          period: "1960–1990",
          desc: 'IF "not" → negate',
          icon: ScrollText,
          color: "hsl(0,0%,58%)",
          h: 96,
        },
        {
          era: "Statistics",
          period: "1990–2013",
          desc: "Word frequencies, n-grams",
          icon: BarChart3,
          color: "hsl(220,20%,62%)",
          h: 124,
        },
        {
          era: "Deep Learning",
          period: "2013–2017",
          desc: "Word2Vec, LSTMs, RNNs",
          icon: Brain,
          color: tone(58),
          h: 164,
        },
        {
          era: "Transformers",
          period: "2017–today",
          desc: "BERT, GPT, attention",
          icon: Zap,
          color: tone(68),
          h: 214,
        },
        {
          era: "LLMs",
          period: "2020+",
          desc: "GPT-4, Claude, LLaMA",
          icon: Rocket,
          color: GREEN,
          h: 256,
        },
      ]
    : [
        {
          era: "Reglas",
          period: "1960–1990",
          desc: 'IF "no" → negar',
          icon: ScrollText,
          color: "hsl(0,0%,58%)",
          h: 96,
        },
        {
          era: "Estadística",
          period: "1990–2013",
          desc: "Frecuencias, n-gramas",
          icon: BarChart3,
          color: "hsl(220,20%,62%)",
          h: 124,
        },
        {
          era: "Deep Learning",
          period: "2013–2017",
          desc: "Word2Vec, LSTMs, RNNs",
          icon: Brain,
          color: tone(58),
          h: 164,
        },
        {
          era: "Transformers",
          period: "2017–hoy",
          desc: "BERT, GPT, atención",
          icon: Zap,
          color: tone(68),
          h: 214,
        },
        {
          era: "LLMs",
          period: "2020+",
          desc: "GPT-4, Claude, LLaMA",
          icon: Rocket,
          color: GREEN,
          h: 256,
        },
      ];
  const base = 380;
  const xs = eras.map((_, i) => 120 + i * 140);
  const tops = eras.map((e) => base - e.h);
  return (
    <g>
      <SlideTitle>
        {en ? "The Evolution of NLP" : "La Evolución del NLP"}
      </SlideTitle>
      <DrawLine
        x1={40}
        y1={base}
        x2={760}
        y2={base}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {eras.map((e, i) => {
        const x = xs[i];
        const top = tops[i];
        const d = 0.3 + i * 0.3;
        return (
          <g key={e.era}>
            <m.rect
              x={x - 61}
              y={top}
              width="122"
              height={e.h}
              rx="10"
              fill={e.color}
              fillOpacity="0.22"
              stroke={e.color}
              style={{ transformOrigin: "50% 100%" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }}
            />
            <Reveal from="up" delay={d + 0.6}>
              <e.icon
                x={x - 11}
                y={top + 12}
                width={22}
                height={22}
                color={e.color}
              />
              <text
                x={x}
                y={top + 54}
                textAnchor="middle"
                fill={INK.text}
                fontSize="13"
                fontWeight="800"
              >
                {e.era}
              </text>
              <text
                x={x}
                y={top + 74}
                textAnchor="middle"
                fill={e.color}
                fontSize="12"
                fontWeight="600"
              >
                {e.period}
              </text>
            </Reveal>
            {wrapWords(e.desc, 16).map((line, j) => (
              <FadeText
                key={j}
                x={x}
                y={base + 22 + j * 16}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
                delay={d + 0.7}
              >
                {line}
              </FadeText>
            ))}
          </g>
        );
      })}
      {/* Rising trend across the bar tops */}
      <DrawPath
        d={`M${xs.map((x, i) => `${x},${tops[i] - 10}`).join(" L")}`}
        fill="none"
        stroke={tone(70)}
        strokeWidth="2"
        strokeDasharray="5 5"
        delay={2}
        duration={1.2}
      />
      <FadeText
        x="400"
        y="470"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14.5"
        fontWeight="800"
        delay={2.6}
      >
        {en
          ? "Transformers (2017) changed everything forever"
          : "Los Transformers (2017) lo cambiaron todo para siempre"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Tokenization: text → tokens → IDs → vectors ───────────── */

function TokenSlide() {
  const { en, tone } = useDeck();
  const tokens = en
    ? ["The", "cat", "sat", "on", "the", "mat"]
    : ["El", "gato", "se", "sent", "##ó", "en", "la", "alfombra"];
  const ids = en
    ? [464, 3797, 3332, 319, 262, 2603]
    : [1422, 9435, 384, 2116, 2634, 551, 425, 8912];
  const w = en ? 84 : 70;
  const step = en ? 100 : 80;
  const x0 = 400 - ((tokens.length - 1) * step) / 2;
  const label = (y: number, text: string, d: number) => (
    <Reveal from="down" delay={d}>
      <text
        x="400"
        y={y}
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
      >
        {"↓ " + text}
      </text>
    </Reveal>
  );
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Text must be broken into tokens before AI can process it"
            : "El texto debe dividirse en tokens antes de que la IA lo procese"
        }
      >
        {en ? "How Does Tokenization Work?" : "¿Cómo funciona la Tokenización?"}
      </SlideTitle>
      <Card
        x={100}
        y={98}
        w={600}
        h={44}
        r={10}
        delay={0.1}
        stroke={tone(35)}
      />
      <Typewriter
        x="400"
        y="126"
        textAnchor="middle"
        fill={INK.text}
        fontSize="15"
        fontFamily={MONO}
        delay={0.3}
        speed={30}
        text={
          en ? '"The cat sat on the mat"' : '"El gato se sentó en la alfombra"'
        }
      />

      {label(166, en ? "Tokenizer" : "Tokenizador", 1.3)}
      {tokens.map((t, i) => {
        const x = x0 + i * step;
        const d = 1.5 + i * 0.12;
        return (
          <m.g
            key={i}
            initial={{ opacity: 0, y: -40, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 14,
              delay: d,
            }}
          >
            <rect
              x={x - w / 2}
              y={178}
              width={w}
              height="34"
              rx="8"
              fill={tone(15)}
              stroke={tone(50)}
            />
            <text
              x={x}
              y={200}
              textAnchor="middle"
              fill={tone(76)}
              fontSize="13"
              fontFamily={MONO}
            >
              {t}
            </text>
          </m.g>
        );
      })}

      {label(242, en ? "Token IDs" : "IDs de Token", 2.6)}
      {ids.map((id, i) => {
        const x = x0 + i * step;
        const d = 2.8 + i * 0.12;
        return (
          <g key={i}>
            <Reveal from="scale" delay={d}>
              <rect
                x={x - w / 2}
                y={254}
                width={w}
                height="34"
                rx="8"
                fill="hsl(150,25%,12%)"
                stroke="hsl(150,50%,35%)"
              />
            </Reveal>
            <CountUp
              x={x}
              y={276}
              textAnchor="middle"
              fill={GREEN}
              fontSize="12.5"
              fontFamily={MONO}
              to={id}
              delay={d}
              duration={0.8}
            />
          </g>
        );
      })}

      {label(318, en ? "Embeddings (vectors)" : "Embeddings (vectores)", 3.8)}
      <Card
        x={140}
        y={330}
        w={520}
        h={38}
        r={8}
        delay={4}
        stroke={PURPLE}
        fill="hsl(280,25%,12%)"
      />
      <Typewriter
        x="378"
        y="354"
        textAnchor="middle"
        fill={PURPLE}
        fontSize="12.5"
        fontFamily={MONO}
        delay={4.1}
        speed={40}
        text="[0.23, -0.87, 0.45, ...768 dims...] →"
      />
      <Reveal from="scale" spring delay={5}>
        <Brain x={598} y={337} width={24} height={24} color={PURPLE} />
      </Reveal>

      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14"
        fontWeight="700"
        delay={5.2}
      >
        {en
          ? "Text → Tokens → IDs → Vectors → AI understands meaning"
          : "Texto → Tokens → IDs → Vectores → La IA comprende significado"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The Transformer revolution: serial vs all-at-once ───────────── */

function TransformerSlide() {
  const { en, tone, reduced } = useDeck();
  const p = en ? "w" : "p";
  const words = [1, 2, 3, 4, 5].map((k) => `${p}${k}`);
  const models = [
    {
      year: "2018",
      model: "BERT",
      sub: en ? "Bidirectional" : "Bidireccional",
      color: tone(62),
    },
    {
      year: "2018",
      model: "GPT-1",
      sub: en ? "Pre-training" : "Preentrenamiento",
      color: tone(58),
    },
    { year: "2020", model: "GPT-3", sub: "175B params", color: tone(66) },
    { year: "2023", model: "GPT-4", sub: "Multimodal", color: GREEN },
    {
      year: "2024",
      model: "Claude 3",
      sub: en ? "200K context" : "200K contexto",
      color: "hsl(150,60%,60%)",
    },
  ];
  const nodeX = (cx: number, k: number) => cx - 112 + k * 56;
  const blue = tone(65);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? '"Attention Is All You Need" (2017) — changed NLP forever'
            : '"Attention Is All You Need" (2017) — cambió el NLP para siempre'
        }
      >
        {en ? "The Transformer Revolution" : "La Revolución Transformer"}
      </SlideTitle>

      <Card
        x={40}
        y={94}
        w={350}
        h={160}
        r={14}
        delay={0.1}
        stroke="hsl(0,40%,35%)"
        fill="hsl(0,20%,8%)"
      >
        <text
          x="215"
          y="120"
          textAnchor="middle"
          fill={RED}
          fontSize="14.5"
          fontWeight="800"
        >
          {en ? "Before: RNNs / LSTMs" : "Antes: RNNs / LSTMs"}
        </text>
        <text
          x="215"
          y="142"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Process words one at a time (sequential)"
            : "Procesan palabras una a la vez (secuencial)"}
        </text>
        <text
          x="215"
          y="160"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Slow, forget long-range context"
            : "Lentas, olvidan contexto largo"}
        </text>
      </Card>
      {words.map((wd, k) => {
        const x = nodeX(215, k);
        return (
          <g key={wd}>
            {k < 4 && (
              <line
                x1={x + 15}
                y1={200}
                x2={x + 41}
                y2={200}
                stroke={INK.dim}
                strokeWidth="2"
              />
            )}
            <m.circle
              cx={x}
              cy={200}
              r="15"
              fill={INK.panelHi}
              stroke={RED}
              strokeWidth="1.5"
              initial={{ opacity: 0.25 }}
              animate={
                reduced ? { opacity: 1 } : { opacity: [0.25, 1, 0.55, 0.25] }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 3.5,
                      times: [0, 0.12 + k * 0.15, 0.5 + k * 0.08, 1],
                      repeat: Infinity,
                      delay: 0.6,
                    }
              }
            />
            <text
              x={x}
              y={204}
              textAnchor="middle"
              fill={INK.text}
              fontSize="12"
              fontFamily={MONO}
            >
              {wd}
            </text>
          </g>
        );
      })}
      <FadeText
        x="215"
        y="240"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={0.8}
      >
        (serial)
      </FadeText>

      <Card
        x={410}
        y={94}
        w={350}
        h={160}
        r={14}
        delay={0.2}
        stroke={blue}
        fill={tone(8)}
        glow
      >
        <text
          x="585"
          y="120"
          textAnchor="middle"
          fill={blue}
          fontSize="14.5"
          fontWeight="800"
        >
          {en ? "After: Transformers" : "Después: Transformers"}
        </text>
        <text
          x="585"
          y="142"
          textAnchor="middle"
          fill={INK.text}
          fontSize="12.5"
        >
          {en
            ? "Process ALL words at once (parallel)"
            : "Procesan TODAS a la vez (paralelo)"}
        </text>
        <text
          x="585"
          y="160"
          textAnchor="middle"
          fill={INK.text}
          fontSize="12.5"
        >
          {en
            ? "Fast, understand long-range context"
            : "Rápidas, captan contexto largo"}
        </text>
      </Card>
      {words.flatMap((_, a) =>
        words.slice(a + 1).map((__, bi) => {
          const b = a + 1 + bi;
          const x1 = nodeX(585, a);
          const x2 = nodeX(585, b);
          const mid = (x1 + x2) / 2;
          const lift = 8 + (b - a) * 7;
          return (
            <m.path
              key={`${a}-${b}`}
              d={`M${x1},${186} Q${mid},${186 - lift} ${x2},${186}`}
              fill="none"
              stroke={blue}
              strokeWidth="1.3"
              initial={{ opacity: 0 }}
              animate={
                reduced ? { opacity: 0.6 } : { opacity: [0.15, 0.9, 0.15] }
              }
              transition={
                reduced
                  ? { delay: 0.8 }
                  : {
                      duration: 1.6,
                      repeat: Infinity,
                      delay: 0.8 + ((a + b) % 3) * 0.2,
                    }
              }
            />
          );
        }),
      )}
      {words.map((wd, k) => {
        const x = nodeX(585, k);
        return (
          <g key={wd}>
            <Pulse scale={1.08} duration={1.6}>
              <circle
                cx={x}
                cy={200}
                r="15"
                fill={tone(16)}
                stroke={blue}
                strokeWidth="1.5"
              />
            </Pulse>
            <text
              x={x}
              y={204}
              textAnchor="middle"
              fill={INK.text}
              fontSize="12"
              fontFamily={MONO}
            >
              {wd}
            </text>
          </g>
        );
      })}
      <FadeText
        x="585"
        y="240"
        textAnchor="middle"
        fill={blue}
        fontSize="12"
        delay={0.9}
      >
        {en ? "(parallel)" : "(paralelo)"}
      </FadeText>

      <FadeText
        x="400"
        y="288"
        textAnchor="middle"
        fill={blue}
        fontSize="14.5"
        fontWeight="800"
        delay={1.2}
      >
        {en
          ? "Models born from Transformers:"
          : "Modelos nacidos de los Transformers:"}
      </FadeText>
      {models.map((md, i) => {
        const x = 104 + i * 148;
        const d = 1.4 + i * 0.2;
        return (
          <m.g
            key={md.model}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 15,
              delay: d,
            }}
          >
            <rect
              x={x - 68}
              y={302}
              width="136"
              height="76"
              rx="10"
              fill={INK.panel}
              stroke={md.color}
            />
            <text
              x={x}
              y={322}
              textAnchor="middle"
              fill={md.color}
              fontSize="12.5"
              fontWeight="800"
            >
              {md.year}
            </text>
            <text
              x={x}
              y={344}
              textAnchor="middle"
              fill={INK.text}
              fontSize="14"
              fontWeight="900"
            >
              {md.model}
            </text>
            <text
              x={x}
              y={364}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
            >
              {md.sub}
            </text>
          </m.g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={blue}
        fontSize="14"
        fontWeight="700"
        delay={2.6}
      >
        {en
          ? "Self-attention: every word 'looks at' every other word"
          : "Self-attention: cada palabra 'mira' a todas las demás"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. NLP in daily life ───────────── */

function DailySlide() {
  const { en, tone } = useDeck();
  const apps: { icon: LucideIcon; app: string; task: string; users: string }[] =
    en
      ? [
          {
            icon: MessageSquare,
            app: "ChatGPT / Claude",
            task: "Text generation, Q&A, coding",
            users: "200M+",
          },
          {
            icon: Languages,
            app: "Google Translate",
            task: "Translation between 130+ languages",
            users: "500M+",
          },
          {
            icon: Search,
            app: "Google Search",
            task: "Understanding search intent",
            users: "8.5B/day",
          },
          {
            icon: Mail,
            app: "Gmail",
            task: "Spam filtering, smart replies",
            users: "1.8B",
          },
          {
            icon: Mic,
            app: "Siri / Alexa",
            task: "Speech-to-text + intent recognition",
            users: "500M+",
          },
          {
            icon: Smartphone,
            app: "Autocomplete",
            task: "Next word prediction on keyboard",
            users: "3B+",
          },
        ]
      : [
          {
            icon: MessageSquare,
            app: "ChatGPT / Claude",
            task: "Generación de texto, Q&A, código",
            users: "200M+",
          },
          {
            icon: Languages,
            app: "Google Translate",
            task: "Traducción entre 130+ idiomas",
            users: "500M+",
          },
          {
            icon: Search,
            app: "Google Search",
            task: "Comprensión de intención de búsqueda",
            users: "8,500M/día",
          },
          {
            icon: Mail,
            app: "Gmail",
            task: "Filtro spam, respuestas inteligentes",
            users: "1,800M",
          },
          {
            icon: Mic,
            app: "Siri / Alexa",
            task: "Voz-a-texto + reconocimiento de intención",
            users: "500M+",
          },
          {
            icon: Smartphone,
            app: "Autocompletar",
            task: "Predicción de siguiente palabra",
            users: "3,000M+",
          },
        ];
  const c = tone(66);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "You interact with NLP dozens of times every day"
            : "Interactúas con NLP decenas de veces cada día"
        }
      >
        {en ? "NLP in Your Daily Life" : "NLP en tu Vida Diaria"}
      </SlideTitle>
      {apps.map((a, i) => {
        const y = 94 + i * 56;
        const d = 0.2 + i * 0.17;
        return (
          <g key={a.app}>
            <Card
              x={40}
              y={y}
              w={720}
              h={46}
              r={10}
              delay={d}
              stroke={INK.stroke}
              fill={i % 2 === 0 ? tone(8) : INK.panel}
            />
            <IconBadge
              icon={a.icon}
              x={70}
              y={y + 23}
              size={32}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="98"
              y={y + 28}
              fill={c}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.15}
            >
              {a.app}
            </FadeText>
            <FadeText
              x="270"
              y={y + 28}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {a.task}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 0.4,
              }}
            >
              <rect
                x="650"
                y={y + 10}
                width="96"
                height="26"
                rx="13"
                fill="hsl(150,30%,12%)"
                stroke={GREEN}
              />
              <text
                x="698"
                y={y + 28}
                textAnchor="middle"
                fill={GREEN}
                fontSize="12.5"
                fontWeight="800"
              >
                {a.users}
              </text>
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={c}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "NLP is the most impactful AI technology for end users"
          : "NLP es la tecnología de IA más impactante para usuarios finales"}
      </FadeText>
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
                  icon: BookOpen,
                  text: "NLP = teaching machines to understand human language",
                  color: c,
                },
                {
                  icon: Type,
                  text: "Text → Tokens → IDs → Embeddings → Understanding",
                  color: PURPLE,
                },
                {
                  icon: RefreshCw,
                  text: "Evolved: Rules → Statistics → DL → Transformers",
                  color: c,
                },
                {
                  icon: Zap,
                  text: "Transformers (2017) enabled parallel processing + attention",
                  color: GOLD,
                },
                {
                  icon: Rocket,
                  text: "GPT, BERT, Claude — all born from Transformers",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Powers ChatGPT, Google Translate, Siri, and more",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: BookOpen,
                  text: "NLP = enseñar a máquinas a entender lenguaje humano",
                  color: c,
                },
                {
                  icon: Type,
                  text: "Texto → Tokens → IDs → Embeddings → Comprensión",
                  color: PURPLE,
                },
                {
                  icon: RefreshCw,
                  text: "Evolucionó: Reglas → Estadística → DL → Transformers",
                  color: c,
                },
                {
                  icon: Zap,
                  text: "Transformers (2017) habilitaron procesamiento paralelo",
                  color: GOLD,
                },
                {
                  icon: Rocket,
                  text: "GPT, BERT, Claude — todos nacieron de los Transformers",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Potencia ChatGPT, Google Translate, Siri y más",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
