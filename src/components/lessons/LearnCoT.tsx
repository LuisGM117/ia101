import { m } from "./kit/motion";
import {
  Bot,
  Brain,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  GitFork,
  Library,
  Lightbulb,
  Link2,
  MessageSquare,
  RefreshCw,
  Search,
  Target,
  TrendingUp,
  User,
  X,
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
const GOLD = "hsl(45,80%,58%)";
const BLUE = "hsl(210,70%,62%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnCoT() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Chain of Thought (CoT)"
      subtitle={en ? "Reasoning step by step" : "Razonar paso a paso"}
      hue={170}
      sat={60}
      slides={[
        InsightSlide,
        WhySlide,
        TypesSlide,
        TreeSlide,
        ImpactSlide,
        TipsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A leap to a wrong answer vs a chain to the right one ───────────── */

function InsightSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  return (
    <g>
      <SlideTitle>{en ? "The Key Insight" : "La Idea Clave"}</SlideTitle>

      {/* Without CoT */}
      <Card
        x={60}
        y={78}
        w={680}
        h={128}
        r={14}
        delay={0.1}
        stroke="hsl(0,45%,30%)"
        fill="hsl(0,40%,6%)"
      />
      <XCircle x={82} y={92} width={18} height={18} color={RED} />
      <FadeText
        x="108"
        y="106"
        fill={RED}
        fontSize="14.5"
        fontWeight="800"
        delay={0.2}
      >
        {en ? "Without CoT" : "Sin CoT"}
      </FadeText>
      <User x={82} y={122} width={18} height={18} color={INK.muted} />
      <Typewriter
        x="108"
        y="136"
        fill={INK.body}
        fontSize="13.5"
        delay={0.4}
        speed={30}
        text={`"${en ? "What is 15 × 27?" : "¿Cuánto es 15 × 27?"}"`}
      />
      <Bot x={82} y={156} width={18} height={18} color={RED} />
      <m.g
        initial={{ opacity: 0 }}
        animate={
          reduced ? { opacity: 1 } : { opacity: 1, x: [0, -4, 4, -3, 0] }
        }
        transition={{
          opacity: { delay: 1.2 },
          x: { duration: 0.45, delay: 1.4 },
        }}
      >
        <text x="108" y="170" fill={RED} fontSize="14" fontWeight="700">
          {`"385" ← ${en ? "WRONG" : "INCORRECTO"}`}
        </text>
      </m.g>
      {/* One reckless leap */}
      <circle cx="560" cy="160" r="10" fill={INK.panelHi} stroke={INK.muted} />
      <circle cx="700" cy="160" r="10" fill="hsl(0,40%,16%)" stroke={RED} />
      <DrawPath
        d="M570,154 Q630,96 690,154"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 4"
        delay={1}
        duration={0.5}
      />
      <FlowDots
        path="M570,154 Q630,96 690,154"
        count={1}
        dur={0.8}
        r={3.5}
        color={RED}
        delay={1.5}
      />

      {/* With CoT */}
      <Card
        x={60}
        y={220}
        w={680}
        h={174}
        r={14}
        delay={1.6}
        stroke={tone(35)}
        fill={tone(5)}
      />
      <CheckCircle2 x={82} y={234} width={18} height={18} color={c} />
      <FadeText
        x="108"
        y="248"
        fill={c}
        fontSize="14.5"
        fontWeight="800"
        delay={1.7}
      >
        {en ? "With CoT" : "Con CoT"}
      </FadeText>
      <User x={82} y={264} width={18} height={18} color={INK.muted} />
      <Typewriter
        x="108"
        y="278"
        fill={INK.body}
        fontSize="13.5"
        delay={1.9}
        speed={26}
        text={`"${en ? "What is 15 × 27? Think step by step." : "¿Cuánto es 15 × 27? Piensa paso a paso."}"`}
      />
      <Bot x={82} y={300} width={18} height={18} color={c} />
      <Typewriter
        x="108"
        y="314"
        fill={INK.body}
        fontSize="13"
        fontStyle="italic"
        delay={3}
        speed={30}
        text={'"15×20 = 300, 15×7 = 105, 300+105 = ..."'}
      />
      <Bot x={82} y={340} width={18} height={18} color={c} />
      <Reveal from="scale" delay={4.4}>
        <text x="108" y="354" fill={c} fontSize="14" fontWeight="800">
          {`"405" ← ${en ? "CORRECT" : "CORRECTO"} ✓`}
        </text>
      </Reveal>
      {/* A chain of small, safe steps */}
      {[0, 1, 2, 3, 4].map((k) => {
        const x = 560 + k * 35;
        const last = k === 4;
        return (
          <g key={k}>
            {k > 0 && (
              <DrawLine
                x1={x - 25}
                y1={310}
                x2={x - 10}
                y2={310}
                stroke={c}
                strokeWidth="2"
                delay={3 + k * 0.35}
                duration={0.2}
              />
            )}
            <m.circle
              cx={x}
              cy={310}
              r="10"
              fill={last ? "hsl(140,40%,16%)" : tone(14)}
              stroke={last ? GREEN : c}
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: 3 + k * 0.35,
              }}
              style={{ transformOrigin: "50% 50%" }}
            />
          </g>
        );
      })}
      <FlowDots
        path="M560,310 L700,310"
        count={2}
        dur={1.6}
        r={3}
        color={GREEN}
        delay={4.6}
      />

      <FadeText
        x="400"
        y="448"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={4.6}
      >
        {en
          ? "Forcing intermediate steps dramatically reduces errors"
          : "Forzar pasos intermedios reduce dramáticamente los errores"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Why it works: each row with a small live diagram ───────────── */

function WhySlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const rows: { icon: LucideIcon; text: string }[] = [
    {
      icon: Brain,
      text: en
        ? "LLMs were trained on step-by-step text"
        : "Los LLMs fueron entrenados con texto paso a paso",
    },
    {
      icon: FileText,
      text: en
        ? "Each step generates context for the next one"
        : "Al generar pasos, cada uno es un 'prompt' para el siguiente",
    },
    {
      icon: Link2,
      text: en
        ? "Each generated token conditions the next ones"
        : "Cada token generado condiciona los siguientes",
    },
    {
      icon: Target,
      text: en
        ? "Decomposing = simpler sub-problems"
        : "Descomponer = sub-problemas más simples",
    },
    {
      icon: Search,
      text: en
        ? "Allows detecting and correcting intermediate errors"
        : "Permite detectar y corregir errores intermedios",
    },
  ];
  const seq = (d: number, k: number, n: number) =>
    reduced
      ? { delay: d }
      : {
          duration: 0.4 * n + 1.2,
          times: [
            0,
            (0.4 * k + 0.01) / (0.4 * n + 1.2),
            (0.4 * k + 0.3) / (0.4 * n + 1.2),
            1,
          ],
          repeat: Infinity,
          delay: d,
        };
  return (
    <g>
      <SlideTitle>{en ? "Why Does It Work?" : "¿Por qué funciona?"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        const cy = y + 28;
        return (
          <g key={r.text}>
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
              fontSize="14"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 &&
                // "1. 2. 3." lines appear like a worked example
                [0, 1, 2].map((k) => (
                  <m.rect
                    key={k}
                    x={672}
                    y={cy - 13 + k * 10}
                    height="6"
                    rx="3"
                    fill={c}
                    initial={{ width: 0 }}
                    animate={
                      reduced ? { width: 60 } : { width: [0, 60, 60, 60] }
                    }
                    transition={seq(d + 0.5, k, 3)}
                  />
                ))}
              {(i === 1 || i === 2) &&
                // Each piece feeds the next
                [0, 1, 2].map((k) => (
                  <g key={k}>
                    {k > 0 && (
                      <line
                        x1={672 + k * 26 - 10}
                        y1={cy}
                        x2={672 + k * 26 - 4}
                        y2={cy}
                        stroke={c}
                        strokeWidth="2"
                      />
                    )}
                    {i === 1 ? (
                      <m.rect
                        x={660 + k * 26}
                        y={cy - 9}
                        width="18"
                        height="18"
                        rx="4"
                        fill={c}
                        initial={{ opacity: 0.15 }}
                        animate={
                          reduced
                            ? { opacity: 1 }
                            : { opacity: [0.15, 1, 1, 0.15] }
                        }
                        transition={seq(d + 0.5, k, 3)}
                      />
                    ) : (
                      <m.circle
                        cx={669 + k * 26}
                        cy={cy}
                        r="8"
                        fill={c}
                        initial={{ opacity: 0.15 }}
                        animate={
                          reduced
                            ? { opacity: 1 }
                            : { opacity: [0.15, 1, 1, 0.15] }
                        }
                        transition={seq(d + 0.5, k, 3)}
                      />
                    )}
                  </g>
                ))}
              {i === 3 && (
                // One big block splits into three small ones
                <g>
                  {[0, 1, 2].map((k) => (
                    <m.rect
                      key={k}
                      y={cy - 10}
                      width="18"
                      height="20"
                      rx="4"
                      fill={c}
                      initial={{ x: 690 }}
                      animate={
                        reduced
                          ? { x: 664 + k * 26 }
                          : { x: [690, 664 + k * 26, 664 + k * 26, 690] }
                      }
                      transition={
                        reduced
                          ? { delay: d }
                          : {
                              duration: 3,
                              times: [0, 0.3, 0.8, 1],
                              repeat: Infinity,
                              delay: d + 0.5,
                            }
                      }
                    />
                  ))}
                </g>
              )}
              {i === 4 && (
                // A wrong step (red) gets caught and fixed (green)
                <g>
                  <rect
                    x={664}
                    y={cy - 9}
                    width="18"
                    height="18"
                    rx="4"
                    fill={c}
                  />
                  <m.rect
                    x={690}
                    y={cy - 9}
                    width="18"
                    height="18"
                    rx="4"
                    initial={{ fill: RED }}
                    animate={
                      reduced
                        ? { fill: GREEN }
                        : { fill: [RED, RED, GREEN, GREEN] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 3,
                            times: [0, 0.4, 0.55, 1],
                            repeat: Infinity,
                            delay: d + 0.5,
                          }
                    }
                  />
                  <rect
                    x={716}
                    y={cy - 9}
                    width="18"
                    height="18"
                    rx="4"
                    fill={c}
                    opacity="0.5"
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

/* ───────────── 2. Types of CoT ───────────── */

function TypesSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const rows: { icon: LucideIcon; label: string; desc: string }[] = [
    {
      icon: Target,
      label: "Zero-shot CoT",
      desc: en
        ? 'Just say "think step by step"'
        : 'Solo dices "piensa paso a paso"',
    },
    {
      icon: Library,
      label: "Few-shot CoT",
      desc: en ? "Give reasoning examples" : "Das ejemplos de razonamiento",
    },
    {
      icon: Eye,
      label: en ? "Visible CoT" : "CoT Visible",
      desc: en
        ? "You can see the steps (ChatGPT)"
        : "Puedes ver los pasos (ChatGPT)",
    },
    {
      icon: EyeOff,
      label: en ? "Hidden CoT" : "CoT Oculto",
      desc: en
        ? "Model thinks internally (o1)"
        : "El modelo piensa internamente (o1)",
    },
    {
      icon: GitFork,
      label: "Tree of Thought",
      desc: en ? "Explores multiple paths" : "Explora múltiples caminos",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Types of CoT" : "Tipos de CoT"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        const cy = y + 28;
        return (
          <g key={r.label}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={tone(28)}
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
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.label}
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
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 && (
                <Pulse scale={1.15} duration={1.4} delay={d + 0.4}>
                  <MessageSquare
                    x={688}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={c}
                  />
                </Pulse>
              )}
              {i === 1 &&
                // A small fan of example cards
                [0, 1, 2].map((k) => (
                  <m.rect
                    key={k}
                    x={676}
                    y={cy - 14}
                    width="32"
                    height="26"
                    rx="4"
                    fill={INK.panelHi}
                    stroke={c}
                    style={{ transformOrigin: "50% 100%" }}
                    initial={{ rotate: 0 }}
                    animate={
                      reduced
                        ? { rotate: (k - 1) * 14 }
                        : { rotate: [0, (k - 1) * 18, 0] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : { duration: 2.4, repeat: Infinity, delay: d + 0.5 }
                    }
                  />
                ))}
              {i === 2 &&
                [0, 1, 2].map((k) => (
                  <m.rect
                    key={k}
                    x={668}
                    y={cy - 13 + k * 10}
                    height="6"
                    rx="3"
                    fill={c}
                    initial={{ width: 0 }}
                    animate={{ width: 64 - k * 12 }}
                    transition={{ duration: 0.5, delay: d + 0.6 + k * 0.3 }}
                  />
                ))}
              {i === 3 && (
                <g>
                  {[0, 1, 2].map((k) => (
                    <rect
                      key={k}
                      x={668}
                      y={cy - 13 + k * 10}
                      width={64 - k * 12}
                      height="6"
                      rx="3"
                      fill={c}
                      opacity="0.5"
                    />
                  ))}
                  <m.rect
                    x={662}
                    y={cy - 18}
                    width="78"
                    height="36"
                    rx="6"
                    fill={INK.panel}
                    stroke={tone(35)}
                    initial={{ opacity: 1 }}
                    animate={
                      reduced ? { opacity: 1 } : { opacity: [1, 0.55, 1] }
                    }
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      delay: d + 0.5,
                    }}
                  />
                  <EyeOff
                    x={691}
                    y={cy - 10}
                    width={20}
                    height={20}
                    color={INK.muted}
                  />
                </g>
              )}
              {i === 4 && (
                <g>
                  {[668, 700, 732].map((x, k) => (
                    <g key={x}>
                      <DrawLine
                        x1={700}
                        y1={cy - 12}
                        x2={x}
                        y2={cy + 10}
                        stroke={k === 1 ? GREEN : tone(40)}
                        strokeWidth="1.6"
                        delay={d + 0.6 + k * 0.15}
                        duration={0.3}
                      />
                      <circle
                        cx={x}
                        cy={cy + 12}
                        r="4.5"
                        fill={k === 1 ? GREEN : INK.panelHi}
                        stroke={k === 1 ? GREEN : c}
                      />
                    </g>
                  ))}
                  <circle cx={700} cy={cy - 14} r="5" fill={c} />
                </g>
              )}
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 3. Tree of Thought: explore, prune, answer ───────────── */

function TreeSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const paths = [
    { x: 180, label: en ? "Path A" : "Camino A", good: false },
    { x: 400, label: en ? "Path B" : "Camino B", good: true },
    { x: 620, label: en ? "Path C" : "Camino C", good: false },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Explore multiple reasoning paths"
            : "Explorar múltiples caminos de razonamiento"
        }
      >
        Tree of Thought
      </SlideTitle>
      <Reveal from="scale" delay={0.2}>
        <circle
          cx="400"
          cy="140"
          r="38"
          fill={tone(12)}
          stroke={c}
          strokeWidth="2"
        />
        <text
          x="400"
          y="145"
          textAnchor="middle"
          fill={c}
          fontSize="12"
          fontWeight="800"
        >
          {en ? "Problem" : "Problema"}
        </text>
      </Reveal>
      {paths.map((p, i) => {
        const d = 0.6 + i * 0.3;
        const edge = `M400,178 L${p.x},208`;
        return (
          <g key={p.label}>
            <DrawPath
              d={edge}
              stroke={p.good ? c : INK.dim}
              strokeWidth={p.good ? 2.5 : 1.5}
              delay={d}
              duration={0.4}
            />
            <FlowDots
              path={edge}
              count={1}
              dur={1}
              r={3}
              color={p.good ? c : INK.muted}
              delay={d + 0.4}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={
                p.good || reduced
                  ? { scale: 1, opacity: 1 }
                  : { scale: 1, opacity: [1, 1, 0.45] }
              }
              transition={{
                scale: {
                  type: "spring",
                  stiffness: 300,
                  damping: 13,
                  delay: d + 0.3,
                },
                opacity: { duration: 2.5, delay: d + 0.3, times: [0, 0.6, 1] },
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <circle
                cx={p.x}
                cy="244"
                r="36"
                fill={p.good ? tone(12) : INK.panel}
                stroke={p.good ? c : INK.dim}
                strokeWidth="1.5"
              />
              <text
                x={p.x}
                y="249"
                textAnchor="middle"
                fill={p.good ? c : INK.muted}
                fontSize="12"
                fontWeight="700"
              >
                {p.label}
              </text>
            </m.g>
            {!p.good && (
              <m.g
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 10,
                  delay: 2.4 + i * 0.1,
                }}
                style={{ transformOrigin: "50% 50%" }}
              >
                <X x={p.x - 11} y={292} width={22} height={22} color={RED} />
              </m.g>
            )}
            {p.good && (
              <Pulse scale={1.1} duration={1.6} delay={2.6}>
                <circle
                  cx={p.x}
                  cy="244"
                  r="42"
                  fill="none"
                  stroke={c}
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              </Pulse>
            )}
          </g>
        );
      })}
      <DrawLine
        x1={400}
        y1={280}
        x2={400}
        y2={312}
        stroke={c}
        strokeWidth="2.5"
        delay={2.8}
        duration={0.3}
      />
      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 11, delay: 3.1 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <circle
          cx="400"
          cy="356"
          r="44"
          fill="hsl(140,40%,12%)"
          stroke={GREEN}
          strokeWidth="2"
        />
        <CheckCircle2 x={390} y={330} width={20} height={20} color={GREEN} />
        <text
          x="400"
          y="370"
          textAnchor="middle"
          fill={GREEN}
          fontSize="12.5"
          fontWeight="800"
        >
          {en ? "Answer" : "Respuesta"}
        </text>
      </m.g>
      <FlowDots
        path="M400,102 L400,178 L400,208 L400,280 L400,312"
        count={1}
        dur={2}
        r={4}
        color={GREEN}
        delay={3.4}
      />
      <FadeText
        x="400"
        y="430"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14.5"
        delay={3.2}
      >
        {en
          ? "Evaluates and prunes bad paths automatically"
          : "Evalúa y poda caminos malos automáticamente"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Impact: without vs with CoT bars ───────────── */

function ImpactSlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
  const rows = [
    {
      task: en ? "GSM8K (math)" : "GSM8K (matemáticas)",
      without: 17.9,
      with: 56.9,
      delta: 39,
    },
    {
      task: en ? "MAWPS (math)" : "MAWPS (matemáticas)",
      without: 79.2,
      with: 93.3,
      delta: 14,
    },
    { task: "SVAMP", without: 69.4, with: 79.0, delta: 10 },
    {
      task: en ? "StrategyQA (reasoning)" : "StrategyQA (razonamiento)",
      without: 68.6,
      with: 77.8,
      delta: 9,
    },
  ];
  const s = 2.4;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "PaLM 540B, Wei et al. (2022) — percentage points"
            : "PaLM 540B, Wei et al. (2022) — puntos porcentuales"
        }
      >
        {en ? "Impact on Performance" : "Impacto en Rendimiento"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 96 + i * 82;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.task}>
            <Card
              x={40}
              y={y}
              w={720}
              h={68}
              r={14}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="62"
              y={y + 40}
              fill={INK.text}
              fontSize="14"
              fontWeight="700"
              delay={d + 0.1}
            >
              {r.task}
            </FadeText>
            <FadeText
              x="290"
              y={y + 28}
              fill={RED}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {`${en ? "Without" : "Sin"} CoT: ${r.without.toFixed(1)}%`}
            </FadeText>
            <FadeText
              x="290"
              y={y + 52}
              fill={c}
              fontSize="12.5"
              fontWeight="700"
              delay={d + 0.2}
            >
              {`${en ? "With" : "Con"} CoT: ${r.with.toFixed(1)}%`}
            </FadeText>
            <rect
              x="426"
              y={y + 17}
              width={100 * s}
              height="13"
              rx="4"
              fill={INK.panelHi}
            />
            <rect
              x="426"
              y={y + 41}
              width={100 * s}
              height="13"
              rx="4"
              fill={INK.panelHi}
            />
            <GrowBar
              x={426}
              y={y + 17}
              w={r.without * s}
              h={13}
              r={4}
              fill="hsl(0,45%,42%)"
              delay={d + 0.3}
              duration={0.9}
            />
            <GrowBar
              x={426}
              y={y + 41}
              w={r.with * s}
              h={13}
              r={4}
              fill={c}
              delay={d + 0.7}
              duration={1.1}
            />
            <m.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 1.3,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <rect
                x="680"
                y={y + 19}
                width="66"
                height="30"
                rx="8"
                fill={tone(10)}
                stroke={c}
              />
              <CountUp
                x="713"
                y={y + 39}
                textAnchor="middle"
                fill={c}
                fontSize="14.5"
                fontWeight="900"
                prefix="+"
                to={r.delta}
                delay={d + 1.3}
                duration={0.8}
              />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Practical tips + a prompt that grows its own steps ───────────── */

function TipsSlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
  const rows: { icon: LucideIcon; text: string }[] = [
    {
      icon: MessageSquare,
      text: en
        ? 'Add "think step by step" to your prompt'
        : 'Añadir "piensa paso a paso" al prompt',
    },
    {
      icon: ClipboardList,
      text: en
        ? "Ask format: 1) Analyze, 2) Reason, 3) Answer"
        : "Pedir formato: 1) Analiza, 2) Razona, 3) Responde",
    },
    {
      icon: Calculator,
      text: en
        ? "For math: always ask to show work"
        : "Para math: siempre pedir que muestre el trabajo",
    },
    {
      icon: RefreshCw,
      text: en
        ? 'If fails: use "verify your answer"'
        : 'Si falla: usar "verifica tu respuesta"',
    },
    {
      icon: Zap,
      text: en
        ? "Not all problems need CoT"
        : "No todos los problemas necesitan CoT",
    },
    {
      icon: Lightbulb,
      text: en
        ? "CoT + System 2 = most powerful combo"
        : "CoT + System 2 = combo más poderoso",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Practical Tips" : "Tips Prácticos"}</SlideTitle>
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
              stroke={tone(22)}
            />
            <IconBadge
              icon={r.icon}
              x={66}
              y={y + 23}
              size={28}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="90"
              y={y + 28}
              fill={INK.text}
              fontSize="13.5"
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
        fill={tone(5)}
      />
      <rect
        x="576"
        y="96"
        width="168"
        height="40"
        rx="8"
        fill={INK.panelHi}
        stroke={tone(40)}
      />
      <Typewriter
        x="588"
        y="121"
        fill={c}
        fontSize="12.5"
        fontWeight="700"
        delay={0.8}
        speed={40}
        text={en ? "think step by step" : "piensa paso a paso"}
      />
      <DrawLine
        x1={660}
        y1={142}
        x2={660}
        y2={164}
        stroke={c}
        strokeWidth="2"
        delay={1.6}
        duration={0.3}
      />
      {[0, 1, 2].map((k) => {
        const y = 172 + k * 58;
        const d = 1.9 + k * 0.45;
        return (
          <g key={k}>
            <Reveal from="scale" delay={d}>
              <circle cx="590" cy={y + 18} r="12" fill={tone(14)} stroke={c} />
              <text
                x="590"
                y={y + 23}
                textAnchor="middle"
                fill={c}
                fontSize="13"
                fontWeight="900"
              >
                {k + 1}
              </text>
            </Reveal>
            <GrowBar
              x={612}
              y={y + 8}
              w={128 - k * 16}
              h={7}
              r={3.5}
              fill={tone(45)}
              delay={d + 0.1}
              duration={0.5}
            />
            <GrowBar
              x={612}
              y={y + 22}
              w={96 - k * 10}
              h={7}
              r={3.5}
              fill={tone(32)}
              delay={d + 0.2}
              duration={0.5}
            />
          </g>
        );
      })}
      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 11, delay: 3.4 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <CheckCircle2 x={644} y={354} width={32} height={32} color={GREEN} />
      </m.g>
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
            icon: Link2,
            text: en
              ? "Reasoning step by step improves accuracy"
              : "Razonar paso a paso mejora la precisión",
            color: c,
          },
          {
            icon: FileText,
            text: en
              ? "The model writes its logical steps"
              : "El modelo escribe sus pasos lógicos",
            color: BLUE,
          },
          {
            icon: MessageSquare,
            text: en
              ? 'Tip: "think step by step" in your prompt'
              : 'Tip: "piensa paso a paso" en tu prompt',
            color: GOLD,
          },
          {
            icon: GitFork,
            text: en
              ? "Tree of Thought: explore multiple paths"
              : "Tree of Thought: explorar múltiples caminos",
            color: GREEN,
          },
          {
            icon: TrendingUp,
            text: en
              ? "Up to ~3x accuracy on math (GSM8K)"
              : "Hasta ~3x de aciertos en matemáticas (GSM8K)",
            color: c,
          },
          {
            icon: Calculator,
            text: en
              ? "Essential for math, logic, and code"
              : "Esencial para matemáticas, lógica y código",
            color: PURPLE,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
