import { m } from "motion/react";
import {
  AlertTriangle,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  Coins,
  Globe,
  Lightbulb,
  RefreshCw,
  Ruler,
  Scale,
  Shield,
  Smile,
  Target,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  Users,
  VenetianMask,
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
  FadeText,
  FlowDots,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
  wrapWords,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const GOLD = "hsl(45,80%,58%)";
const BLUE = "hsl(210,70%,62%)";

export function LearnRLHF() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="RLHF"
      subtitle={
        en
          ? "Humans rate responses to align AI"
          : "Humanos califican respuestas para alinear la IA"
      }
      hue={300}
      sat={60}
      slides={[
        WhatSlide,
        ProcessSlide,
        CompareSlide,
        RewardSlide,
        ImpactSlide,
        ProblemsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A person votes between two answers ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  return (
    <g>
      <SlideTitle sub="Reinforcement Learning from Human Feedback">
        {en ? "What is RLHF?" : "¿Qué es RLHF?"}
      </SlideTitle>
      <ConceptList
        x={56}
        y={122}
        dy={54}
        delay={0.3}
        fontSize={13.5}
        items={[
          {
            icon: Users,
            text: en
              ? "Humans rate AI responses"
              : "Humanos califican respuestas de la IA",
            color: c,
          },
          {
            icon: BarChart3,
            text: en
              ? "Useful/not useful, safe/risky, accurate/incorrect"
              : "Útil/no útil, segura/riesgosa, precisa/incorrecta",
            color: BLUE,
          },
          {
            icon: Target,
            text: en
              ? "The model learns which responses humans prefer"
              : "El modelo aprende qué respuestas prefieren los humanos",
            color: GREEN,
          },
          {
            icon: Wrench,
            text: en
              ? "Phase 3 of training (after SFT)"
              : "Fase 3 del entrenamiento (después de SFT)",
            color: c,
          },
          {
            icon: Lightbulb,
            text: en
              ? "What makes ChatGPT 'friendly' and 'helpful'"
              : "Lo que hace que ChatGPT sea 'amable' y 'útil'",
            color: GOLD,
          },
          {
            icon: Trophy,
            text: en
              ? "The secret ingredient from GPT-3 → ChatGPT"
              : "El ingrediente secreto de GPT-3 → ChatGPT",
            color: GOLD,
          },
        ]}
      />
      <Card
        x={580}
        y={96}
        w={180}
        h={330}
        r={16}
        delay={0.4}
        stroke={tone(30)}
        fill={tone(5)}
      />
      <Person x={670} y={136} s={0.9} delay={0.6} />
      {["A", "B"].map((label, k) => {
        const y = 250 + k * 80;
        const good = k === 0;
        return (
          <g key={label}>
            <Card
              x={598}
              y={y}
              w={104}
              h={56}
              r={10}
              delay={0.8 + k * 0.2}
              stroke={good ? GREEN : RED}
            />
            <text
              x={614}
              y={y + 33}
              fill={good ? GREEN : RED}
              fontSize="16"
              fontWeight="900"
            >
              {label}
            </text>
            {[0, 1].map((l) => (
              <rect
                key={l}
                x={636}
                y={y + 18 + l * 14}
                width={50 - l * 14}
                height="7"
                rx="3.5"
                fill={INK.dim}
              />
            ))}
            <m.g
              initial={{ scale: 0 }}
              animate={
                reduced
                  ? { scale: 1 }
                  : {
                      scale: [0, 1.25, 1],
                      rotate: good ? [0, -15, 0] : [0, 15, 0],
                    }
              }
              transition={{
                duration: 0.6,
                delay: 1.6 + k * 0.4,
                repeat: reduced ? 0 : Infinity,
                repeatDelay: 2.4,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {good ? (
                <ThumbsUp
                  x={712}
                  y={y + 16}
                  width={26}
                  height={26}
                  color={GREEN}
                />
              ) : (
                <ThumbsDown
                  x={712}
                  y={y + 16}
                  width={26}
                  height={26}
                  color={RED}
                />
              )}
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 1. The process loop ───────────── */

function ProcessSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const steps: { icon: LucideIcon; text: string }[] = [
    {
      icon: Bot,
      text: en
        ? "Model generates 2+ responses to same prompt"
        : "El modelo genera 2+ respuestas al mismo prompt",
    },
    {
      icon: Users,
      text: en
        ? "Humans compare and choose the best"
        : "Humanos comparan y eligen la mejor",
    },
    {
      icon: BarChart3,
      text: en
        ? "A 'Reward Model' is trained with those preferences"
        : "Se entrena un 'Reward Model' con esas preferencias",
    },
    {
      icon: Target,
      text: en
        ? "Main model maximizes reward (PPO)"
        : "El modelo principal maximiza la recompensa (PPO)",
    },
    {
      icon: RefreshCw,
      text: en ? "Repeats thousands of times" : "Se repite miles de veces",
    },
  ];
  const ring = [Bot, Users, BarChart3, Target];
  const R = 62;
  const cx = 670;
  const cy = 244;
  return (
    <g>
      <SlideTitle>{en ? "The Process" : "El Proceso"}</SlideTitle>
      {steps.map((s, i) => {
        const y = 80 + i * 68;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.text}>
            <Card
              x={40}
              y={y}
              w={520}
              h={54}
              r={12}
              delay={d}
              stroke={tone(28)}
              fill={tone(5)}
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
                cx="68"
                cy={y + 27}
                r="15"
                fill={tone(14)}
                stroke={c}
                strokeWidth="1.5"
              />
              <text
                x="68"
                y={y + 32}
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
              x={106}
              y={y + 27}
              size={28}
              color={c}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x="132"
              y={y + 32}
              fill={INK.text}
              fontSize="13"
              delay={d + 0.2}
            >
              {s.text}
            </FadeText>
          </g>
        );
      })}
      <Card
        x={580}
        y={80}
        w={180}
        h={330}
        r={16}
        delay={0.3}
        stroke={tone(30)}
        fill={tone(5)}
      />
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="none"
        stroke={tone(35)}
        strokeWidth="2"
        strokeDasharray="5 6"
      />
      {ring.map((Icon, k) => {
        const a = -Math.PI / 2 + (k * Math.PI) / 2;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        return (
          <Reveal key={k} from="scale" delay={0.8 + k * 0.3}>
            <circle
              cx={x}
              cy={y}
              r="19"
              fill={INK.panelHi}
              stroke={c}
              strokeWidth="1.5"
            />
            <Icon x={x - 10} y={y - 10} width={20} height={20} color={c} />
          </Reveal>
        );
      })}
      <FlowDots
        path={`M${cx},${cy - R} A${R},${R} 0 1,1 ${cx - 0.1},${cy - R}`}
        count={2}
        dur={4}
        r={4.5}
        color={GOLD}
        delay={2}
      />
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={
          reduced
            ? { delay: 2 }
            : {
                opacity: { delay: 2 },
                rotate: { duration: 4, repeat: Infinity, ease: "linear" },
              }
        }
      >
        <RefreshCw
          x={cx - 14}
          y={cy - 14}
          width={28}
          height={28}
          color={tone(50)}
        />
      </m.g>
      <CountUp
        x={cx}
        y="372"
        textAnchor="middle"
        fill={c}
        fontSize="16"
        fontWeight="900"
        prefix="×"
        to={1000}
        grouping
        delay={2}
        duration={3}
      />
    </g>
  );
}

/* ───────────── 2. A vs B: one answer gets picked ───────────── */

function CompareSlide() {
  const { en, tone, reduced } = useDeck();
  const cards = [
    {
      x: 40,
      good: true,
      title: en ? "Response A (preferred)" : "Respuesta A (preferida)",
      text: en
        ? '"Think of particles as tiny balls that can be in many places at once..."'
        : '"Imagina las partículas como bolitas que pueden estar en muchos lugares a la vez..."',
      tags: en
        ? "✓ Simple ✓ Accurate ✓ Engaging"
        : "✓ Simple ✓ Precisa ✓ Interesante",
    },
    {
      x: 410,
      good: false,
      title: en ? "Response B (rejected)" : "Respuesta B (rechazada)",
      text: en
        ? '"Quantum mechanics is a fundamental theory in physics that describes nature at..."'
        : '"La mecánica cuántica es una teoría fundamental en física que describe la naturaleza a..."',
      tags: en
        ? "✗ Too technical ✗ Not engaging"
        : "✗ Muy técnica ✗ No es interesante",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Comparison Example" : "Ejemplo de Comparación"}
      </SlideTitle>
      <Typewriter
        x="400"
        y="86"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={0.2}
        speed={30}
        text={`"${en ? "Explain quantum physics simply" : "Explica la física cuántica de forma simple"}"`}
      />
      {cards.map((cd, i) => {
        const d = 0.9 + i * 0.4;
        const col = cd.good ? GREEN : RED;
        return (
          <m.g
            key={cd.title}
            initial={{ opacity: 1 }}
            animate={cd.good || reduced ? { opacity: 1 } : { opacity: 0.55 }}
            transition={{ delay: 3, duration: 0.6 }}
          >
            <Card
              x={cd.x}
              y={104}
              w={350}
              h={196}
              r={14}
              delay={d}
              stroke={col}
              fill={cd.good ? "hsl(140,40%,5%)" : "hsl(0,40%,5%)"}
              glow={cd.good}
            />
            {cd.good ? (
              <ThumbsUp
                x={cd.x + 20}
                y={118}
                width={20}
                height={20}
                color={col}
              />
            ) : (
              <ThumbsDown
                x={cd.x + 20}
                y={118}
                width={20}
                height={20}
                color={col}
              />
            )}
            <FadeText
              x={cd.x + 50}
              y="134"
              fill={col}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {cd.title}
            </FadeText>
            {wrapWords(cd.text, 40).map((line, k) => (
              <FadeText
                key={k}
                x={cd.x + 24}
                y={168 + k * 22}
                fill={INK.body}
                fontSize="12.5"
                delay={d + 0.2 + k * 0.1}
              >
                {line}
              </FadeText>
            ))}
            <FadeText
              x={cd.x + 24}
              y="280"
              fill={col}
              fontSize="12.5"
              fontWeight="700"
              delay={d + 0.6}
            >
              {cd.tags}
            </FadeText>
          </m.g>
        );
      })}
      <Reveal from="scale" delay={2.6}>
        {/* Left of the prompt line above (which starts at x≈219 in ES), not under it */}
        <circle
          cx="180"
          cy="104"
          r="15"
          fill={INK.bg}
          stroke={GREEN}
          strokeWidth="2"
        />
        <CheckCircle2 x={170} y={94} width={20} height={20} color={GREEN} />
      </Reveal>
      {/* The preference flows into the reward model */}
      <DrawLine
        x1={215}
        y1={304}
        x2={370}
        y2={356}
        stroke={GREEN}
        strokeWidth="2"
        strokeDasharray="5 4"
        delay={3.2}
        duration={0.5}
      />
      <FlowDots
        path="M215,304 L370,356"
        count={2}
        dur={1.1}
        r={3.5}
        color={GREEN}
        delay={3.7}
      />
      <Reveal from="scale" delay={3.6}>
        <circle
          cx="400"
          cy="366"
          r="26"
          fill={tone(12)}
          stroke={tone(60)}
          strokeWidth="2"
        />
        <BarChart3 x={386} y={352} width={28} height={28} color={tone(70)} />
      </Reveal>
      <FadeText
        x="400"
        y="430"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={3.8}
      >
        {en
          ? "This preference trains the Reward Model"
          : "Esta preferencia entrena el Modelo de Recompensa"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. The reward model scores a response ───────────── */

function RewardSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const boxes: { icon: LucideIcon; label: string }[] = [
    { icon: Brain, label: en ? "Response" : "Respuesta" },
    { icon: BarChart3, label: "Reward Model" },
    { icon: Trophy, label: "" },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "The Reward Model" : "El Modelo de Recompensa"}
      </SlideTitle>
      {boxes.map((b, i) => {
        const x = 150 + i * 250;
        const d = 0.2 + i * 0.4;
        return (
          <g key={i}>
            <Card
              x={x - 76}
              y={90}
              w={152}
              h={96}
              r={14}
              delay={d}
              stroke={tone(40)}
              fill={tone(6)}
              glow={i === 2}
            />
            <IconBadge
              icon={b.icon}
              x={x}
              y={122}
              size={36}
              color={i === 2 ? GOLD : c}
              delay={d + 0.1}
              ripple={i === 2}
            />
            {i < 2 ? (
              <FadeText
                x={x}
                y="170"
                textAnchor="middle"
                fill={INK.text}
                fontSize="13.5"
                fontWeight="700"
                delay={d + 0.15}
              >
                {b.label}
              </FadeText>
            ) : (
              <CountUp
                x={x}
                y="170"
                textAnchor="middle"
                fill={GOLD}
                fontSize="14"
                fontWeight="900"
                prefix="Score: "
                to={0.87}
                decimals={2}
                delay={d + 0.3}
                duration={1.4}
              />
            )}
            {i < 2 && (
              <FlowDots
                path={`M${x + 78},138 L${x + 172},138`}
                count={3}
                dur={0.9}
                r={3.5}
                color={c}
                delay={d + 0.3}
              />
            )}
          </g>
        );
      })}
      <rect x="574" y="198" width="152" height="10" rx="5" fill={INK.panelHi} />
      <GrowBar
        x={574}
        y={198}
        w={132}
        h={10}
        r={5}
        fill={GOLD}
        delay={1.3}
        duration={1.4}
      />
      <ConceptList
        x={100}
        y={264}
        dy={50}
        delay={1.6}
        fontSize={14.5}
        items={[
          {
            icon: Brain,
            text: en
              ? "A separate model trained with human preferences"
              : "Es un modelo separado entrenado con preferencias humanas",
            color: c,
          },
          {
            icon: BarChart3,
            text: en
              ? "Assigns a numeric score to each response"
              : "Asigna un score numérico a cada respuesta",
            color: BLUE,
          },
          {
            icon: Target,
            text: en
              ? "The main model tries to maximize that score"
              : "El modelo principal intenta maximizar ese score",
            color: GREEN,
          },
          {
            icon: Scale,
            text: en
              ? "PPO (Proximal Policy Optimization) is the algorithm"
              : "PPO (Proximal Policy Optimization) es el algoritmo",
            color: GOLD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Impact: diverging bars ───────────── */

function ImpactSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const rows: { icon: LucideIcon; text: string; delta: number }[] = [
    {
      icon: CheckCircle2,
      text: en
        ? "More useful and relevant responses"
        : "Respuestas más útiles y relevantes",
      delta: 40,
    },
    {
      icon: Shield,
      text: en
        ? "Reduces toxic and harmful content"
        : "Reduce contenido tóxico y dañino",
      delta: -80,
    },
    {
      icon: Smile,
      text: en ? "Friendly and professional tone" : "Tono amable y profesional",
      delta: 60,
    },
    {
      icon: Ruler,
      text: en
        ? "Better instruction following"
        : "Mejor seguimiento de instrucciones",
      delta: 50,
    },
    {
      icon: Target,
      text: en
        ? "Fewer hallucinations (but doesn't eliminate them)"
        : "Menos alucinaciones (pero no las elimina)",
      delta: -30,
    },
  ];
  const mid = 590;
  return (
    <g>
      <SlideTitle>{en ? "Impact of RLHF" : "Impacto del RLHF"}</SlideTitle>
      <line
        x1={mid}
        y1={84}
        x2={mid}
        y2={420}
        stroke={INK.dim}
        strokeDasharray="3 4"
      />
      {rows.map((r, i) => {
        const y = 84 + i * 68;
        const d = 0.2 + i * 0.2;
        const up = r.delta > 0;
        const w = Math.abs(r.delta) * 0.75;
        return (
          <g key={r.text}>
            <Card
              x={40}
              y={y}
              w={480}
              h={54}
              r={12}
              delay={d}
              stroke={tone(22)}
            />
            <IconBadge
              icon={r.icon}
              x={70}
              y={y + 27}
              size={30}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="96"
              y={y + 32}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            <m.rect
              x={up ? mid : mid - w}
              y={y + 18}
              height="18"
              rx="4"
              fill={up ? GREEN : tone(55)}
              initial={{ width: 0, x: mid }}
              animate={{ width: w, x: up ? mid : mid - w }}
              transition={{ duration: 0.9, delay: d + 0.4, ease: "easeOut" }}
            />
            <m.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 1.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <rect
                x="676"
                y={y + 11}
                width="70"
                height="32"
                rx="8"
                fill={tone(10)}
                stroke={tone(40)}
              />
              <CountUp
                x="711"
                y={y + 32}
                textAnchor="middle"
                fill={c}
                fontSize="13.5"
                fontWeight="900"
                prefix={up ? "+" : "-"}
                suffix="%"
                to={Math.abs(r.delta)}
                delay={d + 1.1}
                duration={0.8}
              />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Problems + reward hacking: score up, quality down ───────────── */

function ProblemsSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const loop = {
    duration: 3.5,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const,
    delay: 1.4,
  };
  return (
    <g>
      <SlideTitle>
        {en ? "Problems with RLHF" : "Problemas del RLHF"}
      </SlideTitle>
      <ConceptList
        x={56}
        y={106}
        dy={56}
        delay={0.3}
        fontSize={13.5}
        items={[
          {
            icon: VenetianMask,
            text: en
              ? "Sycophancy: model tells you what you want to hear"
              : "Sycophancy: el modelo dice lo que quieres oír",
            color: RED,
          },
          {
            icon: Smile,
            text: en
              ? "Too nice: doesn't correct user errors"
              : "Demasiado amable: no corrige errores del usuario",
            color: GOLD,
          },
          {
            icon: Coins,
            text: en
              ? "Expensive: requires thousands of human evaluators"
              : "Costoso: requiere miles de evaluadores humanos",
            color: GOLD,
          },
          {
            icon: Globe,
            text: en
              ? "Cultural bias: mostly English-speaking evaluators"
              : "Sesgo cultural: evaluadores mayormente anglosajones",
            color: BLUE,
          },
          {
            icon: Scale,
            text: en
              ? "Subjective: what is 'the best' response?"
              : "Subjetivo: ¿qué es 'la mejor' respuesta?",
            color: c,
          },
          {
            icon: RefreshCw,
            text: en
              ? "Reward hacking: model exploits the reward model"
              : "Reward hacking: el modelo explota el reward model",
            color: RED,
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
      {[
        { x: 610, icon: Trophy, color: GOLD, up: true },
        { x: 700, icon: CheckCircle2, color: RED, up: false },
      ].map((b) => (
        <g key={b.x}>
          <rect
            x={b.x}
            y={160}
            width="30"
            height="190"
            rx="6"
            fill={INK.panelHi}
          />
          <m.rect
            x={b.x}
            width="30"
            rx="6"
            fill={b.color}
            initial={{ y: 310, height: 40 }}
            animate={
              reduced
                ? { y: b.up ? 180 : 320, height: b.up ? 170 : 30 }
                : b.up
                  ? { y: [300, 170], height: [50, 180] }
                  : { y: [190, 320], height: [160, 30] }
            }
            transition={reduced ? { delay: 1 } : loop}
          />
          <b.icon x={b.x + 3} y={362} width={24} height={24} color={b.color} />
        </g>
      ))}
      <Pulse scale={1.15} duration={1.2} delay={2}>
        <AlertTriangle x={657} y={240} width={26} height={26} color={RED} />
      </Pulse>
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
            icon: Users,
            text: en
              ? "Humans rate to shape behavior"
              : "Humanos califican para moldear el comportamiento",
            color: c,
          },
          {
            icon: BarChart3,
            text: en
              ? "Reward Model learns human preferences"
              : "Reward Model aprende preferencias humanas",
            color: BLUE,
          },
          {
            icon: Target,
            text: en
              ? "PPO optimizes model responses"
              : "PPO optimiza respuestas del modelo",
            color: GREEN,
          },
          {
            icon: Shield,
            text: en
              ? "Reduces toxicity and improves usefulness"
              : "Reduce toxicidad y mejora utilidad",
            color: GREEN,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Risk: sycophancy and reward hacking"
              : "Riesgo: sycophancy y reward hacking",
            color: RED,
          },
          {
            icon: Coins,
            text: en
              ? "Expensive with cultural biases"
              : "Costoso y con sesgos culturales",
            color: GOLD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
