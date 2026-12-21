import { m } from "motion/react";
import {
  AlertTriangle,
  Ban,
  BarChart3,
  Bot,
  Brain,
  Building2,
  ClipboardList,
  Code2,
  Coins,
  Drama,
  FileText,
  Globe,
  GraduationCap,
  Hospital,
  Lightbulb,
  MessageSquare,
  MessagesSquare,
  Repeat,
  Ruler,
  Scale,
  TrendingDown,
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
const GOLD = "hsl(45,80%,58%)";
const PURPLE = "hsl(270,60%,68%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnFineTuning() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Fine-Tuning (SFT)"
      subtitle={
        en
          ? "Teaching the model to be a chat assistant"
          : "Enseñar al modelo a ser un asistente de chat"
      }
      hue={200}
      sat={70}
      slides={[
        WhatSlide,
        FormatSlide,
        ChangesSlide,
        TypesSlide,
        CustomSlide,
        PitfallsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Base model → (examples) → chat model ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle sub="Supervised Fine-Tuning (SFT)">
        {en ? "What is Fine-Tuning?" : "¿Qué es Fine-Tuning?"}
      </SlideTitle>
      <Card
        x={60}
        y={98}
        w={260}
        h={96}
        r={14}
        delay={0.2}
        stroke="hsl(0,45%,32%)"
      >
        <text
          x="206"
          y="138"
          textAnchor="middle"
          fill={RED}
          fontSize="15"
          fontWeight="800"
        >
          Base Model
        </text>
        <text
          x="190"
          y="168"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "Autocompletes text" : "Autocompleta texto"}
        </text>
      </Card>
      <Bot x={100} y={122} width={22} height={22} color={RED} />
      <Card
        x={480}
        y={98}
        w={260}
        h={96}
        r={14}
        delay={1.2}
        stroke={c}
        fill={tone(6)}
        glow
      >
        <text
          x="626"
          y="138"
          textAnchor="middle"
          fill={c}
          fontSize="15"
          fontWeight="800"
        >
          Chat Model
        </text>
        <text
          x="610"
          y="168"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "Responds as assistant" : "Responde como asistente"}
        </text>
      </Card>
      <Pulse scale={1.12} duration={1.6} delay={1.4}>
        <MessageSquare x={520} y={122} width={22} height={22} color={c} />
      </Pulse>
      <FadeText
        x="400"
        y="136"
        textAnchor="middle"
        fill={c}
        fontSize="17"
        fontWeight="900"
        delay={0.6}
      >
        → SFT →
      </FadeText>
      {/* Q→A example cards being fed in */}
      {!reduced &&
        [0, 1, 2].map((k) => (
          <m.rect
            key={k}
            x={334}
            y={152}
            width="22"
            height="16"
            rx="3"
            fill={tone(30)}
            stroke={c}
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 1, 1, 0], x: [0, 40, 80, 110] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              delay: 0.8 + k * 0.55,
              ease: "linear",
            }}
          />
        ))}
      <ConceptList
        x={110}
        y={246}
        dy={48}
        delay={1.4}
        fontSize={14.5}
        items={[
          {
            icon: ClipboardList,
            text: en
              ? "Give examples of 'Question → Correct answer'"
              : "Dar ejemplos de 'Pregunta → Respuesta correcta'",
            color: c,
          },
          {
            icon: GraduationCap,
            text: en
              ? "Humans write thousands of ideal responses"
              : "Humanos escriben miles de respuestas ideales",
            color: PURPLE,
          },
          {
            icon: Wrench,
            text: en
              ? "Adjusts the pre-trained model's weights"
              : "Ajusta los pesos del modelo pre-entrenado",
            color: GREEN,
          },
          {
            icon: Coins,
            text: en
              ? "Much cheaper than pre-training (~$100K-$1M)"
              : "Mucho más barato que pre-entrenar (~$100K-$1M)",
            color: GOLD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. A training example, typed out, on top of a deck of thousands ───────────── */

function FormatSlide() {
  const { en } = useDeck();
  const rows = [
    {
      role: "system",
      text: en
        ? '"You are a helpful assistant..."'
        : '"Eres un asistente útil..."',
      color: "hsl(200,70%,60%)",
    },
    {
      role: "user",
      text: en ? '"What is photosynthesis?"' : '"¿Qué es la fotosíntesis?"',
      color: GREEN,
    },
    {
      role: "assistant",
      text: en
        ? '"Photosynthesis is the process by which plants..."'
        : '"La fotosíntesis es el proceso por el cual las plantas..."',
      color: GOLD,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Training Data Format" : "Formato de Datos de Entrenamiento"}
      </SlideTitle>
      {/* The deck behind: many more examples like this one */}
      {[3, 2, 1].map((k) => (
        <m.rect
          key={k}
          x={60 + k * 8}
          y={80 + k * 8}
          width="680"
          height="290"
          rx="14"
          fill={INK.panel}
          stroke={INK.stroke}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 - k * 0.12 }}
          transition={{ delay: 2.6 + (3 - k) * 0.15 }}
        />
      ))}
      {rows.map((r, i) => {
        const y = 80 + i * 98;
        const d = 0.2 + i * 0.7;
        return (
          <g key={r.role}>
            <Card
              x={60}
              y={y}
              w={680}
              h={82}
              r={12}
              delay={d}
              stroke={r.color}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <rect
                x="76"
                y={y + 12}
                width="96"
                height="24"
                rx="7"
                fill={r.color}
                fillOpacity="0.2"
                stroke={r.color}
              />
              <text
                x="124"
                y={y + 29}
                textAnchor="middle"
                fill={r.color}
                fontSize="12.5"
                fontWeight="800"
                fontFamily={MONO}
              >
                {r.role}
              </text>
            </m.g>
            <Typewriter
              x="84"
              y={y + 62}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.25}
              speed={40}
              text={r.text}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="410"
        textAnchor="middle"
        fill={INK.text}
        fontSize="14.5"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "Thousands of these conversation examples"
          : "Miles de estos ejemplos de conversación"}
      </FadeText>
      <FadeText
        x="400"
        y="438"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="13"
        delay={3}
      >
        {en
          ? "In multiple languages, tones, and formats"
          : "En múltiples idiomas, tonos y formatos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. What changes + a reply that switches formats ───────────── */

function ChangesSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cycle = (k: number) =>
    reduced ? { opacity: k === 0 ? 1 : 0 } : { opacity: [0, 1, 1, 0] };
  const tr = (k: number) =>
    reduced
      ? {}
      : {
          duration: 6,
          times: [0, 0.05, 0.3, 0.35],
          repeat: Infinity,
          delay: 1 + k * 2,
        };
  return (
    <g>
      <SlideTitle>
        {en ? "What Changes During SFT?" : "¿Qué cambia durante SFT?"}
      </SlideTitle>
      <ConceptList
        x={56}
        y={106}
        dy={56}
        delay={0.3}
        fontSize={13.5}
        items={[
          {
            icon: Drama,
            text: en
              ? "Learns to adopt a role (assistant, teacher, etc.)"
              : "Aprende a adoptar un rol (asistente, profesor, etc.)",
            color: PURPLE,
          },
          {
            icon: FileText,
            text: en
              ? "Learns formats: lists, code, tables, markdown"
              : "Aprende formatos: listas, código, tablas, markdown",
            color: c,
          },
          {
            icon: Globe,
            text: en
              ? "Learns to respond in the user's language"
              : "Aprende a responder en el idioma del usuario",
            color: GREEN,
          },
          {
            icon: Ban,
            text: en
              ? "Learns to reject dangerous requests"
              : "Aprende a rechazar requests peligrosos",
            color: RED,
          },
          {
            icon: MessagesSquare,
            text: en
              ? "Learns conversation turns (multi-turn)"
              : "Aprende turnos de conversación (multi-turn)",
            color: GOLD,
          },
          {
            icon: Ruler,
            text: en
              ? "Learns appropriate length and detail level"
              : "Aprende longitud y nivel de detalle apropiados",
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
      <Bot x={652} y={100} width={36} height={36} color={c} />
      <rect
        x="596"
        y="152"
        width="148"
        height="150"
        rx="12"
        fill={INK.panelHi}
        stroke={tone(40)}
      />
      {/* List */}
      <m.g initial={{ opacity: 0 }} animate={cycle(0)} transition={tr(0)}>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <circle cx="614" cy={178 + k * 30} r="4" fill={c} />
            <rect
              x="626"
              y={174 + k * 30}
              width={96 - (k % 2) * 24}
              height="8"
              rx="4"
              fill={tone(45)}
            />
          </g>
        ))}
      </m.g>
      {/* Code */}
      <m.g initial={{ opacity: 0 }} animate={cycle(1)} transition={tr(1)}>
        {[0, 1, 2, 3, 4].map((k) => (
          <rect
            key={k}
            x={610 + (k === 1 || k === 2 ? 16 : 0)}
            y={172 + k * 24}
            width={[70, 90, 60, 40, 30][k]}
            height="8"
            rx="4"
            fill={[PURPLE, GREEN, GOLD, GREEN, PURPLE][k]}
          />
        ))}
      </m.g>
      {/* Table */}
      <m.g initial={{ opacity: 0 }} animate={cycle(2)} transition={tr(2)}>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${r}-${col}`}
              x={608 + col * 44}
              y={168 + r * 30}
              width="40"
              height="24"
              rx="3"
              fill={r === 0 ? tone(35) : tone(18)}
              stroke={tone(45)}
              strokeWidth="0.6"
            />
          )),
        )}
      </m.g>
      <FlowDots
        path="M670,312 L670,396"
        count={3}
        dur={1.2}
        r={3}
        color={c}
        delay={1}
      />
      <Globe x={656} y={372} width={28} height={28} color={GREEN} />
    </g>
  );
}

/* ───────────── 3. Types of fine-tuning: how much of the network gets trained ───────────── */

function WeightGrid({
  x,
  y,
  lit,
  small,
  color,
  delay,
}: {
  x: number;
  y: number;
  lit: (r: number, c: number) => boolean;
  small?: boolean;
  color: string;
  delay: number;
}) {
  const { reduced } = useDeck();
  const s = small ? 13 : 17;
  return (
    <g>
      {Array.from({ length: 21 }).map((_, k) => {
        const r = Math.floor(k / 7);
        const c = k % 7;
        const on = lit(r, c);
        return (
          <m.rect
            key={k}
            x={x + c * (s + 3)}
            y={y + r * (s + 3)}
            width={s}
            height={s}
            rx="3"
            fill={on ? color : INK.panelHi}
            initial={{ opacity: 0 }}
            animate={
              on && !reduced ? { opacity: [0.35, 1, 0.35] } : { opacity: 1 }
            }
            transition={
              on && !reduced
                ? {
                    duration: 1.6,
                    repeat: Infinity,
                    delay: delay + (r + c) * 0.06,
                  }
                : { delay }
            }
          />
        );
      })}
    </g>
  );
}

function TypesSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      name: en ? "Full Fine-Tuning" : "Fine-Tuning Completo",
      desc: en
        ? "Adjusts ALL model weights"
        : "Ajusta TODOS los pesos del modelo",
      coins: 3,
      color: RED,
      lit: () => true,
    },
    {
      name: "LoRA",
      desc: en
        ? "Only adjusts small added matrices"
        : "Solo ajusta matrices pequeñas añadidas",
      coins: 1,
      color: GREEN,
      lit: (_r: number, c: number) => c === 6,
    },
    {
      name: "QLoRA",
      desc: en
        ? "LoRA + quantization (even cheaper)"
        : "LoRA + cuantización (aún más barato)",
      coins: 1,
      color: "hsl(160,65%,55%)",
      lit: (_r: number, c: number) => c === 6,
      small: true,
    },
    {
      name: "Prefix Tuning",
      desc: en
        ? "Only adjusts virtual tokens at the start"
        : "Solo ajusta tokens virtuales al inicio",
      coins: 1,
      color: "hsl(200,65%,62%)",
      lit: (_r: number, c: number) => c === 0,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Types of Fine-Tuning" : "Tipos de Fine-Tuning"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 82 + i * 84;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={70}
              r={14}
              delay={d}
              stroke={r.color}
            />
            <FadeText
              x="62"
              y={y + 30}
              fill={r.color}
              fontSize="15"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.name}
            </FadeText>
            <FadeText
              x="62"
              y={y + 52}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            <WeightGrid
              x={430}
              y={y + (r.small ? 13 : 7)}
              lit={r.lit}
              small={r.small}
              color={r.color}
              delay={d + 0.4}
            />
            {Array.from({ length: r.coins }).map((_, k) => (
              <m.g
                key={k}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 12,
                  delay: d + 0.6 + k * 0.15,
                }}
              >
                <Coins
                  x={706 - k * 26}
                  y={y + 23}
                  width={22}
                  height={22}
                  color={GOLD}
                />
              </m.g>
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "LoRA: trains <1% of the parameters, close to full fine-tuning"
          : "LoRA: entrena <1% de los parámetros, cerca del fine-tuning completo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Custom fine-tuning: a general brain becomes a specialist ───────────── */

function CustomSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows: {
    icon: LucideIcon;
    domain: string;
    desc: string;
    color: string;
  }[] = [
    {
      icon: Hospital,
      domain: en ? "Medical" : "Médico",
      desc: en
        ? "Fine-tuned with medical literature and clinical guides"
        : "Fine-tuned con literatura médica y guías clínicas",
      color: RED,
    },
    {
      icon: Scale,
      domain: "Legal",
      desc: en
        ? "Trained with jurisprudence and laws"
        : "Entrenado con jurisprudencia y leyes",
      color: GOLD,
    },
    {
      icon: Code2,
      domain: en ? "Code" : "Código",
      desc: en
        ? "Specialized in programming languages"
        : "Especializado en lenguajes de programación",
      color: PURPLE,
    },
    {
      icon: BarChart3,
      domain: en ? "Finance" : "Finanzas",
      desc: en
        ? "Financial analysis and compliance"
        : "Análisis financiero y compliance",
      color: GREEN,
    },
    {
      icon: GraduationCap,
      domain: en ? "Education" : "Educación",
      desc: en
        ? "Adapted as a personalized tutor"
        : "Adaptado como tutor personalizado",
      color: c,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Custom Fine-Tuning" : "Fine-Tuning Personalizado"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        const cy = y + 28;
        return (
          <g key={r.domain}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={tone(22)}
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
            <FadeText
              x="102"
              y={y + 24}
              fill={r.color}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.domain}
            </FadeText>
            <FadeText
              x="102"
              y={y + 45}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            <Brain
              x={612}
              y={cy - 11}
              width={22}
              height={22}
              color={INK.muted}
            />
            <FlowDots
              path={`M640,${cy} L692,${cy}`}
              count={2}
              dur={1}
              r={2.8}
              color={r.color}
              delay={d + 0.5}
            />
            <Reveal from="scale" delay={d + 0.6}>
              <circle
                cx="718"
                cy={cy}
                r="16"
                fill={INK.panelHi}
                stroke={r.color}
                strokeWidth="1.5"
              />
              <r.icon
                x={709}
                y={cy - 9}
                width={18}
                height={18}
                color={r.color}
              />
            </Reveal>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Pitfalls + an overfitting chart ───────────── */

function PitfallsSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const train = "M604,140 C640,250 680,330 750,370";
  const val = "M604,150 C640,250 660,290 680,292 S730,240 750,200";
  return (
    <g>
      <SlideTitle>{en ? "SFT Pitfalls" : "Problemas del SFT"}</SlideTitle>
      <ConceptList
        x={56}
        y={106}
        dy={56}
        delay={0.3}
        fontSize={13.5}
        items={[
          {
            icon: AlertTriangle,
            text: en
              ? "Catastrophic forgetting: forgets prior knowledge"
              : "Catastrophic forgetting: olvida lo que sabía antes",
            color: RED,
          },
          {
            icon: TrendingDown,
            text: en
              ? "Overfitting: memorizes instead of generalizing"
              : "Overfitting: memoriza en vez de generalizar",
            color: GOLD,
          },
          {
            icon: Drama,
            text: en
              ? "Mode collapse: very uniform responses"
              : "Mode collapse: respuestas muy uniformes",
            color: PURPLE,
          },
          {
            icon: BarChart3,
            text: en
              ? "Data quality is CRUCIAL"
              : "Calidad de datos es CRUCIAL",
            color: c,
          },
          {
            icon: Repeat,
            text: en ? "Garbage in → garbage out" : "Garbage in → garbage out",
            color: RED,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Solution: start with few high-quality data"
              : "Solución: empezar con pocos datos de alta calidad",
            color: GREEN,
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
      <line x1="598" y1="110" x2="598" y2="390" stroke={INK.dim} />
      <line x1="598" y1="390" x2="750" y2="390" stroke={INK.dim} />
      <DrawPath
        d={train}
        stroke={GREEN}
        strokeWidth="2.5"
        delay={0.8}
        duration={1.6}
      />
      <DrawPath
        d={val}
        stroke={RED}
        strokeWidth="2.5"
        delay={1}
        duration={1.6}
      />
      <FadeText
        x="700"
        y="410"
        textAnchor="middle"
        fill={GREEN}
        fontSize="12"
        fontWeight="700"
        delay={2.4}
      >
        train
      </FadeText>
      <FadeText
        x="636"
        y="410"
        textAnchor="middle"
        fill={RED}
        fontSize="12"
        fontWeight="700"
        delay={2.4}
      >
        test
      </FadeText>
      <Reveal from="scale" delay={2.6}>
        <AlertTriangle x={670} y={250} width={22} height={22} color={GOLD} />
      </Reveal>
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
            icon: GraduationCap,
            text: en
              ? "Training with question→answer examples"
              : "Entrenamiento con ejemplos pregunta→respuesta",
            color: c,
          },
          {
            icon: MessageSquare,
            text: en
              ? "Converts base model into chat assistant"
              : "Convierte base model en asistente de chat",
            color: c,
          },
          {
            icon: Wrench,
            text: en
              ? "LoRA: close results for a fraction of the cost"
              : "LoRA: resultados cercanos con una fracción del costo",
            color: GREEN,
          },
          {
            icon: Building2,
            text: en
              ? "Companies use it to specialize models"
              : "Empresas lo usan para especializar modelos",
            color: PURPLE,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Risk: overfitting and catastrophic forgetting"
              : "Riesgo: overfitting y catastrophic forgetting",
            color: RED,
          },
          {
            icon: BarChart3,
            text: en
              ? "Data quality > data quantity"
              : "Calidad de datos > cantidad de datos",
            color: GOLD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
