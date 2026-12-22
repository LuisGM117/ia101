import { m } from "./kit/motion";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  Brush,
  Coins,
  Globe,
  MessageSquare,
  Microscope,
  RefreshCw,
  Settings,
  Telescope,
  TrendingDown,
  TrendingUp,
  Wrench,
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
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const BLUE = "hsl(210,70%,62%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnPreEntrenamiento() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Pre-training" : "Pre-entrenamiento"}
      subtitle={
        en
          ? "Devouring terabytes of internet to learn"
          : "Tragar terabytes de internet para aprender"
      }
      hue={40}
      sat={80}
      slides={[
        WhatSlide,
        PipelineSlide,
        NextTokenSlide,
        CostSlide,
        BaseChatSlide,
        ScalingSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Internet → cleaning → training → base model ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const steps: { icon: LucideIcon; label: string; sub: string }[] = [
    { icon: Globe, label: "Internet", sub: en ? "~15T tokens" : "Billones de tokens" },
    {
      icon: Brush,
      label: en ? "Cleaning" : "Limpieza",
      sub: en ? "Filter" : "Filtrar",
    },
    {
      icon: Brain,
      label: en ? "Training" : "Entrenamiento",
      sub: en ? "Predict next word" : "Predecir siguiente",
    },
    {
      icon: Bot,
      label: "Base Model",
      sub: en ? "Autocomplete only" : "Solo autocompleta",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "What is Pre-training?" : "¿Qué es el Pre-entrenamiento?"}
      </SlideTitle>
      {steps.map((s, i) => {
        const x = 130 + i * 180;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.label}>
            <Card
              x={x - 76}
              y={88}
              w={152}
              h={104}
              r={14}
              delay={d}
              stroke={tone(40)}
              fill={tone(6)}
            >
              <text
                x={x}
                y={156}
                textAnchor="middle"
                fill={INK.text}
                fontSize="13.5"
                fontWeight="800"
              >
                {s.label}
              </text>
              <text
                x={x}
                y={177}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {s.sub}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={x}
              y={120}
              size={36}
              color={c}
              delay={d + 0.1}
              ripple={i === 3}
            />
          </g>
        );
      })}
      {/* Lots of data goes in; less (but cleaner) comes out of each stage */}
      <FlowDots
        path="M206,140 L234,140"
        count={4}
        dur={0.6}
        r={3}
        color={INK.muted}
        delay={1.2}
      />
      <FlowDots
        path="M386,140 L414,140"
        count={2}
        dur={0.6}
        r={3}
        color={c}
        delay={1.4}
      />
      <FlowDots
        path="M566,140 L594,140"
        count={1}
        dur={0.6}
        r={3.5}
        color={GREEN}
        delay={1.6}
      />
      <ConceptList
        x={110}
        y={244}
        dy={48}
        delay={1.4}
        fontSize={14.5}
        items={[
          {
            icon: BookOpen,
            text: en
              ? "Reads all internet: web, books, code, Wikipedia"
              : "Lee todo internet: web, libros, código, Wikipedia",
            color: c,
          },
          {
            icon: Brain,
            text: en
              ? "Learns grammar, facts, language patterns"
              : "Aprende gramática, hechos, patrones del lenguaje",
            color: PURPLE,
          },
          {
            icon: Bot,
            text: en
              ? "Result: a 'Base Model' (hard to use)"
              : "Resultado: un 'Base Model' (difícil de usar)",
            color: BLUE,
          },
          {
            icon: MessageSquare,
            text: en
              ? "Only knows how to autocomplete text, not converse"
              : "Solo sabe autocompletar texto, no conversar",
            color: RED,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Data pipeline + a filter that drops the junk ───────────── */

function PipelineSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const steps = [
    en
      ? "Collect massive internet data (~15T tokens)"
      : "Recopilar texto de internet (~15 billones de tokens)",
    en
      ? "Clean: remove spam, duplicates, toxic content"
      : "Limpiar: quitar spam, duplicados, contenido tóxico",
    en
      ? "Deduplicate: remove repeated texts"
      : "Deduplicar: eliminar textos repetidos",
    en
      ? "Quality filter: prioritize well-written text"
      : "Filtrar calidad: priorizar texto bien escrito",
    en
      ? "Mix: proportions of web, books, code"
      : "Mezclar: proporciones de web, libros, código",
  ];
  // Particles: good ones pass the funnel, bad ones are kicked out
  const drops = [
    { x: 620, bad: false },
    { x: 650, bad: true },
    { x: 690, bad: false },
    { x: 720, bad: true },
    { x: 640, bad: false },
    { x: 700, bad: true },
    { x: 670, bad: false },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "The Data Pipeline" : "El Pipeline de Datos"}
      </SlideTitle>
      {steps.map((s, i) => {
        const y = 80 + i * 68;
        const d = 0.2 + i * 0.22;
        return (
          <g key={s}>
            <Card
              x={40}
              y={y}
              w={520}
              h={54}
              r={12}
              delay={d}
              stroke={tone(25)}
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
                cy={y + 27}
                r="16"
                fill={tone(12)}
                stroke={c}
                strokeWidth="1.5"
              />
              <text
                x="70"
                y={y + 32}
                textAnchor="middle"
                fill={c}
                fontSize="14"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <FadeText
              x="98"
              y={y + 32}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {s}
            </FadeText>
          </g>
        );
      })}
      <Card
        x={580}
        y={80}
        w={180}
        h={326}
        r={16}
        delay={0.3}
        stroke={tone(35)}
        fill={tone(5)}
      />
      <path
        d="M600,150 L740,150 L690,250 L690,300 L650,300 L650,250 Z"
        fill={tone(14)}
        stroke={c}
        strokeWidth="1.5"
      />
      {drops.map((p, k) => {
        const delay = 0.8 + k * 0.45;
        const col = p.bad ? RED : GREEN;
        return reduced ? null : (
          <m.circle
            key={k}
            cx={p.x}
            cy={96}
            r="5"
            fill={col}
            initial={{ opacity: 0 }}
            animate={
              p.bad
                ? {
                    opacity: [0, 1, 1, 0],
                    x: [0, 0, p.x > 670 ? 50 : -50],
                    y: [0, 60, 90],
                  }
                : {
                    opacity: [0, 1, 1, 1, 0],
                    x: [0, 0, 670 - p.x, 670 - p.x],
                    y: [0, 60, 160, 260, 290],
                  }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              repeatDelay: 0.3,
              delay,
              ease: "easeIn",
            }}
          />
        );
      })}
      <Pulse scale={1.08} duration={1.6} delay={1}>
        <Brain x={656} y={334} width={28} height={28} color={c} />
      </Pulse>
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Data quality matters as much as quantity"
          : "La calidad de los datos importa tanto como la cantidad"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Next-token prediction + a falling loss curve ───────────── */

function NextTokenSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const loss = "M592,276 C620,350 650,380 700,392 S740,398 748,399";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The core training objective"
            : "El objetivo central del entrenamiento"
        }
      >
        {en ? "Next Token Prediction" : "Predicción del Siguiente Token"}
      </SlideTitle>
      <Card
        x={60}
        y={96}
        w={680}
        h={112}
        r={14}
        delay={0.1}
        stroke={tone(35)}
      />
      <FadeText x="90" y="138" fill={INK.muted} fontSize="14.5" delay={0.3}>
        {en ? "Input:" : "Entrada:"}
      </FadeText>
      <Typewriter
        x="186"
        y="138"
        fill={INK.text}
        fontSize="15"
        delay={0.5}
        speed={30}
        text={'"The cat sat on the ___"'}
      />
      <FadeText x="90" y="178" fill={INK.muted} fontSize="14.5" delay={1.4}>
        {en ? "Target:" : "Objetivo:"}
      </FadeText>
      <Reveal from="scale" delay={1.7}>
        <text x="186" y="178" fill={c} fontSize="15" fontWeight="800">
          {'"mat"'}
        </text>
      </Reveal>
      <FadeText x="242" y="178" fill={INK.muted} fontSize="14" delay={1.9}>
        (p=0.35)
      </FadeText>
      {/* The probability bar for "mat" filling up */}
      <rect x="480" y="166" width="220" height="14" rx="7" fill={INK.panelHi} />
      <GrowBar
        x={480}
        y={166}
        w={77}
        h={14}
        r={7}
        fill={c}
        delay={1.9}
        duration={0.8}
      />
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={
          reduced
            ? { delay: 1 }
            : {
                opacity: { delay: 1 },
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              }
        }
      >
        <RefreshCw x={680} y={118} width={24} height={24} color={c} />
      </m.g>

      <ConceptList
        x={66}
        y={262}
        dy={46}
        delay={2.1}
        fontSize={13.5}
        items={[
          {
            icon: RefreshCw,
            text: en
              ? "This repeats TRILLIONS of times"
              : "Esto se repite BILLONES de veces",
            color: c,
          },
          {
            icon: TrendingDown,
            text: en
              ? "Error (loss) gradually decreases"
              : "Error (loss) se reduce gradualmente",
            color: GREEN,
          },
          {
            icon: Settings,
            text: en
              ? "Backpropagation adjusts the weights"
              : "Backpropagation ajusta los pesos",
            color: BLUE,
          },
          {
            icon: Brain,
            text: en
              ? "Model learns statistical language patterns"
              : "El modelo aprende patrones estadísticos del lenguaje",
            color: PURPLE,
          },
        ]}
      />
      <Card
        x={572}
        y={236}
        w={188}
        h={190}
        r={14}
        delay={0.6}
        stroke={tone(30)}
        fill={tone(5)}
      />
      <line x1="590" y1="254" x2="590" y2="404" stroke={INK.dim} />
      <line x1="590" y1="404" x2="750" y2="404" stroke={INK.dim} />
      <FadeText x="598" y="262" fill={INK.muted} fontSize="12" delay={0.8}>
        loss
      </FadeText>
      <DrawPath
        d={loss}
        stroke={GREEN}
        strokeWidth="2.5"
        delay={2.3}
        duration={1.6}
      />
      <FlowDots
        path={loss}
        count={1}
        dur={2.6}
        r={4.5}
        color={GREEN}
        delay={3.9}
      />
    </g>
  );
}

