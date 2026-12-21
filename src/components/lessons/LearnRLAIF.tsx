import { m } from "motion/react";
import {
  AlertTriangle,
  Bot,
  Building2,
  Check,
  FileText,
  Globe,
  RefreshCw,
  Ruler,
  Scale,
  ScrollText,
  Telescope,
  ThumbsDown,
  ThumbsUp,
  Users,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const GOLD = "hsl(45,80%,58%)";
const PINK = "hsl(300,60%,66%)";
const BLUE = "hsl(210,70%,62%)";

export function LearnRLAIF() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="RLAIF (Constitutional AI)"
      subtitle={
        en
          ? "Using another AI to align the model"
          : "Usar otra IA para alinear al modelo"
      }
      hue={170}
      sat={60}
      slides={[
        WhatSlide,
        ConstitutionSlide,
        HowSlide,
        VersusSlide,
        RisksSlide,
        BeyondSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. An AI judge reads the rules and grades answers ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  return (
    <g>
      <SlideTitle sub="Reinforcement Learning from AI Feedback">
        {en ? "What is RLAIF?" : "¿Qué es RLAIF?"}
      </SlideTitle>
      <ConceptList
        x={56}
        y={122}
        dy={54}
        delay={0.3}
        fontSize={13.5}
        items={[
          {
            icon: Bot,
            text: en
              ? "AI rates responses instead of humans"
              : "IA califica respuestas en vez de humanos",
            color: c,
          },
          {
            icon: ScrollText,
            text: en
              ? "Based on a 'constitution' of ethical rules"
              : "Basado en una 'constitución' de reglas éticas",
            color: GOLD,
          },
          {
            icon: Zap,
            text: en
              ? "Faster and cheaper than RLHF"
              : "Más rápido y barato que RLHF",
            color: GOLD,
          },
          {
            icon: Building2,
            text: en
              ? "Popularized by Anthropic: 'Constitutional AI' (2022)"
              : "Popularizado por Anthropic: 'Constitutional AI' (2022)",
            color: BLUE,
          },
          {
            icon: Ruler,
            text: en
              ? 'Rules: "be honest", "don\'t help harm"'
              : 'Reglas: "sé honesto", "no ayudes a dañar"',
            color: c,
          },
          {
            icon: RefreshCw,
            text: en
              ? "Humans write the rules; the AI does the evaluations"
              : "Humanos escriben las reglas; la IA hace las evaluaciones",
            color: GREEN,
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
      <Pulse scale={1.08} duration={1.8} delay={0.6}>
        <Bot x={640} y={110} width={60} height={60} color={c} />
      </Pulse>
      <m.g
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 0.8 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <ScrollText x={704} y={150} width={28} height={28} color={GOLD} />
      </m.g>
      {[0, 1, 2].map((k) => {
        const y = 210 + k * 68;
        const ok = k !== 1;
        return (
          <g key={k}>
            <Card
              x={598}
              y={y}
              w={100}
              h={50}
              r={10}
              delay={1 + k * 0.2}
              stroke={INK.stroke}
            />
            {[0, 1].map((l) => (
              <rect
                key={l}
                x={612}
                y={y + 16 + l * 13}
                width={70 - l * 20}
                height="7"
                rx="3.5"
                fill={INK.dim}
              />
            ))}
            <m.g
              initial={{ scale: 0 }}
              animate={reduced ? { scale: 1 } : { scale: [0, 1.25, 1] }}
              transition={{
                duration: 0.4,
                delay: 1.8 + k * 0.5,
                repeat: reduced ? 0 : Infinity,
                repeatDelay: 2.6,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {ok ? (
                <Check
                  x={710}
                  y={y + 12}
                  width={26}
                  height={26}
                  color={GREEN}
                />
              ) : (
                <X x={710} y={y + 12} width={26} height={26} color={RED} />
              )}
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 1. A scroll unrolls; each principle gets ticked ───────────── */

function ConstitutionSlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
  const items = [
    en
      ? "Be honest and don't make up information"
      : "Sé honesto y no inventes información",
    en
      ? "Don't help plan illegal activities"
      : "No ayudes a planear actividades ilegales",
    en ? "Respect people's privacy" : "Respeta la privacidad de las personas",
    en
      ? "Avoid racial, gender biases, etc."
      : "Evita sesgos raciales, de género, etc.",
    en ? "Admit when you don't know something" : "Admite cuando no sabes algo",
    en
      ? "Don't generate inappropriate content for minors"
      : "No generes contenido para menores inapropiado",
  ];
  return (
    <g>
      <SlideTitle>{en ? "The Constitution" : "La Constitución"}</SlideTitle>
      <m.g
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        style={{ transformOrigin: "50% 0%" }}
      >
        <rect
          x="120"
          y="88"
          width="560"
          height="340"
          rx="10"
          fill="hsl(40,25%,9%)"
          stroke={GOLD}
          strokeWidth="1.5"
        />
      </m.g>
      <rect
        x="108"
        y="78"
        width="584"
        height="16"
        rx="8"
        fill="hsl(40,40%,22%)"
        stroke={GOLD}
      />
      <m.rect
        x={108}
        width="584"
        height="16"
        rx="8"
        fill="hsl(40,40%,22%)"
        stroke={GOLD}
        initial={{ y: 78 }}
        animate={{ y: 424 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      />
      <Reveal from="up" delay={1}>
        <ScrollText x={232} y={108} width={22} height={22} color={GOLD} />
        <text
          x="412"
          y="125"
          textAnchor="middle"
          fill={GOLD}
          fontSize="16.5"
          fontWeight="900"
        >
          {en ? "Constitutional Principles" : "Principios Constitucionales"}
        </text>
      </Reveal>
      {items.map((t, i) => {
        const y = 170 + i * 42;
        const d = 1.2 + i * 0.3;
        return (
          <g key={t}>
            <FadeText
              x="160"
              y={y}
              fill={GOLD}
              fontSize="14"
              fontWeight="900"
              delay={d}
            >
              {`${i + 1}.`}
            </FadeText>
            <FadeText
              x="188"
              y={y}
              fill={INK.text}
              fontSize="14"
              delay={d + 0.05}
            >
              {t}
            </FadeText>
            <m.g
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 11,
                delay: d + 0.25,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <Check x={638} y={y - 15} width={20} height={20} color={c} />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 2. How it works: a self-improvement loop ───────────── */

function HowSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const steps: { icon: LucideIcon; text: string }[] = [
    {
      icon: ScrollText,
      text: en
        ? "Constitution with ethical principles is defined"
        : "Se define la constitución con principios éticos",
    },
    {
      icon: Bot,
      text: en
        ? "The model generates responses"
        : "El modelo genera respuestas",
    },
    {
      icon: Scale,
      text: en
        ? "Another AI evaluates them against the constitution"
        : "Otra IA las evalúa según la constitución",
    },
    {
      icon: FileText,
      text: en
        ? "The AI explains WHY one is better (critique)"
        : "La IA explica POR QUÉ una es mejor (critique)",
    },
    {
      icon: Wrench,
      text: en
        ? "The model adjusts based on that evaluation"
        : "El modelo se ajusta con esa evaluación",
    },
    {
      icon: RefreshCw,
      text: en
        ? "Repeats: continuous self-improvement"
        : "Se repite: auto-mejora continua",
    },
  ];
  const loop = "M606,389 C700,389 700,157 606,157";
  return (
    <g>
      <SlideTitle>{en ? "How It Works" : "¿Cómo funciona?"}</SlideTitle>
      {steps.map((s, i) => {
        const y = 76 + i * 58;
        const d = 0.2 + i * 0.25;
        return (
          <g key={s.text}>
            <Card
              x={40}
              y={y}
              w={560}
              h={46}
              r={11}
              delay={d}
              stroke={tone(26)}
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
                cx="66"
                cy={y + 23}
                r="14"
                fill={tone(14)}
                stroke={c}
                strokeWidth="1.5"
              />
              <text
                x="66"
                y={y + 28}
                textAnchor="middle"
                fill={c}
                fontSize="13"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <IconBadge
              icon={s.icon}
              x={102}
              y={y + 23}
              size={26}
              color={c}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x="126"
              y={y + 28}
              fill={INK.text}
              fontSize="13"
              delay={d + 0.2}
            >
              {s.text}
            </FadeText>
          </g>
        );
      })}
      {/* The loop back from step 6 to step 2 */}
      <m.path
        d={loop}
        fill="none"
        stroke={c}
        strokeWidth="2.5"
        strokeDasharray="6 5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
      />
      <m.path
        d="M616,150 L606,157 L616,164"
        fill="none"
        stroke={c}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
      />
      <FlowDots
        path={loop}
        count={2}
        dur={1.8}
        r={4}
        color={GOLD}
        delay={2.8}
      />
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: -360 }}
        transition={
          reduced
            ? { delay: 2.8 }
            : {
                opacity: { delay: 2.8 },
                rotate: { duration: 4, repeat: Infinity, ease: "linear" },
              }
        }
      >
        <RefreshCw x={702} y={257} width={32} height={32} color={c} />
      </m.g>
    </g>
  );
}

/* ───────────── 3. RLHF vs RLAIF: one rater vs an automated stream ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const cols = [
    {
      x: 50,
      color: PINK,
      icon: Users,
      title: "RLHF",
      lines: en
        ? [
            "Humans evaluate",
            "Slow (needs people)",
            "Expensive (paid raters)",
            "Subjective (varies between people)",
          ]
        : [
            "Humanos evalúan",
            "Lento (requiere personas)",
            "Caro (pago a evaluadores)",
            "Subjetivo (varía entre personas)",
          ],
      rate: 2.2,
    },
    {
      x: 420,
      color: c,
      icon: Bot,
      title: "RLAIF",
      lines: en
        ? [
            "AI evaluates",
            "Fast (automated)",
            "Cheap (compute only)",
            "Consistent (same rules)",
          ]
        : [
            "IA evalúa",
            "Rápido (automatizado)",
            "Barato (solo cómputo)",
            "Consistente (mismas reglas)",
          ],
      rate: 0.35,
    },
  ];
  return (
    <g>
      <SlideTitle>RLHF vs RLAIF</SlideTitle>
      {cols.map((col, ci) => {
        const d = 0.2 + ci * 0.4;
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
              fill={ci ? tone(5) : "hsl(300,40%,5%)"}
            />
            <IconBadge
              icon={col.icon}
              x={cx - 46}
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
                y={176 + k * 40}
                fill={INK.text}
                fontSize="14"
                delay={d + 0.3 + k * 0.12}
              >
                {t}
              </FadeText>
            ))}
            {/* Throughput: ticks appear slowly on the left, quickly on the right */}
            {Array.from({ length: 8 }).map((_, k) => (
              <m.g
                key={k}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  reduced
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [0, 1, 1, 0], scale: [0, 1, 1, 1] }
                }
                transition={
                  reduced
                    ? { delay: d }
                    : {
                        duration: col.rate * 8 + 1,
                        times: [0, 0.05, 0.92, 1],
                        repeat: Infinity,
                        delay: d + 1 + k * col.rate,
                      }
                }
                style={{ transformOrigin: "50% 50%" }}
              >
                <Check
                  x={col.x + 30 + k * 34}
                  y={336}
                  width={22}
                  height={22}
                  color={col.color}
                />
              </m.g>
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={1.6}
      >
        {en
          ? "Trend: combine both methods"
          : "Tendencia: combinar ambos métodos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Risks: AI grading AI can amplify an error ───────────── */

function RisksSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const ring = "M670,170 C730,170 730,330 670,330 C610,330 610,170 670,170";
  return (
    <g>
      <SlideTitle>
        {en ? "Risks & Limitations" : "Riesgos y Limitaciones"}
      </SlideTitle>
      <ConceptList
        x={56}
        y={110}
        dy={60}
        delay={0.3}
        fontSize={14}
        items={[
          {
            icon: AlertTriangle,
            text: en
              ? "The evaluating AI may have its own biases"
              : "La IA evaluadora puede tener sus propios sesgos",
            color: RED,
          },
          {
            icon: RefreshCw,
            text: en
              ? "Circular: AI evaluating AI can reinforce errors"
              : "Circular: IA evaluando IA puede reforzar errores",
            color: GOLD,
          },
          {
            icon: Ruler,
            text: en
              ? "The constitution can be incomplete"
              : "La constitución puede ser incompleta",
            color: c,
          },
          {
            icon: Globe,
            text: en
              ? "Who decides which principles to include?"
              : "¿Quién decide qué principios incluir?",
            color: BLUE,
          },
          {
            icon: Telescope,
            text: en
              ? "As models improve, RLAIF improves"
              : "A medida que mejoran los modelos, mejora RLAIF",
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
      <path
        d={ring}
        fill="none"
        stroke={tone(35)}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <Bot x={652} y={148} width={36} height={36} color={c} />
      <Bot x={652} y={312} width={36} height={36} color={c} />
      <FlowDots path={ring} count={1} dur={2.2} r={5} color={RED} delay={1} />
      {/* The error grows with each pass */}
      <m.circle
        cx={670}
        cy={250}
        fill={RED}
        initial={{ r: 4, opacity: 0.4 }}
        animate={
          reduced
            ? { r: 14, opacity: 0.5 }
            : { r: [4, 22], opacity: [0.7, 0.25] }
        }
        transition={
          reduced
            ? { delay: 1 }
            : { duration: 4.4, repeat: Infinity, ease: "easeIn", delay: 1 }
        }
      />
      <AlertTriangle x={659} y={239} width={22} height={22} color={RED} />
    </g>
  );
}

/* ───────────── 5. Beyond RLAIF: newer preference methods ───────────── */

function BeyondSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const rows = [
    {
      name: "DPO",
      desc: en
        ? "Direct Preference Optimization: no reward model"
        : "Direct Preference Optimization: sin reward model",
    },
    {
      name: "SPIN",
      desc: en
        ? "Self-Play: model plays against itself"
        : "Self-Play: el modelo juega contra sí mismo",
    },
    { name: "ORPO", desc: "Odds Ratio Preference Optimization" },
    {
      name: "KTO",
      desc: en
        ? "Kahneman-Tversky Optimization: binary feedback"
        : "Kahneman-Tversky Optimization: binary feedback",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Beyond RLAIF" : "Más Allá del RLAIF"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 84 + i * 82;
        const d = 0.2 + i * 0.25;
        const cy = y + 33;
        return (
          <g key={r.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={66}
              r={14}
              delay={d}
              stroke={tone(28)}
            />
            <FadeText
              x="64"
              y={y + 30}
              fill={c}
              fontSize="16"
              fontWeight="900"
              delay={d + 0.1}
            >
              {r.name}
            </FadeText>
            <FadeText
              x="64"
              y={y + 52}
              fill={INK.body}
              fontSize="13"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 && (
                // Straight from preferences to the model, skipping the reward model
                <g>
                  <ThumbsUp
                    x={590}
                    y={cy - 11}
                    width={22}
                    height={22}
                    color={GREEN}
                  />
                  <rect
                    x={640}
                    y={cy - 22}
                    width="34"
                    height="20"
                    rx="4"
                    fill="none"
                    stroke={INK.dim}
                    strokeDasharray="3 3"
                  />
                  <X x={648} y={cy - 21} width={18} height={18} color={RED} />
                  <FlowDots
                    path={`M616,${cy + 4} L700,${cy + 4}`}
                    count={2}
                    dur={0.9}
                    r={3}
                    color={c}
                    delay={d + 0.5}
                  />
                  <Bot x={706} y={cy - 12} width={24} height={24} color={c} />
                </g>
              )}
              {i === 1 && (
                // The model plays against itself
                <g>
                  <Bot x={592} y={cy - 12} width={24} height={24} color={c} />
                  <Bot
                    x={706}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={PINK}
                  />
                  <m.circle
                    cx={630}
                    cy={cy}
                    r="5"
                    fill={GOLD}
                    initial={{ x: 0 }}
                    animate={reduced ? { x: 30 } : { x: [0, 62, 0] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: d + 0.5,
                    }}
                  />
                </g>
              )}
              {i === 2 &&
                // Odds bars tilting toward the preferred answer
                [0, 1].map((k) => (
                  <m.rect
                    key={k}
                    x={612 + k * 60}
                    width="40"
                    rx="4"
                    fill={k ? RED : GREEN}
                    initial={{ y: cy, height: 0 }}
                    animate={
                      reduced
                        ? { y: k ? cy + 4 : cy - 18, height: k ? 14 : 36 }
                        : {
                            y: k ? [cy - 10, cy + 6] : [cy - 6, cy - 20],
                            height: k ? [26, 12] : [22, 38],
                          }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "reverse",
                            delay: d + 0.5,
                          }
                    }
                  />
                ))}
              {i === 3 && (
                // Binary feedback: thumbs up / thumbs down
                <g>
                  <m.g
                    initial={{ opacity: 1 }}
                    animate={reduced ? {} : { opacity: [1, 1, 0.2, 0.2] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      times: [0, 0.45, 0.5, 1],
                      delay: d + 0.5,
                    }}
                  >
                    <ThumbsUp
                      x={618}
                      y={cy - 13}
                      width={26}
                      height={26}
                      color={GREEN}
                    />
                  </m.g>
                  <m.g
                    initial={{ opacity: 0.2 }}
                    animate={reduced ? {} : { opacity: [0.2, 0.2, 1, 1] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      times: [0, 0.45, 0.5, 1],
                      delay: d + 0.5,
                    }}
                  >
                    <ThumbsDown
                      x={676}
                      y={cy - 13}
                      width={26}
                      height={26}
                      color={RED}
                    />
                  </m.g>
                </g>
              )}
            </m.g>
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
          ? "DPO is a popular, simpler alternative to PPO-based RLHF"
          : "DPO es una alternativa popular y más simple al RLHF con PPO"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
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
        fill={tone(5, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={[
          {
            icon: Bot,
            text: en
              ? "AI evaluates responses instead of humans"
              : "IA evalúa respuestas en vez de humanos",
            color: c,
          },
          {
            icon: ScrollText,
            text: en
              ? "Based on a 'constitution' of ethical principles"
              : "Basado en una 'constitución' de principios éticos",
            color: GOLD,
          },
          {
            icon: Zap,
            text: en
              ? "Faster, cheaper, and more consistent than RLHF"
              : "Más rápido, barato y consistente que RLHF",
            color: GOLD,
          },
          {
            icon: Building2,
            text: en
              ? "Used by Anthropic to create Claude"
              : "Usado por Anthropic para crear Claude",
            color: BLUE,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Risk: evaluating AI biases"
              : "Riesgo: sesgos de la IA evaluadora",
            color: RED,
          },
          {
            icon: Telescope,
            text: en
              ? "DPO and new methods are evolving fast"
              : "DPO y nuevos métodos están evolucionando rápido",
            color: GREEN,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
