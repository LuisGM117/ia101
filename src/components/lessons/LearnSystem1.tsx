import { m } from "./kit/motion";
import {
  AlertTriangle,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Coins,
  Dices,
  FileText,
  Gauge,
  Globe,
  Lightbulb,
  MessageSquare,
  Rabbit,
  RefreshCw,
  Target,
  User,
  VenetianMask,
  XCircle,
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
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const BLUE = "hsl(200,65%,62%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnSystem1() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={`System 1 (${en ? "Fast Thinking" : "Pensamiento Rápido"})`}
      subtitle={
        en
          ? "Models that respond by statistical intuition"
          : "Modelos que responden por intuición estadística"
      }
      hue={45}
      sat={90}
      slides={[
        WhatSlide,
        HowSlide,
        StrengthsSlide,
        WeakSlide,
        HallucinationSlide,
        WhenSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A lightning strike: instant response ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Daniel Kahneman: Thinking, Fast and Slow"
            : "Daniel Kahneman: Pensar, Rápido y Lento"
        }
      >
        {en ? "What is System 1?" : "¿Qué es System 1?"}
      </SlideTitle>
      {/* Speed lines */}
      {[0, 1, 2, 3, 4].map((k) => (
        <m.line
          key={k}
          x1={0}
          y1={112 + k * 18}
          x2={60 + (k % 2) * 30}
          y2={112 + k * 18}
          stroke={c}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ x: 520, opacity: 0 }}
          animate={
            reduced ? { opacity: 0 } : { x: [520, 230], opacity: [0, 0.7, 0] }
          }
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 0.6,
            delay: 0.5 + k * 0.12,
            ease: "easeOut",
          }}
        />
      ))}
      <m.circle
        cx={400}
        cy={150}
        r={56}
        fill={c}
        initial={{ opacity: 0 }}
        animate={
          reduced ? { opacity: 0.12 } : { opacity: [0, 0.35, 0.05, 0.25, 0] }
        }
        transition={
          reduced
            ? { delay: 0.3 }
            : { duration: 1.4, repeat: Infinity, repeatDelay: 0.8, delay: 0.3 }
        }
      />
      <m.g
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 10, delay: 0.2 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <Zap
          x={366}
          y={116}
          width={68}
          height={68}
          color={c}
          fill={tone(40, 0.5)}
        />
      </m.g>
      <FadeText
        x="400"
        y="228"
        textAnchor="middle"
        fill={c}
        fontSize="19"
        fontWeight="900"
        letterSpacing="1"
        delay={0.6}
      >
        {en ? "INSTANT RESPONSE" : "RESPUESTA INSTANTÁNEA"}
      </FadeText>
      <ConceptList
        x={130}
        y={282}
        dy={45}
        delay={0.9}
        fontSize={14.5}
        items={[
          {
            icon: Target,
            text: en
              ? "Predicts the most likely next token"
              : "Predice el siguiente token más probable",
            color: c,
          },
          {
            icon: Brain,
            text: en
              ? "Like intuition: fast but imprecise"
              : "Como la intuición: rápido pero impreciso",
            color: PURPLE,
          },
          {
            icon: MessageSquare,
            text: en
              ? "E.g. GPT-4o or Claude 3.5 Sonnet (no reasoning)"
              : "Ej.: GPT-4o o Claude 3.5 Sonnet (sin razonamiento)",
            color: BLUE,
          },
          {
            icon: BarChart3,
            text: en
              ? "Based on learned statistical patterns"
              : "Basado en patrones estadísticos aprendidos",
            color: GREEN,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Prompt → probabilities → pick → output ───────────── */

function HowSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const steps: { icon: LucideIcon; label: string }[] = [
    { icon: FileText, label: en ? "Your prompt" : "Tu prompt" },
    { icon: BarChart3, label: en ? "Probabilities" : "Probabilidades" },
    { icon: Dices, label: en ? "Choose token" : "Elegir token" },
    { icon: CheckCircle2, label: en ? "Output" : "Salida" },
  ];
  const probs = [
    { token: en ? "mat" : "alfombra", prob: 45, w: 200 },
    { token: en ? "floor" : "silla", prob: 25, w: 110 },
    { token: en ? "chair" : "mesa", prob: 15, w: 65 },
    { token: en ? "bed" : "cama", prob: 8, w: 35 },
    { token: "...", prob: 7, w: 30 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "How It Works" : "¿Cómo funciona?"}</SlideTitle>
      {steps.map((s, i) => {
        const x = 130 + i * 180;
        const d = 0.2 + i * 0.25;
        return (
          <g key={s.label}>
            <Card
              x={x - 66}
              y={84}
              w={132}
              h={80}
              r={12}
              delay={d}
              stroke={tone(40)}
              fill={tone(6)}
            >
              <text
                x={x}
                y={150}
                textAnchor="middle"
                fill={INK.text}
                fontSize="13"
                fontWeight="700"
              >
                {s.label}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={x}
              y={114}
              size={34}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            {i < 3 && (
              <FlowDots
                path={`M${x + 68},124 L${x + 112},124`}
                count={2}
                dur={0.7}
                r={3}
                color={c}
                delay={d + 0.3}
              />
            )}
          </g>
        );
      })}
      {/* A travelling highlight: the whole pipeline happens in a flash */}
      <m.rect
        x={64}
        y={84}
        width="132"
        height="80"
        rx="12"
        fill="none"
        stroke={c}
        strokeWidth="2.5"
        initial={{ opacity: 0, x: 0 }}
        animate={
          reduced ? { opacity: 0 } : { opacity: 1, x: [0, 180, 360, 540, 540] }
        }
        transition={{
          opacity: { delay: 1.2 },
          x: {
            duration: 1.6,
            times: [0, 0.25, 0.5, 0.75, 1],
            repeat: Infinity,
            repeatDelay: 1.2,
            delay: 1.2,
          },
        }}
      />

      <FadeText
        x="400"
        y="206"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.2}
      >
        {en
          ? 'Input: "The cat sat on the..."'
          : 'Input: "El gato se sentó en la..."'}
      </FadeText>
      {probs.map((p, i) => {
        const y = 226 + i * 38;
        const d = 1.4 + i * 0.15;
        return (
          <g key={p.token}>
            <FadeText
              x="270"
              y={y + 16}
              textAnchor="end"
              fill={i === 0 ? c : INK.body}
              fontSize="14"
              fontWeight={i === 0 ? 800 : 400}
              delay={d}
            >
              {p.token}
            </FadeText>
            <GrowBar
              x={282}
              y={y}
              w={p.w}
              h={22}
              r={4}
              fill={tone(20 + p.prob / 1.5)}
              delay={d + 0.1}
              duration={0.8}
            />
            <CountUp
              x={292 + p.w}
              y={y + 16}
              fill={c}
              fontSize="13"
              fontWeight="700"
              to={p.prob}
              suffix="%"
              delay={d + 0.1}
              duration={0.8}
            />
          </g>
        );
      })}
      {/* The dice rolls and lands on the top token */}
      <m.g
        initial={{ opacity: 0 }}
        animate={
          reduced ? { opacity: 1 } : { opacity: 1, rotate: [0, 360, 720] }
        }
        transition={
          reduced
            ? { delay: 2.4 }
            : {
                opacity: { delay: 2.4 },
                rotate: { duration: 1, delay: 2.4, ease: "easeOut" },
              }
        }
        style={{ transformOrigin: "50% 50%" }}
      >
        <Dices x={590} y={236} width={40} height={40} color={c} />
      </m.g>
      <Reveal from="scale" delay={3.4}>
        <rect
          x={540}
          y={294}
          width="140"
          height="40"
          rx="10"
          fill={tone(14)}
          stroke={c}
          strokeWidth="2"
        />
        <text
          x={610}
          y={319}
          textAnchor="middle"
          fill={c}
          fontSize="15"
          fontWeight="900"
        >
          {probs[0].token}
        </text>
      </Reveal>
      <m.rect
        x={278}
        y={222}
        width="260"
        height="30"
        rx="6"
        fill="none"
        stroke={c}
        strokeWidth="1.5"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0, 1, 0.4, 1] }}
        transition={{ delay: 3.4, duration: 1 }}
      />
    </g>
  );
}