/* ───────────── 3. The cost: bars of money ───────────── */

function CostSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows = [
    {
      model: "GPT-3 (2020)",
      cost: "~$4.6M",
      m: 4.6,
      gpus: "NVIDIA V100",
      time: en ? "175B parameters" : "175B parámetros",
    },
    {
      model: "Llama 2 (2023)",
      cost: "~$5M+",
      m: 5,
      gpus: "NVIDIA A100",
      time: en ? "3.3M GPU-hours" : "3.3M horas-GPU",
    },
    {
      model: "GPT-4 (2023)",
      cost: "$100M+",
      m: 100,
      gpus: en ? "~25,000 A100 (leak)" : "~25,000 A100 (filtración)",
      time: en ? "~3 months (leak)" : "~3 meses (filtración)",
    },
    {
      model: "Llama 3.1 405B (2024)",
      cost: "~$60M+",
      m: 60,
      gpus: "16,000 H100",
      time: en ? "30.8M GPU-hours" : "30.8M horas-GPU",
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Public estimates — companies rarely disclose exact figures"
            : "Estimaciones públicas — las empresas rara vez publican cifras exactas"
        }
      >
        {en ? "The Cost" : "El Costo"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 96 + i * 80;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.model}>
            <Card
              x={40}
              y={y}
              w={720}
              h={66}
              r={14}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="62"
              y={y + 28}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.model}
            </FadeText>
            <FadeText
              x="62"
              y={y + 50}
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.15}
            >
              {r.gpus}
            </FadeText>
            <FadeText
              x="300"
              y={y + 28}
              fill={c}
              fontSize="15"
              fontWeight="900"
              delay={d + 0.2}
            >
              {r.cost}
            </FadeText>
            <FadeText
              x="300"
              y={y + 50}
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.25}
            >
              {r.time}
            </FadeText>
            <rect
              x="500"
              y={y + 26}
              width="240"
              height="14"
              rx="7"
              fill={INK.panelHi}
            />
            <GrowBar
              x={500}
              y={y + 26}
              w={Math.max(6, r.m * 2.4)}
              h={14}
              r={7}
              fill={tone(35 + r.m / 4)}
              delay={d + 0.4}
              duration={1.2}
            />
            {r.m >= 60 && (
              <Reveal from="scale" delay={d + 1.5}>
                <Coins
                  x={500 + r.m * 2.4 - 24}
                  y={y + 4}
                  width={18}
                  height={18}
                  color={c}
                />
              </Reveal>
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="448"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Only a handful of companies can afford frontier training"
          : "Solo un puñado de empresas puede pagar entrenamiento de frontera"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Base model vs chat model ───────────── */

function BaseChatSlide() {
  const { en, tone, reduced } = useDeck();
  const cols = [
    {
      x: 50,
      title: "Base Model",
      color: RED,
      icon: Bot,
      fill: INK.panel,
      lines: en
        ? [
            '"The cat..." → "sat on the"',
            "Only autocompletes text",
            "Doesn't understand instructions",
            "Hard to use directly",
          ]
        : [
            '"El gato..." → "se sentó en"',
            "Solo autocompleta texto",
            "No entiende instrucciones",
            "Difícil de usar directamente",
          ],
    },
    {
      x: 420,
      title: "Chat Model",
      color: GREEN,
      icon: MessageSquare,
      fill: "hsl(140,40%,5%)",
      lines: en
        ? [
            '"What is X?" → useful answer',
            "Responds as an assistant",
            "Follows complex instructions",
            "Requires SFT + RLHF",
          ]
        : [
            '"¿Qué es X?" → respuesta útil',
            "Responde como asistente",
            "Sigue instrucciones complejas",
            "Requiere SFT + RLHF",
          ],
    },
  ];
  return (
    <g>
      <SlideTitle>Base Model vs Chat Model</SlideTitle>
      {cols.map((col, ci) => {
        const d = 0.2 + ci * 0.5;
        const cx = col.x + 165;
        return (
          <g key={col.title}>
            <Card
              x={col.x}
              y={84}
              w={330}
              h={296}
              r={16}
              delay={d}
              stroke={col.color}
              fill={col.fill}
            />
            <IconBadge
              icon={col.icon}
              x={cx - 70}
              y={118}
              size={32}
              color={col.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x={cx + 14}
              y="124"
              textAnchor="middle"
              fill={col.color}
              fontSize="17"
              fontWeight="900"
              delay={d + 0.1}
            >
              {col.title}
            </FadeText>
            {col.lines.map((t, k) => (
              <FadeText
                key={t}
                x={col.x + 30}
                y={176 + k * 42}
                fill={k === 0 ? INK.text : INK.body}
                fontSize="13.5"
                fontWeight={k === 0 ? 700 : 400}
                delay={d + 0.3 + k * 0.12}
              >
                {t}
              </FadeText>
            ))}
            {/* Live hint: a blinking cursor vs a chat exchange */}
            {ci === 0 ? (
              <g>
                {[0, 1, 2].map((k) => (
                  <m.rect
                    key={k}
                    x={col.x + 30 + k * 60}
                    y={346}
                    width="52"
                    height="8"
                    rx="4"
                    fill={INK.dim}
                    initial={{ opacity: 0 }}
                    animate={
                      reduced ? { opacity: 1 } : { opacity: [0, 1, 1, 0] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 3,
                            times: [0, 0.2, 0.85, 1],
                            repeat: Infinity,
                            delay: d + 1 + k * 0.4,
                          }
                    }
                  />
                ))}
                <m.rect
                  x={col.x + 214}
                  y={340}
                  width="3"
                  height="20"
                  fill={RED}
                  initial={{ opacity: 0 }}
                  animate={reduced ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: d + 1 }}
                />
              </g>
            ) : (
              <g>
                <m.rect
                  x={col.x + 30}
                  y={336}
                  width="130"
                  height="22"
                  rx="11"
                  fill={INK.panelHi}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: d + 1 }}
                />
                <m.rect
                  x={col.x + 170}
                  y={336}
                  width="130"
                  height="22"
                  rx="11"
                  fill="hsl(140,40%,24%)"
                  initial={{ opacity: 0, x: 10 }}
                  animate={
                    reduced
                      ? { opacity: 1, x: 0 }
                      : { opacity: [0, 1, 1], x: [10, 0, 0] }
                  }
                  transition={{ delay: d + 1.6, duration: 0.5 }}
                />
              </g>
            )}
          </g>
        );
      })}
      <FlowDots
        path="M382,232 L418,232"
        count={2}
        dur={0.9}
        r={3.5}
        color={tone(62)}
        delay={1.6}
      />
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={1.8}
      >
        {en
          ? "Pre-training is only the first step"
          : "El pre-entrenamiento es solo el primer paso"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Scaling laws: up and to the right… until a ceiling? ───────────── */

function ScalingSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const curve = "M604,388 C640,330 670,250 700,200 S740,140 750,132";
  return (
    <g>
      <SlideTitle>{en ? "Scaling Laws" : "Leyes de Escalamiento"}</SlideTitle>
      <ConceptList
        x={56}
        y={106}
        dy={56}
        delay={0.3}
        fontSize={13}
        items={[
          {
            icon: TrendingUp,
            text: en
              ? "More data + more params = better performance (predictable)"
              : "Más datos + más params = mejor rendimiento (predecible)",
            color: GREEN,
          },
          {
            icon: Microscope,
            text: en
              ? "Chinchilla (2022): optimal data/params balance"
              : "Chinchilla (2022): balance óptimo datos/parámetros",
            color: PURPLE,
          },
          {
            icon: BarChart3,
            text: en
              ? "For 2x bigger model, you need 2x more data"
              : "Para modelo 2x más grande, necesitas 2x más datos",
            color: BLUE,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "We're running out of quality data"
              : "Nos estamos quedando sin datos de calidad",
            color: RED,
          },
          {
            icon: RefreshCw,
            text: en
              ? "Solution: synthetic data generated by other models"
              : "Solución: datos sintéticos generados por otros modelos",
            color: c,
          },
          {
            icon: Telescope,
            text: en
              ? "The debate: is there a capacity ceiling?"
              : "El debate: ¿hay un techo de capacidad?",
            color: c,
          },
        ]}
      />
      <Card
        x={580}
        y={84}
        w={180}
        h={340}
        r={16}
        delay={0.4}
        stroke={tone(30)}
        fill={tone(5)}
      />
      <line x1="598" y1="110" x2="598" y2="400" stroke={INK.dim} />
      <line x1="598" y1="400" x2="750" y2="400" stroke={INK.dim} />
      <DrawPath
        d={curve}
        stroke={c}
        strokeWidth="3"
        delay={0.8}
        duration={1.6}
      />
      {[0.15, 0.4, 0.65, 0.9].map((t, k) => (
        <m.circle
          key={k}
          cx={604 + t * 146}
          cy={388 - Math.pow(t, 0.7) * 250}
          r="4.5"
          fill={GREEN}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 12,
            delay: 1 + k * 0.35,
          }}
          style={{ transformOrigin: "50% 50%" }}
        />
      ))}
      <FlowDots
        path={curve}
        count={1}
        dur={2.4}
        r={4}
        color={tone(80)}
        delay={2.4}
      />
      {/* The open question: a ceiling? */}
      <m.line
        x1="604"
        y1="122"
        x2="750"
        y2="122"
        stroke={RED}
        strokeWidth="1.5"
        strokeDasharray="5 5"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.8 } : { opacity: [0.2, 0.9, 0.2] }}
        transition={
          reduced
            ? { delay: 2.6 }
            : { duration: 2, repeat: Infinity, delay: 2.6 }
        }
      />
      <FadeText
        x="614"
        y="114"
        fill={RED}
        fontSize="14"
        fontWeight="900"
        delay={2.6}
      >
        ?
      </FadeText>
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
            icon: BookOpen,
            text: en
              ? "Reads all internet to learn language"
              : "Lee internet entero para aprender lenguaje",
            color: c,
          },
          {
            icon: Coins,
            text: en
              ? "Costs millions to hundreds of millions of dollars"
              : "Cuesta de millones a cientos de millones de dólares",
            color: c,
          },
          {
            icon: Bot,
            text: en
              ? "Produces a 'Base Model' that only autocompletes"
              : "Produce un 'Base Model' que solo autocompleta",
            color: BLUE,
          },
          {
            icon: Wrench,
            text: en
              ? "Needs Fine-Tuning + RLHF to be useful"
              : "Necesita Fine-Tuning + RLHF para ser útil",
            color: GREEN,
          },
          {
            icon: TrendingUp,
            text: en
              ? "Scaling laws predict performance"
              : "Leyes de escalamiento predicen el rendimiento",
            color: PURPLE,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Data crisis: running out of human text"
              : "Crisis de datos: nos quedamos sin texto humano",
            color: RED,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
