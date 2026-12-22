import { m } from "./kit/motion";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Dices,
  Divide,
  Droplets,
  Flame,
  Lightbulb,
  Mountain,
  Scale,
  Scissors,
  Settings,
  Snowflake,
  Thermometer,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
  FadeText,
  FlowDots,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const COLD = "hsl(215,80%,62%)";
const MILD = "hsl(45,85%,58%)";
const HOT = "hsl(0,72%,60%)";
const GREEN = "hsl(140,55%,55%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnTemperatura() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Temperature" : "Temperatura"}
      subtitle={
        en
          ? "Controls randomness of responses"
          : "Controla la aleatoriedad de las respuestas"
      }
      hue={15}
      sat={80}
      slides={[
        WhatSlide,
        HowSlide,
        ValuesSlide,
        MathSlide,
        ComboSlide,
        MistakesSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A living thermometer ───────────── */

function WhatSlide() {
  const { en, reduced } = useDeck();
  const marks: {
    y: number;
    icon: LucideIcon;
    v: string;
    desc: string;
    color: string;
  }[] = [
    {
      y: 110,
      icon: Flame,
      v: "1.0",
      desc: en ? "Creative, risky" : "Creativo, arriesgado",
      color: HOT,
    },
    {
      y: 245,
      icon: Scale,
      v: "0.5",
      desc: en ? "Balanced" : "Equilibrado",
      color: MILD,
    },
    {
      y: 380,
      icon: Snowflake,
      v: "0.0",
      desc: en ? "Predictable, factual" : "Predecible, factual",
      color: COLD,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "What is Temperature?" : "¿Qué es la Temperatura?"}
      </SlideTitle>
      <rect
        x="370"
        y="84"
        width="60"
        height="306"
        rx="30"
        fill={INK.panel}
        stroke={INK.stroke}
        strokeWidth="1.5"
      />
      <circle
        cx="400"
        cy="396"
        r="30"
        fill={INK.panel}
        stroke={INK.stroke}
        strokeWidth="1.5"
      />
      <m.circle
        cx={400}
        cy={396}
        r="22"
        initial={{ fill: COLD }}
        animate={
          reduced ? { fill: MILD } : { fill: [COLD, MILD, HOT, MILD, COLD] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.rect
        x={382}
        width="36"
        rx="18"
        initial={{ y: 380, height: 20, fill: COLD }}
        animate={
          reduced
            ? { y: 230, height: 170, fill: MILD }
            : {
                y: [380, 230, 100, 230, 380],
                height: [20, 170, 300, 170, 20],
                fill: [COLD, MILD, HOT, MILD, COLD],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      {marks.map((mk, i) => (
        <g key={mk.v}>
          <line
            x1="430"
            y1={mk.y}
            x2="446"
            y2={mk.y}
            stroke={mk.color}
            strokeWidth="2"
          />
          <line
            x1="354"
            y1={mk.y}
            x2="370"
            y2={mk.y}
            stroke={mk.color}
            strokeWidth="2"
          />
          <Reveal from="right" delay={0.3 + i * 0.2}>
            <mk.icon
              x={290}
              y={mk.y - 10}
              width={20}
              height={20}
              color={mk.color}
            />
            <text
              x="344"
              y={mk.y + 5}
              textAnchor="end"
              fill={mk.color}
              fontSize="14"
              fontWeight="900"
            >
              {mk.v}
            </text>
          </Reveal>
          <FadeText
            x="458"
            y={mk.y + 5}
            fill={INK.text}
            fontSize="14"
            delay={0.4 + i * 0.2}
          >
            {mk.desc}
          </FadeText>
        </g>
      ))}
      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1}
      >
        {en
          ? "Affects token probability distribution"
          : "Afecta la distribución de probabilidad de tokens"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Sharp vs flat distribution, and what gets sampled ───────────── */

function HowSlide() {
  const { en, reduced } = useDeck();
  const low = en
    ? [
        { w: "blue", p: 96 },
        { w: "vast", p: 3 },
        { w: "infinite", p: 1 },
      ]
    : [
        { w: "azul", p: 91 },
        { w: "inmenso", p: 6 },
        { w: "infinito", p: 3 },
      ];
  const high = en
    ? [
        { w: "blue", p: 40 },
        { w: "vast", p: 20 },
        { w: "infinite", p: 15 },
        { w: "weeping", p: 10 },
        { w: "...", p: 15 },
      ]
    : [
        { w: "azul", p: 35 },
        { w: "inmenso", p: 20 },
        { w: "infinito", p: 18 },
        { w: "lloroso", p: 12 },
        { w: "...", p: 15 },
      ];
  const cols = [
    {
      x: 60,
      label: "T=0.2",
      color: COLD,
      items: low,
      scale: 1.7,
      samples: [low[0].w, low[0].w, low[0].w, low[0].w],
    },
    {
      x: 420,
      label: "T=1.0",
      color: HOT,
      items: high,
      scale: 4,
      samples: [high[0].w, high[2].w, high[1].w, high[3].w],
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={en ? 'Input: "The sky is ___"' : 'Input: "El cielo es ___"'}
      >
        {en ? "How It Works" : "¿Cómo funciona?"}
      </SlideTitle>
      {cols.map((col, ci) => {
        const d = 0.2 + ci * 0.5;
        return (
          <g key={col.label}>
            <Card
              x={col.x}
              y={96}
              w={320}
              h={270}
              r={14}
              delay={d}
              stroke={col.color}
            />
            <FadeText
              x={col.x + 160}
              y="126"
              textAnchor="middle"
              fill={col.color}
              fontSize="15"
              fontWeight="900"
              fontFamily={MONO}
              delay={d + 0.1}
            >
              {col.label}
            </FadeText>
            {col.items.map((it, i) => {
              const y = 146 + i * 30;
              return (
                <g key={it.w}>
                  <FadeText
                    x={col.x + 20}
                    y={y + 13}
                    fill={INK.text}
                    fontSize="13"
                    delay={d + 0.2 + i * 0.1}
                  >
                    {it.w}
                  </FadeText>
                  <GrowBar
                    x={col.x + 96}
                    y={y}
                    w={Math.max(3, it.p * col.scale)}
                    h={17}
                    r={4}
                    fill={col.color}
                    delay={d + 0.3 + i * 0.1}
                    duration={0.8}
                  />
                  <CountUp
                    x={col.x + 104 + it.p * col.scale}
                    y={y + 13}
                    fill={INK.muted}
                    fontSize="12"
                    to={it.p}
                    suffix="%"
                    delay={d + 0.3 + i * 0.1}
                    duration={0.8}
                  />
                </g>
              );
            })}
            {/* Sampled output: always the same vs it changes each time */}
            <Dices
              x={col.x + 30}
              y={318}
              width={24}
              height={24}
              color={col.color}
            />
            {col.samples.map((s, k) => (
              <m.text
                key={k}
                x={col.x + 70}
                y={336}
                fill={col.color}
                fontSize="15"
                fontWeight="800"
                initial={{ opacity: 0 }}
                animate={
                  reduced
                    ? { opacity: k === 0 ? 1 : 0 }
                    : { opacity: [0, 1, 1, 0] }
                }
                transition={
                  reduced
                    ? { delay: d + 1 }
                    : {
                        duration: 6,
                        times: [0, 0.03, 0.22, 0.25],
                        repeat: Infinity,
                        delay: d + 1.2 + k * 1.5,
                      }
                }
              >
                {`→ "${s}"`}
              </m.text>
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={1.8}
      >
        {en
          ? "Higher temp = flatter distribution = more randomness"
          : "Mayor temp = distribución más plana = más aleatoriedad"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Practical values: the wave gets wilder as T rises ───────────── */

function ValuesSlide() {
  const { en, reduced } = useDeck();
  const rows: {
    temp: string;
    t: number;
    task: string;
    icon: LucideIcon;
    color: string;
  }[] = [
    {
      temp: "0.0",
      t: 0,
      task: en ? "Code, data, factual Q&A" : "Código, datos, Q&A factual",
      icon: Snowflake,
      color: COLD,
    },
    {
      temp: "0.3",
      t: 0.3,
      task: en
        ? "Summaries, translations, analysis"
        : "Resúmenes, traducciones, análisis",
      icon: Droplets,
      color: "hsl(195,70%,60%)",
    },
    {
      temp: "0.5",
      t: 0.5,
      task: en ? "Balanced conversations" : "Conversaciones equilibradas",
      icon: Scale,
      color: MILD,
    },
    {
      temp: "0.7",
      t: 0.7,
      task: en
        ? "Creative writing, brainstorming"
        : "Escritura creativa, brainstorming",
      icon: Flame,
      color: "hsl(28,85%,60%)",
    },
    {
      temp: "1.0",
      t: 1,
      task: en
        ? "Experimental poetry, wild ideas"
        : "Poesía experimental, ideas locas",
      icon: Mountain,
      color: HOT,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Practical Values" : "Valores en la Práctica"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        const cy = y + 28;
        const a = 2 + r.t * 14;
        const wave = `M580,${cy} q10,${-a} 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0`;
        return (
          <g key={r.temp}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={r.color}
            />
            <IconBadge
              icon={r.icon}
              x={72}
              y={cy}
              size={32}
              color={r.color}
              delay={d + 0.1}
              ripple={false}
            />
            <rect
              x="102"
              y={cy - 15}
              width="78"
              height="30"
              rx="8"
              fill={r.color}
              fillOpacity="0.18"
              stroke={r.color}
            />
            <FadeText
              x="141"
              y={cy + 5}
              textAnchor="middle"
              fill={r.color}
              fontSize="14.5"
              fontWeight="900"
              delay={d + 0.15}
            >
              {`T=${r.temp}`}
            </FadeText>
            <FadeText
              x="200"
              y={cy + 5}
              fill={INK.text}
              fontSize="14.5"
              delay={d + 0.2}
            >
              {r.task}
            </FadeText>
            <m.path
              d={wave}
              fill="none"
              stroke={r.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="6 4"
              initial={{ opacity: 0, strokeDashoffset: 0 }}
              animate={
                reduced ? { opacity: 1 } : { opacity: 1, strokeDashoffset: -40 }
              }
              transition={
                reduced
                  ? { delay: d + 0.4 }
                  : {
                      opacity: { delay: d + 0.4 },
                      strokeDashoffset: {
                        duration: 2.4 - r.t * 1.6,
                        repeat: Infinity,
                        ease: "linear",
                      },
                    }
              }
            />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 3. The math: logits divided by T ───────────── */

function MathSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const sharp = [110, 34, 18, 10, 6];
  const flat = [52, 44, 38, 32, 26];
  return (
    <g>
      <SlideTitle>
        {en ? "The Math Behind It" : "Las Matemáticas Detrás"}
      </SlideTitle>
      <Card
        x={50}
        y={82}
        w={440}
        h={96}
        r={14}
        delay={0.1}
        stroke={tone(35)}
        fill={tone(6)}
      />
      <Typewriter
        x="270"
        y="138"
        textAnchor="middle"
        fill={INK.text}
        fontSize="19"
        fontFamily={MONO}
        delay={0.3}
        speed={40}
        text="P(token) = softmax(logits / T)"
      />
      <Card
        x={510}
        y={82}
        w={240}
        h={96}
        r={14}
        delay={0.3}
        stroke={tone(35)}
        fill={tone(6)}
      />
      {sharp.map((h, k) => (
        <m.rect
          key={k}
          x={540 + k * 40}
          width="28"
          rx="4"
          fill={c}
          initial={{ y: 168, height: 0 }}
          animate={
            reduced
              ? { y: 168 - flat[k] * 0.7, height: flat[k] * 0.7 }
              : {
                  y: [168 - h * 0.7, 168 - flat[k] * 0.7],
                  height: [h * 0.7, flat[k] * 0.7],
                }
          }
          transition={
            reduced
              ? { delay: 0.6 }
              : {
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.6,
                }
          }
        />
      ))}
      <ConceptList
        x={100}
        y={218}
        dy={50}
        delay={1.4}
        fontSize={14}
        items={[
          {
            icon: BarChart3,
            text: en
              ? "Logits: 'raw' scores before probability"
              : "Logits: scores 'crudos' antes de probabilizar",
            color: c,
          },
          {
            icon: Divide,
            text: en
              ? "Divided by T (temperature)"
              : "Se dividen por T (temperatura)",
            color: MILD,
          },
          {
            icon: Snowflake,
            text: en
              ? "T→0: softmax becomes argmax (always picks highest)"
              : "T→0: softmax se vuelve argmax (siempre elige el más alto)",
            color: COLD,
          },
          {
            icon: Flame,
            text: en
              ? "T→∞: softmax becomes uniform (all equal)"
              : "T→∞: softmax se vuelve uniforme (todos iguales)",
            color: HOT,
          },
          {
            icon: Lightbulb,
            text: en
              ? "It's simply a divisor of the logits vector"
              : "Es simplemente un divisor del vector de logits",
            color: MILD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Temperature → filter → sample ───────────── */

function ComboSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const stages: { icon: LucideIcon; label: string }[] = [
    { icon: Thermometer, label: "T" },
    { icon: Scissors, label: "Top-K / Top-P" },
    { icon: Dices, label: "sample" },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Temperature + Top-P/K" : "Temperatura + Top-P/K"}
      </SlideTitle>
      {stages.map((s, i) => {
        const x = 200 + i * 200;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.label}>
            <Card
              x={x - 74}
              y={80}
              w={148}
              h={84}
              r={14}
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
                fontWeight="800"
                fontFamily={MONO}
              >
                {s.label}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={x}
              y={112}
              size={34}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            {i < 2 && (
              <FlowDots
                path={`M${x + 76},122 L${x + 124},122`}
                count={2}
                dur={0.8}
                r={3.5}
                color={c}
                delay={d + 0.4}
              />
            )}
          </g>
        );
      })}
      <ConceptList
        x={110}
        y={200}
        dy={44}
        delay={1.2}
        fontSize={14}
        items={[
          {
            icon: Thermometer,
            text: en
              ? "Temperature rescales the probabilities"
              : "La temperatura reescala las probabilidades",
            color: c,
          },
          {
            icon: Scissors,
            text: en
              ? "Top-K/Top-P discard unlikely tokens"
              : "Top-K/Top-P descartan los tokens improbables",
            color: c,
          },
          {
            icon: Dices,
            text: en
              ? "Finally: a token is sampled from the distribution"
              : "Finalmente: se samplea un token de la distribución",
            color: c,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "High T with no filters = incoherent text"
              : "T alta sin filtros = texto incoherente",
            color: HOT,
          },
          {
            icon: CheckCircle2,
            text: en
              ? "Safe combo: T=0.7, Top-P=0.9"
              : "Combo seguro: T=0.7, Top-P=0.9",
            color: GREEN,
          },
          {
            icon: Lightbulb,
            text: en
              ? "For code: low T (0–0.2)"
              : "Para código: T baja (0–0.2)",
            color: MILD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Mistakes + a dial wandering into the danger zone ───────────── */

function MistakesSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = [
    {
      ok: false,
      text: en
        ? "Using high T for code (more errors)"
        : "Usar T alta para código (más errores)",
    },
    {
      ok: false,
      text: en
        ? "Using T=0 for creative writing (robotic)"
        : "Usar T=0 para escritura creativa (robótica)",
    },
    {
      ok: false,
      text: en
        ? "T>1.5: usually produces incoherent text"
        : "T>1.5: suele producir texto incoherente",
    },
    {
      ok: false,
      text: en
        ? "Not adjusting based on the task"
        : "No ajustar según la tarea",
    },
    {
      ok: true,
      text: en
        ? "Tip: start at 0.7 and adjust from there"
        : "Tip: empezar en 0.7 y ajustar desde ahí",
    },
  ];
  // Scale: 0 → 2.0 over 300px
  const sx = (t: number) => 230 + t * 150;
  return (
    <g>
      <SlideTitle>{en ? "Common Mistakes" : "Errores Comunes"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 56;
        const d = 0.2 + i * 0.18;
        const col = r.ok ? GREEN : HOT;
        return (
          <g key={r.text}>
            <Card
              x={40}
              y={y}
              w={720}
              h={44}
              r={10}
              delay={d}
              stroke={r.ok ? "hsl(140,40%,26%)" : "hsl(0,40%,26%)"}
              fill={r.ok ? "hsl(140,30%,6%)" : "hsl(0,30%,6%)"}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: d + 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {r.ok ? (
                <CheckCircle2
                  x={56}
                  y={y + 11}
                  width={22}
                  height={22}
                  color={col}
                />
              ) : (
                <XCircle x={56} y={y + 11} width={22} height={22} color={col} />
              )}
            </m.g>
            <FadeText
              x="92"
              y={y + 27}
              fill={INK.text}
              fontSize="14"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
          </g>
        );
      })}
      {/* Temperature track with zones */}
      <rect
        x={sx(0)}
        y="384"
        width={sx(0.2) - sx(0)}
        height="14"
        fill={COLD}
        opacity="0.7"
      />
      <rect
        x={sx(0.2)}
        y="384"
        width={sx(1.0) - sx(0.2)}
        height="14"
        fill={MILD}
        opacity="0.55"
      />
      <rect
        x={sx(1.0)}
        y="384"
        width={sx(1.5) - sx(1.0)}
        height="14"
        fill="hsl(28,85%,55%)"
        opacity="0.55"
      />
      <m.rect
        x={sx(1.5)}
        y="384"
        width={sx(2) - sx(1.5)}
        height="14"
        fill={HOT}
        initial={{ opacity: 0.5 }}
        animate={reduced ? { opacity: 0.7 } : { opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      {[0, 0.7, 1.5, 2].map((t) => (
        <FadeText
          key={t}
          x={sx(t)}
          y="420"
          textAnchor="middle"
          fill={t === 0.7 ? GREEN : INK.muted}
          fontSize="12"
          fontWeight={t === 0.7 ? 800 : 400}
          delay={1.4}
        >
          {t.toFixed(1)}
        </FadeText>
      ))}
      <m.g
        initial={{ x: sx(0.7) - 230 }}
        animate={
          reduced
            ? { x: sx(0.7) - 230 }
            : {
                x: [
                  sx(0.7) - 230,
                  sx(1.8) - 230,
                  sx(0.05) - 230,
                  sx(0.7) - 230,
                ],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.6,
        }}
      >
        <path d="M222,372 L238,372 L230,384 Z" fill={INK.text} />
      </m.g>
      <Settings x={196} y={381} width={20} height={20} color={tone(60)} />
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
            icon: Thermometer,
            text: en
              ? "Controls creativity vs precision"
              : "Controla creatividad vs precisión",
            color: c,
          },
          {
            icon: Snowflake,
            text: en
              ? "T≈0: predictable, almost deterministic"
              : "T≈0: predecible, casi determinístico",
            color: COLD,
          },
          {
            icon: Flame,
            text: en
              ? "T=1: the model's original distribution, varied"
              : "T=1: distribución original del modelo, variada",
            color: HOT,
          },
          {
            icon: BarChart3,
            text: en
              ? "Works by dividing logits by T before softmax"
              : "Funciona dividiendo logits por T antes de softmax",
            color: MILD,
          },
          {
            icon: Settings,
            text: en
              ? "Combined with Top-P and Top-K"
              : "Se combina con Top-P y Top-K",
            color: c,
          },
          {
            icon: Lightbulb,
            text: en
              ? "For code: 0. Writing: 0.7. Poetry: 1.0"
              : "Para código: 0. Escritura: 0.7. Poesía: 1.0",
            color: MILD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