/* ───────────── 2. Strengths + a speedometer pinned to fast ───────────── */

function StrengthsSlide() {
  const { en, tone, reduced } = useDeck();
  const rows: { icon: LucideIcon; text: string }[] = [
    {
      icon: Zap,
      text: en
        ? "Response in milliseconds per token"
        : "Respuesta en milisegundos por token",
    },
    {
      icon: Coins,
      text: en ? "Computationally cheap" : "Barato computacionalmente",
    },
    {
      icon: FileText,
      text: en
        ? "Excellent for writing and summarization"
        : "Excelente para escritura y resumen",
    },
    {
      icon: Globe,
      text: en
        ? "Fluent and natural translation"
        : "Traducción fluida y natural",
    },
    {
      icon: MessageSquare,
      text: en ? "Perfect casual conversation" : "Conversación casual perfecta",
    },
    {
      icon: RefreshCw,
      text: en
        ? "Can process many requests in parallel"
        : "Puede procesar muchos requests en paralelo",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Strengths" : "Fortalezas"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 58;
        const d = 0.2 + i * 0.15;
        return (
          <g key={r.text}>
            <Card
              x={40}
              y={y}
              w={500}
              h={46}
              r={10}
              delay={d}
              stroke="hsl(140,45%,24%)"
              fill="hsl(140,40%,6%)"
            />
            <IconBadge
              icon={r.icon}
              x={68}
              y={y + 23}
              size={28}
              color={GREEN}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="94"
              y={y + 28}
              fill={INK.text}
              fontSize="14"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
          </g>
        );
      })}
      <Card
        x={560}
        y={78}
        w={200}
        h={336}
        r={16}
        delay={0.4}
        stroke={tone(35)}
        fill={tone(6)}
      />
      <SpeedDial />
      {/* The invisible lower half centres the group's box on the pivot, so it spins around it */}
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ rotate: -80 }}
        animate={reduced ? { rotate: 70 } : { rotate: [-80, 72, 62, 72] }}
        transition={
          reduced
            ? { delay: 0.8 }
            : {
                duration: 1.6,
                times: [0, 0.6, 0.8, 1],
                delay: 0.8,
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 1.5,
              }
        }
      >
        <line
          x1="650"
          y1="240"
          x2="650"
          y2="310"
          stroke="transparent"
          strokeWidth="3.5"
        />
        <line
          x1="650"
          y1="240"
          x2="650"
          y2="170"
          stroke={tone(65)}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </m.g>
      <circle cx="650" cy="240" r="7" fill={tone(65)} />
      <Pulse scale={1.12} duration={1} delay={1}>
        <Rabbit x={626} y={290} width={48} height={48} color={GREEN} />
      </Pulse>
      <FlowDots
        path="M590,380 L730,380"
        count={4}
        dur={0.8}
        r={3}
        color={GREEN}
        delay={1}
      />
    </g>
  );
}

