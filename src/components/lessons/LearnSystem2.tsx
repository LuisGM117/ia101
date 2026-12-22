import { m } from "./kit/motion";
import {
  Bot,
  Brain,
  CheckCircle2,
  Coins,
  FileText,
  GitFork,
  Lightbulb,
  MessageCircleMore,
  RefreshCw,
  Search,
  Telescope,
  Timer,
  TrendingUp,
  User,
  X,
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
const GOLD = "hsl(45,90%,58%)";
const RED = "hsl(0,62%,60%)";
const BLUE = "hsl(210,70%,62%)";

export function LearnSystem2() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={`System 2 (${en ? "Slow Thinking" : "Pensamiento Lento"})`}
      subtitle={
        en
          ? "Models that pause to think before responding"
          : "Modelos que pausan para pensar antes de responder"
      }
      hue={260}
      sat={60}
      slides={[
        WhatSlide,
        HowSlide,
        VersusSlide,
        ModelsSlide,
        TokensSlide,
        ComputeSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A brain that pauses: thoughts orbit before the answer ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(68);
  return (
    <g>
      <SlideTitle>{en ? "What is System 2?" : "¿Qué es System 2?"}</SlideTitle>
      <m.circle
        cx={400}
        cy={138}
        r={58}
        fill="none"
        stroke={tone(45)}
        strokeWidth="2"
        strokeDasharray="6 8"
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={
          reduced
            ? { delay: 0.3 }
            : {
                opacity: { delay: 0.3 },
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              }
        }
      />
      <Pulse scale={1.08} duration={2.4} delay={0.4}>
        <Brain x={368} y={106} width={64} height={64} color={c} />
      </Pulse>
      {/* Thought bubbles drift upward */}
      {!reduced &&
        [0, 1, 2, 3].map((k) => (
          <m.circle
            key={k}
            cx={346 + k * 36}
            cy={96}
            r={4 + (k % 2) * 2}
            fill={c}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0], y: [0, -12] }} // short rise: stays below the title underline
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: 0.8 + k * 0.5,
            }}
          />
        ))}
      <FadeText
        x="400"
        y="226"
        textAnchor="middle"
        fill={c}
        fontSize="19"
        fontWeight="900"
        letterSpacing="1"
        delay={0.6}
      >
        {en ? "THINK BEFORE RESPONDING" : "PENSAR ANTES DE RESPONDER"}
      </FadeText>
      <ConceptList
        x={130}
        y={276}
        dy={46}
        delay={0.9}
        fontSize={14.5}
        items={[
          {
            icon: Timer,
            text: en
              ? "Takes longer but is much more precise"
              : "Tarda más pero es mucho más preciso",
            color: GOLD,
          },
          {
            icon: Search,
            text: en
              ? "Verifies its own reasoning step by step"
              : "Verifica su propio razonamiento paso a paso",
            color: c,
          },
          {
            icon: MessageCircleMore,
            text: en
              ? "From o1 (2024) to almost every top model today"
              : "De o1 (2024) a casi todos los modelos punta de hoy",
            color: BLUE,
          },
          {
            icon: TrendingUp,
            text: en
              ? "Better at math, logic, programming"
              : "Mejor en matemáticas, lógica, programación",
            color: GREEN,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Steps + a search tree that explores, backtracks and finds the answer ───────────── */

function HowSlide() {
  const { en, tone } = useDeck();
  const c = tone(68);
  const steps: { icon: LucideIcon; text: string }[] = [
    {
      icon: FileText,
      text: en ? "Receives your question" : "Recibe tu pregunta",
    },
    {
      icon: MessageCircleMore,
      text: en
        ? "Generates internal chain of thought"
        : "Genera cadena de pensamiento interna",
    },
    {
      icon: GitFork,
      text: en
        ? "Explores multiple solution paths"
        : "Explora múltiples caminos de solución",
    },
    { icon: RefreshCw, text: en ? "Self-corrects" : "Se corrige a sí mismo" },
    {
      icon: CheckCircle2,
      text: en
        ? "Shows only the refined final answer"
        : "Muestra solo la respuesta final refinada",
    },
  ];
  // Tree nodes: root, three options, their children, and the answer
  const L1 = [580, 650, 720];
  return (
    <g>
      <SlideTitle>{en ? "How It Works" : "¿Cómo funciona?"}</SlideTitle>
      {steps.map((s, i) => {
        const y = 80 + i * 66;
        const d = 0.2 + i * 0.5;
        return (
          <g key={s.text}>
            <Card
              x={40}
              y={y}
              w={480}
              h={52}
              r={12}
              delay={d}
              stroke={tone(30)}
              fill={tone(6)}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <circle
                cx="70"
                cy={y + 26}
                r="15"
                fill={tone(15)}
                stroke={c}
                strokeWidth="1.5"
              />
              <text
                x="70"
                y={y + 31}
                textAnchor="middle"
                fill={c}
                fontSize="13.5"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <IconBadge
              icon={s.icon}
              x={110}
              y={y + 26}
              size={28}
              color={c}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x="136"
              y={y + 31}
              fill={INK.text}
              fontSize="14"
              delay={d + 0.2}
            >
              {s.text}
            </FadeText>
          </g>
        );
      })}

      <Card
        x={540}
        y={80}
        w={220}
        h={318}
        r={16}
        delay={0.3}
        stroke={tone(30)}
        fill={tone(5)}
      />
      <Reveal from="scale" delay={0.6}>
        <circle
          cx="650"
          cy="116"
          r="16"
          fill={tone(16)}
          stroke={c}
          strokeWidth="1.5"
        />
        <text
          x="650"
          y="121"
          textAnchor="middle"
          fill={c}
          fontSize="14"
          fontWeight="900"
        >
          ?
        </text>
      </Reveal>
      {L1.map((x, k) => (
        <g key={x}>
          <DrawLine
            x1={650}
            y1={132}
            x2={x}
            y2={184}
            stroke={tone(45)}
            strokeWidth="1.8"
            delay={1.1 + k * 0.15}
            duration={0.4}
          />
          <Reveal from="scale" delay={1.4 + k * 0.15}>
            <circle
              cx={x}
              cy="196"
              r="11"
              fill={INK.panelHi}
              stroke={c}
              strokeWidth="1.5"
            />
          </Reveal>
          <DrawLine
            x1={x}
            y1={207}
            x2={x}
            y2={258}
            stroke={k === 1 ? GREEN : tone(40)}
            strokeWidth="1.8"
            delay={1.9 + k * 0.2}
            duration={0.4}
          />
          <Reveal from="scale" delay={2.2 + k * 0.2}>
            <circle
              cx={x}
              cy="270"
              r="11"
              fill={INK.panelHi}
              stroke={k === 1 ? GREEN : RED}
              strokeWidth="1.5"
            />
          </Reveal>
          {k !== 1 && (
            <m.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 10,
                delay: 2.9 + k * 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <X x={x - 9} y={261} width={18} height={18} color={RED} />
            </m.g>
          )}
        </g>
      ))}
      <DrawLine
        x1={650}
        y1={281}
        x2={650}
        y2={334}
        stroke={GREEN}
        strokeWidth="2.2"
        delay={3.3}
        duration={0.4}
      />
      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 11, delay: 3.6 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <CheckCircle2 x={632} y={338} width={36} height={36} color={GREEN} />
      </m.g>
      <FlowDots
        path="M650,132 L650,184 M650,207 L650,258 M650,281 L650,334"
        count={2}
        dur={1.6}
        r={3}
        color={GREEN}
        delay={3.8}
      />

      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={3}
      >
        {en
          ? "Uses many more tokens (and costs more)"
          : "Usa muchos más tokens (y cuesta más)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. System 1 vs System 2: a fast bar vs a slow, deliberate one ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(68);
  const cols = [
    {
      x: 50,
      color: GOLD,
      icon: Zap,
      title: "System 1",
      lines: en
        ? [
            "Fast (seconds)",
            "Cheap (few tokens)",
            "Intuitive",
            "Ideal: writing, chat",
          ]
        : [
            "Rápido (segundos)",
            "Barato (pocos tokens)",
            "Intuitivo",
            "Ideal: escritura, chat",
          ],
      dur: 0.7,
    },
    {
      x: 420,
      color: c,
      icon: Brain,
      title: "System 2",
      lines: en
        ? [
            "Slow (seconds to minutes)",
            "Expensive (many extra tokens)",
            "Reasoned",
            "Ideal: math, code",
          ]
        : [
            "Lento (segundos a minutos)",
            "Caro (muchos tokens extra)",
            "Razonado",
            "Ideal: math, código",
          ],
      dur: 4,
    },
  ];
  return (
    <g>
      <SlideTitle>System 1 vs System 2</SlideTitle>
      {cols.map((col, ci) => {
        const d = 0.2 + ci * 0.4;
        const cx = col.x + 165;
        return (
          <g key={col.title}>
            <Card
              x={col.x}
              y={84}
              w={330}
              h={300}
              r={16}
              delay={d}
              stroke={col.color}
              fill={ci ? tone(5) : "hsl(45,60%,5%)"}
            />
            <IconBadge
              icon={col.icon}
              x={cx - 62}
              y={118}
              size={30}
              color={col.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x={cx + 12}
              y="124"
              textAnchor="middle"
              fill={col.color}
              fontSize="17"
              fontWeight="900"
              delay={d + 0.1}
            >
              {col.title}
            </FadeText>
            {/* Progress: one zips, the other takes its time */}
            <rect
              x={col.x + 30}
              y={142}
              width="270"
              height="10"
              rx="5"
              fill={INK.panelHi}
            />
            <m.rect
              x={col.x + 30}
              y={142}
              height="10"
              rx="5"
              fill={col.color}
              initial={{ width: 0 }}
              animate={reduced ? { width: 270 } : { width: [0, 270, 270] }}
              transition={
                reduced
                  ? { delay: d }
                  : {
                      duration: col.dur + 1,
                      times: [0, col.dur / (col.dur + 1), 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: d + 0.4,
                    }
              }
            />
            {col.lines.map((t, k) => (
              <g key={t}>
                <m.circle
                  cx={col.x + 40}
                  cy={190 + k * 44}
                  r="4"
                  fill={col.color}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: d + 0.4 + k * 0.12 }}
                />
                <FadeText
                  x={col.x + 56}
                  y={195 + k * 44}
                  fill={INK.text}
                  fontSize="14"
                  delay={d + 0.45 + k * 0.12}
                >
                  {t}
                </FadeText>
              </g>
            ))}
          </g>
        );
      })}
      <Reveal from="scale" delay={1}>
        <circle
          cx="400"
          cy="234"
          r="18"
          fill={INK.bg}
          stroke={tone(45)}
          strokeWidth="1.5"
        />
        <text
          x="400"
          y="239"
          textAnchor="middle"
          fill={c}
          fontSize="12.5"
          fontWeight="900"
        >
          VS
        </text>
      </Reveal>
      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={1.6}
      >
        {en
          ? "Already here: models that decide how much to think"
          : "Ya es realidad: modelos que deciden cuánto pensar"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Reasoning models, each one "thinking" ───────────── */

function ModelsSlide() {
  const { en, reduced } = useDeck();
  const rows = [
    {
      name: "o1 (OpenAI)",
      date: "Sep 2024",
      desc: en
        ? "First commercial reasoning model"
        : "Primer reasoning model comercial",
      color: "hsl(140,55%,55%)",
    },
    {
      name: "DeepSeek R1",
      date: en ? "Jan 2025" : "Ene 2025",
      desc: en ? "Large and with open weights" : "Grande y con pesos abiertos",
      color: "hsl(0,0%,72%)",
    },
    {
      name: "Claude 3.7 Sonnet",
      date: "Feb 2025",
      desc: en
        ? "You choose whether it thinks or not"
        : "Tú eliges si piensa o no",
      color: "hsl(270,60%,70%)",
    },
    {
      name: "Gemini Carbon (Google)",
      date: "Nov 2026",
      desc: en ? "Google's strongest at reasoning" : "El más fuerte de Google razonando",
      color: BLUE,
    },
    {
      name: "Claude Opus 5.6 (Anthropic)",
      date: "2026",
      desc: en ? "Always thinks, and decides how much" : "Siempre piensa y decide cuánto",
      color: "hsl(270,60%,70%)",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Reasoning Models" : "Modelos de Razonamiento"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.18;
        return (
          <g key={r.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <m.rect
              x={40}
              y={y}
              width="5"
              height="56"
              rx="2.5"
              fill={r.color}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: d + 0.1 }}
              style={{ transformOrigin: "50% 50%" }}
            />
            <FadeText
              x="62"
              y={y + 33}
              fill={r.color}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.name}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.2,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <rect
                x="316"
                y={y + 15}
                width="88"
                height="26"
                rx="13"
                fill={INK.panelHi}
                stroke={INK.stroke}
              />
              <text
                x="360"
                y={y + 33}
                textAnchor="middle"
                fill={INK.body}
                fontSize="12.5"
                fontWeight="700"
              >
                {r.date}
              </text>
            </m.g>
            <FadeText
              x="424"
              y={y + 33}
              fill={INK.body}
              fontSize="13"
              delay={d + 0.25}
            >
              {r.desc}
            </FadeText>
            {/* "Thinking…" dots */}
            {[0, 1, 2].map((k) => (
              <m.circle
                key={k}
                cx={718 + k * 11}
                cy={y + 28}
                r="3.5"
                fill={r.color}
                initial={{ opacity: 0.2 }}
                animate={
                  reduced
                    ? { opacity: 0.8 }
                    : { opacity: [0.2, 1, 0.2], y: [0, -4, 0] }
                }
                transition={
                  reduced
                    ? { delay: d }
                    : {
                        duration: 1.2,
                        repeat: Infinity,
                        delay: d + 0.5 + k * 0.2,
                      }
                }
              />
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={INK.dim}
        fontSize="12"
        delay={1.6}
      >
        {en ? "Data: Dec 2026" : "Datos: dic 2026"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Hidden thinking tokens pile up before the answer ───────────── */

function TokensSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(68);
  return (
    <g>
      <SlideTitle>
        {en ? "Thinking Tokens" : "Tokens de Pensamiento"}
      </SlideTitle>
      <Card
        x={60}
        y={80}
        w={680}
        h={180}
        r={14}
        delay={0.1}
        stroke={tone(35)}
      />
      <User x={84} y={96} width={20} height={20} color={INK.muted} />
      <Typewriter
        x="116"
        y="111"
        fill={INK.body}
        fontSize="14"
        delay={0.3}
        speed={30}
        text={`"${en ? "Solve: 127 × 83" : "Resuelve: 127 × 83"}"`}
      />
      {/* The hidden thinking zone */}
      <m.rect
        x={80}
        y={126}
        width="500"
        height="66"
        rx="10"
        fill={tone(10)}
        stroke={c}
        strokeDasharray="5 4"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0.5, 1, 0.5] }}
        transition={
          reduced
            ? { delay: 0.9 }
            : { duration: 2, repeat: Infinity, delay: 0.9 }
        }
      />
      <MessageCircleMore x={92} y={136} width={18} height={18} color={c} />
      <Typewriter
        x="118"
        y="151"
        fill={c}
        fontSize="12.5"
        fontStyle="italic"
        delay={1}
        speed={24}
        text={
          en
            ? '"Let me break this down: 127×80=10,160, 127×3=381..."'
            : '"Voy a desglosar: 127×80=10,160, 127×3=381..."'
        }
      />
      <FadeText x="118" y="178" fill={INK.muted} fontSize="12" delay={2.4}>
        {en
          ? "(hidden thinking — 500+ tokens)"
          : "(pensamiento oculto — 500+ tokens)"}
      </FadeText>
      <Bot x={84} y={214} width={20} height={20} color={GREEN} />
      <Reveal from="scale" delay={3.4}>
        <text x="116" y="229" fill={GREEN} fontSize="15" fontWeight="800">
          {'"10,541"'}
        </text>
        <CheckCircle2 x={192} y={214} width={20} height={20} color={GREEN} />
      </Reveal>
      {/* Token meter on the right */}
      <rect x="626" y="104" width="30" height="130" rx="6" fill={INK.panelHi} />
      <m.rect
        x={626}
        width="30"
        rx="6"
        fill={c}
        initial={{ y: 234, height: 0 }}
        animate={{ y: 104, height: 130 }}
        transition={{ duration: 2.4, delay: 1, ease: "easeInOut" }}
      />
      <CountUp
        x="694"
        y="174"
        textAnchor="middle"
        fill={c}
        fontSize="15"
        fontWeight="900"
        to={500}
        suffix="+"
        delay={1}
        duration={2.4}
      />
      <ConceptList
        x={110}
        y={302}
        dy={42}
        delay={3.6}
        fontSize={14}
        items={[
          {
            icon: MessageCircleMore,
            text: en
              ? "It can use many times more tokens internally"
              : "Puede usar muchas veces más tokens internamente",
            color: c,
          },
          {
            icon: Coins,
            text: en
              ? "Those hidden tokens ALSO cost money"
              : "Esos tokens ocultos TAMBIÉN cuestan dinero",
            color: GOLD,
          },
          {
            icon: Timer,
            text: en
              ? "That's why it takes longer: it's 'thinking'"
              : "Por eso tarda más: está 'pensando'",
            color: BLUE,
          },
          {
            icon: TrendingUp,
            text: en
              ? "More thinking = better answer (usually)"
              : "Más pensamiento = mejor respuesta (generalmente)",
            color: GREEN,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Test-time compute, each idea with a mini chart ───────────── */

function ComputeSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(68);
  const rows: { icon: LucideIcon; text: string }[] = [
    {
      icon: Lightbulb,
      text: en
        ? "Key idea: use more compute WHEN ANSWERING, not when training"
        : "Idea clave: usar más cómputo AL RESPONDER, no al entrenar",
    },
    {
      icon: TrendingUp,
      text: en
        ? "More time thinking = better answer"
        : "Más tiempo pensando = mejor respuesta",
    },
    {
      icon: RefreshCw,
      text: en
        ? "Scales horizontally: don't need a bigger model"
        : "Escala horizontalmente: no necesitas modelo más grande",
    },
    {
      icon: Coins,
      text: en
        ? "You can spend more only on hard questions"
        : "Puedes gastar más solo en preguntas difíciles",
    },
    {
      icon: Telescope,
      text: en
        ? "The future: models that adapt effort per question"
        : "El futuro: modelos que adaptan esfuerzo por pregunta",
    },
  ];
  const loop = (delay: number) =>
    reduced
      ? { delay }
      : {
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse" as const,
          ease: "easeInOut" as const,
          delay,
        };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The revolutionary idea behind System 2"
            : "La idea revolucionaria detrás de System 2"
        }
      >
        {en ? "Test-Time Compute" : "Cómputo en Tiempo de Inferencia"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 100 + i * 66;
        const d = 0.2 + i * 0.2;
        const cy = y + 26;
        return (
          <g key={r.text}>
            <Card
              x={40}
              y={y}
              w={720}
              h={52}
              r={12}
              delay={d}
              stroke={tone(22)}
            />
            <IconBadge
              icon={r.icon}
              x={70}
              y={cy}
              size={30}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="96"
              y={cy + 5}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 && (
                // Training compute stays put; answering compute grows
                <g>
                  <rect
                    x={668}
                    y={cy - 2}
                    width="20"
                    height="16"
                    rx="3"
                    fill={INK.dim}
                  />
                  <m.rect
                    x={700}
                    width="20"
                    rx="3"
                    fill={c}
                    initial={{ y: cy + 6, height: 8 }}
                    animate={
                      reduced
                        ? { y: cy - 14, height: 28 }
                        : { y: [cy + 6, cy - 16], height: [8, 30] }
                    }
                    transition={loop(d + 0.5)}
                  />
                </g>
              )}
              {i === 1 && (
                <g>
                  <path
                    d={`M664,${cy + 14} Q690,${cy + 12} 704,${cy} T744,${cy - 14}`}
                    fill="none"
                    stroke={c}
                    strokeWidth="2"
                  />
                  <FlowDots
                    path={`M664,${cy + 14} Q690,${cy + 12} 704,${cy} T744,${cy - 14}`}
                    count={1}
                    dur={2.2}
                    r={4}
                    color={GREEN}
                    delay={d + 0.5}
                  />
                </g>
              )}
              {i === 2 &&
                [0, 1, 2].map((k) => (
                  <m.rect
                    key={k}
                    x={672 + k * 24}
                    y={cy - 9}
                    width="18"
                    height="18"
                    rx="4"
                    fill={c}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      reduced
                        ? { opacity: 1, scale: 1 }
                        : { opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 3,
                            times: [0, 0.15, 0.85, 1],
                            repeat: Infinity,
                            delay: d + 0.5 + k * 0.3,
                          }
                    }
                    style={{ transformOrigin: "50% 50%" }}
                  />
                ))}
              {i === 3 && (
                <g>
                  <rect
                    x={672}
                    y={cy - 12}
                    width="24"
                    height="8"
                    rx="4"
                    fill={GREEN}
                  />
                  <GrowBar
                    x={672}
                    y={cy + 4}
                    w={72}
                    h={8}
                    r={4}
                    fill={GOLD}
                    delay={d + 0.6}
                    duration={1.2}
                  />
                </g>
              )}
              {i === 4 && (
                <g>
                  <rect
                    x={668}
                    y={cy - 3}
                    width="76"
                    height="6"
                    rx="3"
                    fill={INK.panelHi}
                  />
                  <m.circle
                    cx={672}
                    cy={cy}
                    r="7"
                    fill={c}
                    stroke={INK.bg}
                    strokeWidth="2"
                    initial={{ x: 0 }}
                    animate={reduced ? { x: 40 } : { x: [0, 68, 20, 52, 0] }}
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: d + 0.5,
                          }
                    }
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
  const c = tone(68);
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
            icon: Brain,
            text: en
              ? "Models that think before responding"
              : "Modelos que piensan antes de responder",
            color: c,
          },
          {
            icon: Timer,
            text: en
              ? "Slower but much more precise"
              : "Más lentos pero mucho más precisos",
            color: GOLD,
          },
          {
            icon: Search,
            text: en
              ? "Self-verify their reasoning"
              : "Auto-verifican su razonamiento",
            color: BLUE,
          },
          {
            icon: MessageCircleMore,
            text: en
              ? "Use hidden thinking tokens"
              : "Usan tokens ocultos de pensamiento",
            color: c,
          },
          {
            icon: Coins,
            text: en
              ? "More expensive (more tokens = more cost)"
              : "Más caros (más tokens = más costo)",
            color: GOLD,
          },
          {
            icon: Telescope,
            text: en
              ? "Test-time compute: the new paradigm"
              : "Test-time compute: el nuevo paradigma",
            color: GREEN,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