function SpeedDial() {
  const { tone } = useDeck();
  return (
    <g>
      <path
        d="M570,240 A80,80 0 0,1 730,240"
        fill="none"
        stroke={INK.panelHi}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <m.path
        d="M570,240 A80,80 0 0,1 730,240"
        fill="none"
        stroke={tone(55)}
        strokeWidth="12"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
      <path
        d="M700,184 A80,80 0 0,1 730,240"
        fill="none"
        stroke={GREEN}
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>
  );
}

/* ───────────── 3. Weaknesses + a chain of reasoning that breaks ───────────── */

function WeakSlide() {
  const { en, reduced } = useDeck();
  const rows = [
    en ? "Fails at complex math" : "Falla en matemáticas complejas",
    en
      ? "Doesn't verify its own reasoning"
      : "No verifica su propio razonamiento",
    en
      ? "'Hallucinates' confidently when it doesn't know"
      : "'Alucina' con confianza cuando no sabe",
    en ? "Poor at multi-step logic" : "Pobre en lógica multi-paso",
    en
      ? "Can't 'think harder' given more time"
      : "No puede 'pensar más' si le das más tiempo",
  ];
  return (
    <g>
      <SlideTitle>{en ? "Weaknesses" : "Debilidades"}</SlideTitle>
      {rows.map((t, i) => {
        const y = 80 + i * 66;
        const d = 0.2 + i * 0.2;
        return (
          <g key={t}>
            <Card
              x={40}
              y={y}
              w={500}
              h={52}
              r={12}
              delay={d}
              stroke="hsl(0,45%,26%)"
              fill="hsl(0,40%,6%)"
            />
            <m.g
              initial={{ scale: 0 }}
              animate={
                reduced ? { scale: 1 } : { scale: 1, rotate: [0, -12, 12, 0] }
              }
              transition={{
                scale: {
                  type: "spring",
                  stiffness: 400,
                  damping: 12,
                  delay: d + 0.1,
                },
                rotate: { duration: 0.4, delay: d + 0.4 },
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <XCircle x={56} y={y + 15} width={22} height={22} color={RED} />
            </m.g>
            <FadeText
              x="92"
              y={y + 31}
              fill={INK.text}
              fontSize="14"
              delay={d + 0.15}
            >
              {t}
            </FadeText>
          </g>
        );
      })}
      {/* A 4-step chain: the third link snaps */}
      <Card
        x={560}
        y={80}
        w={200}
        h={316}
        r={16}
        delay={0.4}
        stroke="hsl(0,45%,26%)"
        fill="hsl(0,30%,6%)"
      />
      {[0, 1, 2, 3].map((k) => {
        const y = 112 + k * 80;
        const d = 0.8 + k * 0.35;
        const bad = k === 3;
        return (
          <g key={k}>
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 13,
                delay: d,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <circle
                cx="660"
                cy={y + 16}
                r="20"
                fill={bad ? "hsl(0,40%,16%)" : INK.panelHi}
                stroke={bad ? RED : GREEN}
                strokeWidth="2"
              />
              <text
                x="660"
                y={y + 21}
                textAnchor="middle"
                fill={bad ? RED : GREEN}
                fontSize="14"
                fontWeight="900"
              >
                {bad ? "?" : k + 1}
              </text>
            </m.g>
            {k < 3 &&
              (k === 2 ? (
                <m.g
                  initial={{ opacity: 0 }}
                  animate={
                    reduced
                      ? { opacity: 1 }
                      : { opacity: 1, x: [0, -4, 4, -2, 0] }
                  }
                  transition={{
                    opacity: { delay: d + 0.2 },
                    x: {
                      duration: 0.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                      delay: d + 0.5,
                    },
                  }}
                >
                  <line
                    x1="660"
                    y1={y + 38}
                    x2="660"
                    y2={y + 58}
                    stroke={RED}
                    strokeWidth="3"
                    strokeDasharray="4 5"
                  />
                  <AlertTriangle
                    x={676}
                    y={y + 46}
                    width={20}
                    height={20}
                    color={RED}
                  />
                </m.g>
              ) : (
                <DrawLine
                  x1={660}
                  y1={y + 38}
                  x2={660}
                  y2={y + 74}
                  stroke={GREEN}
                  strokeWidth="3"
                  delay={d + 0.2}
                  duration={0.3}
                />
              ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "This is why System 2 models were created"
          : "Por eso se crearon los modelos System 2"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Hallucination: the same confidence, right and wrong ───────────── */

function HallucinationSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const chats = [
    {
      q: en ? '"Who invented the telephone?"' : '"¿Quién inventó el teléfono?"',
      a: `"${en ? "Alexander Graham Bell in 1876" : "Alexander Graham Bell en 1876"}"`,
      note: en
        ? "Correct! Pattern matches training data"
        : "¡Correcto! El patrón coincide con los datos",
      ok: true,
    },
    {
      q: en
        ? '"Who won the Lunar Chess World Cup?"'
        : '"¿Quién ganó el Mundial de Ajedrez Lunar?"',
      a: `"${en ? "The 2019 champion was..." : "En 2019 lo ganó..."}"`,
      note: en
        ? "HALLUCINATION: invents plausible-sounding facts"
        : "ALUCINACIÓN: inventa hechos que suenan plausibles",
      ok: false,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Hallucination Problem" : "El Problema de la Alucinación"}
      </SlideTitle>
      {chats.map((ch, i) => {
        const y = 82 + i * 150;
        const d = 0.2 + i * 2;
        const col = ch.ok ? GREEN : RED;
        return (
          <g key={i}>
            <Card
              x={60}
              y={y}
              w={680}
              h={130}
              r={14}
              delay={d}
              stroke={ch.ok ? "hsl(140,40%,28%)" : "hsl(0,45%,32%)"}
            />
            <User x={84} y={y + 18} width={20} height={20} color={INK.muted} />
            <Typewriter
              x="116"
              y={y + 33}
              fill={INK.body}
              fontSize="14"
              delay={d + 0.2}
              speed={30}
              text={ch.q}
            />
            <Bot x={84} y={y + 50} width={20} height={20} color={c} />
            <Typewriter
              x="116"
              y={y + 65}
              fill={ch.ok ? c : RED}
              fontSize="14"
              fontWeight="700"
              delay={d + 1}
              speed={30}
              text={ch.a}
            />
            <FadeText
              x="116"
              y={y + 104}
              fill={ch.ok ? INK.muted : RED}
              fontSize="13"
              fontWeight={ch.ok ? 400 : 800}
              delay={d + 1.8}
            >
              {ch.note}
            </FadeText>
            {/* Confidence meter: equally full in both cases */}
            <Gauge x={649} y={y + 22} width={24} height={24} color={tone(55)} />
            <GrowBar
              x={606}
              y={y + 62}
              w={110}
              h={10}
              r={5}
              fill={c}
              delay={d + 1.2}
              duration={0.8}
            />
            <rect
              x="606"
              y={y + 62}
              width="110"
              height="10"
              rx="5"
              fill="none"
              stroke={tone(40)}
            />
            <m.g
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: ch.ok ? 0 : -8 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 10,
                delay: d + 1.9,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {ch.ok ? (
                <CheckCircle2
                  x={644}
                  y={y + 84}
                  width={32}
                  height={32}
                  color={col}
                />
              ) : (
                <XCircle
                  x={644}
                  y={y + 84}
                  width={32}
                  height={32}
                  color={col}
                />
              )}
            </m.g>
            {!ch.ok && !reduced && (
              <m.rect
                x={60}
                y={y}
                width="680"
                height="130"
                rx="14"
                fill={RED}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.1, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: d + 2 }}
              />
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="430"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={4.4}
      >
        {en
          ? "It doesn't 'know' — it predicts the next likely token"
          : "No 'sabe' — predice el siguiente token probable"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. When to use System 1 ───────────── */

function WhenSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      ok: true,
      task: en ? "Summarize a document" : "Resumir un documento",
      reason: en ? "Pattern matching" : "Coincidencia de patrones",
    },
    {
      ok: true,
      task: en ? "Translate text" : "Traducir texto",
      reason: en ? "Learned patterns" : "Patrones aprendidos",
    },
    {
      ok: true,
      task: en ? "Write marketing copy" : "Escribir copy de marketing",
      reason: en ? "Creative language" : "Lenguaje creativo",
    },
    {
      ok: true,
      task: en ? "Simple Q&A" : "Preguntas simples",
      reason: en ? "Factual recall" : "Recuperación factual",
    },
    {
      ok: false,
      task: en ? "Complex math" : "Matemáticas complejas",
      reason: en ? "Use System 2" : "Usar System 2",
    },
    {
      ok: false,
      task: en ? "Multi-step reasoning" : "Razonamiento multi-paso",
      reason: en ? "Use System 2" : "Usar System 2",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "When to Use System 1" : "Cuándo usar System 1"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 58;
        const d = 0.2 + i * 0.18;
        const col = r.ok ? GREEN : tone(62);
        return (
          <m.g
            key={r.task}
            initial={{ opacity: 0, x: r.ok ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 18,
              delay: d,
            }}
          >
            <rect
              x="40"
              y={y}
              width="720"
              height="46"
              rx="10"
              fill={INK.panel}
              stroke={r.ok ? "hsl(140,40%,24%)" : tone(35)}
            />
            {r.ok ? (
              <CheckCircle2
                x={58}
                y={y + 12}
                width={22}
                height={22}
                color={col}
              />
            ) : (
              <AlertTriangle
                x={58}
                y={y + 12}
                width={22}
                height={22}
                color={col}
              />
            )}
            <text
              x="94"
              y={y + 28}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="600"
            >
              {r.task}
            </text>
            <rect
              x={524}
              y={y + 9}
              width="220"
              height="28"
              rx="14"
              fill={r.ok ? "hsl(140,40%,10%)" : tone(10)}
              stroke={col}
              strokeWidth="1"
            />
            <text
              x={634}
              y={y + 28}
              textAnchor="middle"
              fill={col}
              fontSize="12.5"
              fontWeight="700"
            >
              {r.reason}
            </text>
            {r.ok && (
              <FlowDots
                path={`M400,${y + 23} L530,${y + 23}`}
                count={1}
                dur={1}
                r={2.5}
                color={GREEN}
                delay={d + 0.5}
              />
            )}
          </m.g>
        );
      })}
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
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
        fill={tone(6, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={[
          {
            icon: Zap,
            text: en
              ? "Instant response via token prediction"
              : "Respuesta instantánea por predicción de tokens",
            color: c,
          },
          {
            icon: Target,
            text: en
              ? "Based on statistical intuition"
              : "Basado en intuición estadística",
            color: c,
          },
          {
            icon: CheckCircle2,
            text: en
              ? "Ideal for writing, translation, summarization"
              : "Ideal para escritura, traducción, resumen",
            color: GREEN,
          },
          {
            icon: XCircle,
            text: en
              ? "Fails at complex reasoning and math"
              : "Falla en razonamiento complejo y matemáticas",
            color: RED,
          },
          {
            icon: VenetianMask,
            text: en
              ? "Can hallucinate confidently"
              : "Puede alucinar con confianza",
            color: PURPLE,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Fast and cheap, but doesn't think"
              : "Rápido y barato, pero no piensa",
            color: c,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
