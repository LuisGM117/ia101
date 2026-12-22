import { m } from "./kit/motion";
import {
  Check,
  Coins,
  Cpu,
  FileText,
  HardDrive,
  Leaf,
  Radio,
  Scale,
  Shuffle,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  Wrench,
  Zap,
  Brain,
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
  useDeck,
} from "./kit";

const RED = "hsl(0,65%,60%)";
const GREEN = "hsl(160,65%,55%)";
const BLUE = "hsl(210,70%,62%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnMoE() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Mixture of Experts (MoE)"
      subtitle={
        en
          ? "A team of mini-experts instead of one giant brain"
          : "Un equipo de mini-expertos en lugar de un cerebro gigante"
      }
      hue={35}
      sat={90}
      slides={[
        DenseSlide,
        RouterSlide,
        NumbersSlide,
        PerTokenSlide,
        ProsSlide,
        ConsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Dense vs MoE: who lights up per token ───────────── */

// Which cells of the 8×6 MoE grid are active for three consecutive tokens.
const MOE_PATTERNS = [
  [5, 6, 13, 14, 21, 22, 29, 30],
  [1, 2, 9, 10, 33, 34, 41, 42],
  [3, 4, 19, 20, 27, 28, 44, 45],
];

function DenseSlide() {
  const { en, tone, reduced } = useDeck();
  const grid = (x0: number, moe: boolean, d: number) =>
    Array.from({ length: 48 }).map((_, i) => {
      const x = x0 + (i % 8) * 32;
      const y = 172 + Math.floor(i / 8) * 30;
      const states = MOE_PATTERNS.map((p) => (p.includes(i) ? 1 : 0.22));
      const on = moe ? tone(55) : RED;
      const base = moe ? (MOE_PATTERNS[0].includes(i) ? 1 : 0.22) : 0.9;
      return (
        <m.rect
          key={i}
          x={x}
          y={y}
          width="26"
          height="22"
          rx="4"
          fill={moe ? tone(20) : "hsl(0,55%,22%)"}
          stroke={on}
          strokeWidth="1"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={
            reduced
              ? { opacity: base, scale: 1 }
              : moe
                ? { opacity: [...states, states[0]], scale: 1 }
                : { opacity: [0.45, 1, 0.45], scale: 1 }
          }
          transition={{
            scale: { duration: 0.3, delay: d + i * 0.012 },
            opacity: moe
              ? {
                  duration: 4.5,
                  times: [0, 0.33, 0.66, 1],
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: d + 0.6,
                }
              : {
                  duration: 1.5,
                  repeat: Infinity,
                  delay: d + 0.6 + (i % 8) * 0.04,
                },
          }}
        />
      );
    });
  return (
    <g>
      <SlideTitle>
        {en ? "Dense Model vs MoE" : "Modelo Denso vs MoE"}
      </SlideTitle>
      <Card x={50} y={80} w={330} h={296} r={16} delay={0.2} stroke={RED}>
        <text
          x="215"
          y="112"
          textAnchor="middle"
          fill={RED}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "Dense (Llama 3.1)" : "Denso (Llama 3.1)"}
        </text>
        <text
          x="215"
          y="140"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "100% of model activates always"
            : "100% del modelo se activa siempre"}
        </text>
      </Card>
      {grid(88, false, 0.4)}
      <Card
        x={420}
        y={80}
        w={330}
        h={296}
        r={16}
        delay={0.4}
        stroke={tone(50)}
        fill={tone(5)}
        glow
      >
        <text
          x="585"
          y="112"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="16"
          fontWeight="800"
        >
          MoE (DeepSeek, Mixtral)
        </text>
        <text
          x="585"
          y="140"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "Only a few experts per token"
            : "Solo unos pocos expertos por token"}
        </text>
      </Card>
      {grid(458, true, 0.6)}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Many parameters, little compute per token"
          : "Muchos parámetros, poco cómputo por token"}
      </FadeText>
      <FadeText
        x="400"
        y="446"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="13"
        delay={1.9}
      >
        {en
          ? "Analogy: asking a few specialists instead of everyone"
          : "Analogía: consultar a unos pocos especialistas en vez de a todos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The router ───────────── */

function RouterSlide() {
  const { en, tone, ids } = useDeck();
  const experts = [1, 2, 3, 4, 5].map((n) => ({
    n,
    active: n === 2 || n === 4,
    y: 84 + (n - 1) * 72,
  }));
  const router = { x: 360, y: 236 };
  return (
    <g>
      <SlideTitle>
        {en ? "The Router: The Brain" : "El Router: El Cerebro"}
      </SlideTitle>

      <Card
        x={50}
        y={198}
        w={170}
        h={76}
        r={14}
        delay={0.2}
        stroke={tone(40)}
        fill={tone(6)}
      >
        <text
          x="148"
          y="232"
          textAnchor="middle"
          fill={INK.text}
          fontSize="15"
          fontWeight="700"
        >
          {en ? '"code"' : '"código"'}
        </text>
        <text
          x="148"
          y="254"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "One token" : "Un token"}
        </text>
      </Card>
      <Reveal from="scale" delay={0.4}>
        <FileText x={64} y={224} width={22} height={22} color={tone(65)} />
      </Reveal>
      <DrawLine
        x1={222}
        y1={236}
        x2={288}
        y2={236}
        stroke={tone(50)}
        strokeWidth="2"
        delay={0.6}
        duration={0.3}
      />
      <FlowDots
        path="M222,236 L290,236"
        count={1}
        dur={1}
        r={4}
        color={tone(78)}
        delay={0.9}
      />

      <Reveal from="scale" spring delay={0.6}>
        <Pulse scale={1.05} duration={2}>
          <rect
            x={router.x - 70}
            y={router.y - 46}
            width="140"
            height="92"
            rx="16"
            fill={tone(12)}
            stroke={tone(55)}
            strokeWidth="2"
            filter={`url(#${ids.glow})`}
          />
          <Shuffle
            x={router.x - 50}
            y={router.y - 33}
            width={22}
            height={22}
            color={tone(72)}
          />
          <text
            x={router.x + 12}
            y={router.y - 16}
            textAnchor="middle"
            fill={tone(76)}
            fontSize="16"
            fontWeight="800"
          >
            Router
          </text>
          <text
            x={router.x}
            y={router.y + 12}
            textAnchor="middle"
            fill={INK.muted}
            fontSize="12"
          >
            {en ? "Decides which" : "Decide cuáles"}
          </text>
          <text
            x={router.x}
            y={router.y + 29}
            textAnchor="middle"
            fill={INK.muted}
            fontSize="12"
          >
            {en ? "experts to use" : "expertos usar"}
          </text>
        </Pulse>
      </Reveal>

      {experts.map((e, i) => {
        const d = 1 + i * 0.15;
        const path = `M${router.x + 72},${router.y} C480,${router.y} 470,${e.y + 22} 520,${e.y + 22}`;
        return (
          <g key={e.n}>
            <m.path
              d={path}
              fill="none"
              stroke={e.active ? tone(55) : INK.stroke}
              strokeWidth={e.active ? 2.5 : 1}
              strokeDasharray={e.active ? undefined : "3 4"}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: d }}
            />
            {e.active && (
              <FlowDots
                path={path}
                count={2}
                dur={1.2}
                r={3.5}
                color={tone(78)}
                delay={d + 0.8}
              />
            )}
            <Card
              x={520}
              y={e.y}
              w={230}
              h={44}
              r={11}
              delay={d + 0.1}
              stroke={e.active ? tone(55) : INK.stroke}
              fill={e.active ? tone(9) : INK.panel}
              glow={e.active}
            >
              <text
                x="546"
                y={e.y + 27}
                fill={e.active ? tone(75) : INK.dim}
                fontSize="14"
                fontWeight={e.active ? 800 : 500}
              >
                {en ? `Expert ${e.n}` : `Experto ${e.n}`}
              </text>
            </Card>
            {e.active && (
              <m.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 14,
                  delay: d + 0.7,
                }}
              >
                <Check
                  x={652}
                  y={e.y + 13}
                  width={16}
                  height={16}
                  color={GREEN}
                  strokeWidth={3}
                />
                <text
                  x="672"
                  y={e.y + 27}
                  fill={GREEN}
                  fontSize="12"
                  fontWeight="800"
                >
                  {en ? "ACTIVE" : "ACTIVO"}
                </text>
              </m.g>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 2. The numbers ───────────── */

function NumbersSlide() {
  const { en, tone, reduced } = useDeck();
  const bar = (y: number, active: number, d: number) => (
    <g>
      <rect x="140" y={y} width="520" height="16" rx="8" fill={INK.panelHi} />
      <GrowBar
        x={140}
        y={y}
        w={520}
        h={16}
        r={8}
        fill={tone(30)}
        delay={d}
        duration={1}
      />
      <GrowBar
        x={140}
        y={y}
        w={Math.max(12, 520 * active)}
        h={16}
        r={8}
        fill={GREEN}
        delay={d + 0.8}
        duration={0.8}
      />
    </g>
  );
  return (
    <g>
      <SlideTitle>{en ? "The Numbers" : "Los Números"}</SlideTitle>
      <Card x={100} y={74} w={600} h={136} r={16} delay={0.2} stroke={tone(45)}>
        <text
          x="400"
          y="102"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="18"
          fontWeight="800"
        >
          DeepSeek V4-Pro (2026)
        </text>
        <text x="260" y="132" textAnchor="middle" fill={INK.body} fontSize="14">
          Total:{" "}
          <CountUp
            inline
            to={1.6}
            decimals={1}
            suffix="T"
            fontWeight="800"
            fill={tone(65)}
            delay={0.6}
            duration={1.2}
          />{" "}
          {en ? "params" : "parámetros"}
        </text>
        <text x="540" y="132" textAnchor="middle" fill={INK.body} fontSize="14">
          {en ? "Active:" : "Activos:"}{" "}
          <CountUp
            inline
            to={49}
            suffix="B"
            fontWeight="800"
            fill={GREEN}
            delay={1.2}
            duration={1}
          />{" "}
          {en ? "per token" : "por token"}
        </text>
        <text
          x="400"
          y="194"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "= Only ~3% of the parameters work per token"
            : "= Solo ~3% de los parámetros trabaja por token"}
        </text>
      </Card>
      {bar(150, 0.031, 0.6)}

      <Card
        x={100}
        y={226}
        w={600}
        h={112}
        r={16}
        delay={0.8}
        stroke={tone(35)}
      >
        <text
          x="400"
          y="254"
          textAnchor="middle"
          fill={tone(66)}
          fontSize="16"
          fontWeight="800"
        >
          Mixtral 8x7B (2023)
        </text>
        <text
          x="260"
          y="282"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          Total:{" "}
          <CountUp
            inline
            to={46.7}
            decimals={1}
            suffix="B"
            fontWeight="800"
            fill={tone(65)}
            delay={1.2}
            duration={1.2}
          />
        </text>
        <text
          x="540"
          y="282"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en ? "Active:" : "Activos:"}{" "}
          <CountUp
            inline
            to={12.9}
            decimals={1}
            suffix="B"
            fontWeight="800"
            fill={GREEN}
            delay={1.6}
            duration={1}
          />
        </text>
      </Card>
      {bar(302, 12.9 / 46.7, 1.2)}

      <FadeText
        x="400"
        y="370"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.8}
      >
        {en
          ? "Mixtral: 8 experts per layer, 2 active per token"
          : "Mixtral: 8 expertos por capa, 2 activos por token"}
      </FadeText>
      {Array.from({ length: 8 }).map((_, k) => {
        // Two experts light up at a time, the pair moving along with each token
        const pairs = [
          [0, 3],
          [2, 6],
          [1, 5],
          [4, 7],
        ];
        const lit = pairs.map((p) => (p.includes(k) ? 1 : 0.2));
        return (
          <m.rect
            key={k}
            x={262 + k * 36}
            y="382"
            width="28"
            height="28"
            rx="6"
            fill={tone(50)}
            initial={{ opacity: 0 }}
            animate={
              reduced
                ? { opacity: k === 0 || k === 3 ? 1 : 0.2 }
                : { opacity: [...lit, lit[0]] }
            }
            transition={{
              duration: 4,
              times: [0, 0.25, 0.5, 0.75, 1],
              repeat: reduced ? 0 : Infinity,
              delay: 2,
            }}
          />
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "Performance of a large model at a fraction of the cost"
          : "Rendimiento de modelo grande a fracción del costo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Routing is per token ───────────── */

function PerTokenSlide() {
  const { en, tone, ids } = useDeck();
  const rows = [
    { q: en ? 'Token "Solve"' : 'Token "Resuelve"', picks: [3, 7] },
    { q: en ? 'Token "this"' : 'Token "esta"', picks: [1, 3] },
    { q: 'Token "integral"', picks: [5, 8] },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Routing Is Per Token" : "El Ruteo es por Token"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 108;
        const d = 0.3 + i * 0.6;
        const cy = y + 40;
        return (
          <g key={r.q}>
            <Card
              x={40}
              y={y + 12}
              w={200}
              h={56}
              r={12}
              delay={d}
              stroke={INK.stroke}
            >
              <text
                x="140"
                y={y + 45}
                textAnchor="middle"
                fill={INK.text}
                fontSize="14"
              >
                {r.q}
              </text>
            </Card>
            <DrawLine
              x1={242}
              y1={cy}
              x2={266}
              y2={cy}
              stroke={tone(45)}
              strokeWidth="2"
              delay={d + 0.3}
              duration={0.2}
            />
            {/* The 8 experts of this layer: two light up */}
            {Array.from({ length: 8 }).map((_, k) => {
              const n = k + 1;
              const on = r.picks.includes(n);
              const ex = 278 + (k % 4) * 26;
              const ey = y + 14 + Math.floor(k / 4) * 28;
              return (
                <m.g
                  key={k}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: d + 0.35 + k * 0.03 }}
                >
                  <rect
                    x={ex}
                    y={ey}
                    width="22"
                    height="24"
                    rx="5"
                    fill={on ? tone(22) : INK.panel}
                    stroke={on ? tone(60) : INK.stroke}
                    filter={on ? `url(#${ids.glow})` : undefined}
                  />
                  <text
                    x={ex + 11}
                    y={ey + 17}
                    textAnchor="middle"
                    fill={on ? tone(80) : INK.dim}
                    fontSize="12"
                    fontWeight={on ? 800 : 400}
                  >
                    {n}
                  </text>
                </m.g>
              );
            })}
            {r.picks.map((n, j) => {
              const k = n - 1;
              // Leave from the grid's right edge, level with the picked cell's row, so the
              // connector never crosses other cells; the two expert cards are stacked.
              const from = { x: 384, y: y + 26 + Math.floor(k / 4) * 28 };
              const card = { x: 470, y: y + 6 + j * 46 };
              const path = `M${from.x},${from.y} C${from.x + 44},${from.y} ${card.x - 44},${card.y + 20} ${card.x},${card.y + 20}`;
              return (
                <g key={n}>
                  <m.path
                    d={path}
                    fill="none"
                    stroke={tone(50)}
                    strokeWidth="1.8"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: d + 0.6 + j * 0.15 }}
                  />
                  <FlowDots
                    path={path}
                    count={1}
                    dur={1.3}
                    r={3}
                    color={tone(78)}
                    delay={d + 1.1 + j * 0.2}
                  />
                  <Card
                    x={card.x}
                    y={card.y}
                    w={190}
                    h={40}
                    r={11}
                    delay={d + 0.7 + j * 0.15}
                    stroke={tone(50)}
                    fill={tone(8)}
                  >
                    <text
                      x={card.x + 95}
                      y={card.y + 25}
                      textAnchor="middle"
                      fill={tone(72)}
                      fontSize="14"
                      fontWeight="800"
                    >
                      {en ? `Expert ${n}` : `Experto ${n}`}
                    </text>
                  </Card>
                </g>
              );
            })}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="600"
        delay={2.4}
      >
        {en
          ? "Each token, in each layer, picks its experts — they don't specialize by topic"
          : "Cada token, en cada capa, elige sus expertos — no se especializan por tema"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Advantages ───────────── */

function ProsSlide() {
  const { en, tone } = useDeck();
  // Each advantage shows either an animated number or a pulsing icon on its right.
  const items: {
    icon: LucideIcon;
    text: string;
    color: string;
    stat?: { to: number; decimals?: number; suffix: string };
  }[] = [
    {
      icon: Zap,
      text: en
        ? "Less compute per token than an equally large dense model"
        : "Menos cómputo por token que un denso igual de grande",
      color: tone(62),
      stat: { to: 3, suffix: "%" },
    },
    {
      icon: Coins,
      text: en
        ? "Cheaper to train and serve per token"
        : "Entrenar y servir sale más barato por token",
      color: "hsl(45,85%,60%)",
    },
    {
      icon: Brain,
      text: en
        ? "Many total parameters with moderate compute"
        : "Muchos parámetros totales con cómputo moderado",
      color: PURPLE,
      stat: { to: 1.6, decimals: 1, suffix: "T" },
    },
    {
      icon: TrendingUp,
      text: en
        ? "Capacity grows faster than compute"
        : "Crece la capacidad sin crecer igual el cómputo",
      color: GREEN,
    },
    {
      icon: Leaf,
      text: en
        ? "Less energy per generated token"
        : "Menos energía por token generado",
      color: "hsl(120,55%,55%)",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Advantages of MoE" : "Ventajas del MoE"}</SlideTitle>
      {items.map((it, i) => {
        const y = 76 + i * 72;
        const d = 0.2 + i * 0.2;
        return (
          <g key={it.text}>
            <Card
              x={50}
              y={y}
              w={580}
              h={56}
              r={12}
              delay={d}
              stroke={tone(30)}
            >
              <text x="118" y={y + 33} fill={INK.text} fontSize="14">
                {it.text}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={84}
              y={y + 28}
              size={36}
              color={it.color}
              delay={d + 0.15}
              ripple={false}
            />
            <Card
              x={646}
              y={y + 6}
              w={96}
              h={44}
              r={11}
              delay={d + 0.2}
              stroke={it.color}
              fill={tone(7)}
            />
            {it.stat ? (
              <CountUp
                x="694"
                y={y + 34}
                textAnchor="middle"
                fill={it.color}
                fontSize="15"
                fontWeight="800"
                to={it.stat.to}
                decimals={it.stat.decimals ?? 0}
                suffix={it.stat.suffix}
                delay={d + 0.4}
                duration={1.2}
              />
            ) : (
              <Reveal from="scale" spring delay={d + 0.4}>
                <Pulse scale={1.15} duration={1.8} delay={d}>
                  <it.icon
                    x={682}
                    y={y + 16}
                    width={24}
                    height={24}
                    color={it.color}
                  />
                </Pulse>
              </Reveal>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Challenges ───────────── */

function ConsSlide() {
  const { en, tone, reduced } = useDeck();
  const items: { icon: LucideIcon; text: string }[] = [
    {
      icon: HardDrive,
      text: en
        ? "Requires more memory (all experts loaded)"
        : "Requiere más memoria (todos los expertos cargados)",
    },
    {
      icon: Shuffle,
      text: en
        ? "Router can make assignment mistakes"
        : "El router puede cometer errores de asignación",
    },
    {
      icon: Scale,
      text: en
        ? "Load balancing: avoid overloaded experts"
        : "Balancear carga: evitar expertos sobrecargados",
    },
    {
      icon: Wrench,
      text: en
        ? "More complex to train and debug"
        : "Más complejo de entrenar y depurar",
    },
    {
      icon: Radio,
      text: en
        ? "Spreading experts across GPUs needs heavy communication"
        : "Repartir expertos entre GPUs exige mucha comunicación",
    },
  ];
  const loop = (duration: number) => ({
    duration,
    repeat: Infinity,
    ease: "easeInOut" as const,
  });
  return (
    <g>
      <SlideTitle>{en ? "Challenges of MoE" : "Desafíos del MoE"}</SlideTitle>
      {items.map((it, i) => {
        const y = 76 + i * 66;
        const d = 0.2 + i * 0.2;
        const cx = 700;
        const cy = y + 26;
        return (
          <g key={it.text}>
            <Card
              x={50}
              y={y}
              w={700}
              h={52}
              r={12}
              delay={d}
              stroke="hsl(0,40%,32%)"
              fill="hsl(0,25%,6%)"
            >
              <text x="116" y={y + 31} fill={INK.text} fontSize="14">
                {it.text}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={82}
              y={cy}
              size={34}
              color={RED}
              delay={d + 0.15}
              ripple={false}
            />
            {/* A tiny animation of each problem */}
            <Reveal from="fade" delay={d + 0.5}>
              {i === 0 && (
                <g>
                  <rect
                    x={cx - 26}
                    y={cy - 7}
                    width="52"
                    height="14"
                    rx="4"
                    fill={INK.panelHi}
                    stroke={INK.stroke}
                  />
                  <m.rect
                    x={cx - 26}
                    y={cy - 7}
                    height="14"
                    rx="4"
                    fill={RED}
                    initial={{ width: 0 }}
                    animate={{ width: 50 }}
                    transition={{ duration: 1.4, delay: d + 0.6 }}
                  />
                </g>
              )}
              {i === 1 && (
                <m.g
                  animate={reduced ? undefined : { x: [0, -5, 5, -3, 0] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 1.4,
                  }}
                >
                  <Shuffle
                    x={cx - 12}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={tone(60)}
                  />
                </m.g>
              )}
              {i === 2 && (
                <m.g
                  animate={reduced ? undefined : { rotate: [-12, 12, -12] }}
                  transition={loop(2.4)}
                >
                  <Scale
                    x={cx - 12}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={tone(60)}
                  />
                </m.g>
              )}
              {i === 3 && (
                <m.g
                  animate={reduced ? undefined : { rotate: [0, 25, -10, 0] }}
                  transition={loop(1.8)}
                >
                  <Wrench
                    x={cx - 12}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={tone(60)}
                  />
                </m.g>
              )}
              {i === 4 && (
                <g>
                  <Cpu
                    x={cx - 34}
                    y={cy - 9}
                    width={18}
                    height={18}
                    color={tone(60)}
                  />
                  <Cpu
                    x={cx + 16}
                    y={cy - 9}
                    width={18}
                    height={18}
                    color={tone(60)}
                  />
                  <FlowDots
                    path={`M${cx - 14},${cy} L${cx + 14},${cy}`}
                    count={3}
                    dur={0.9}
                    r={2.2}
                    color={tone(78)}
                  />
                </g>
              )}
            </Reveal>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Despite the challenges, MoE is very popular in large models"
          : "A pesar de los desafíos, MoE es muy popular en modelos grandes"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={70}
        y={74}
        w={660}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={124}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={
          en
            ? [
                {
                  icon: Users,
                  text: "Several 'expert' sub-networks in each layer",
                  color: tone(65),
                },
                {
                  icon: Shuffle,
                  text: "A router picks which experts each token uses",
                  color: BLUE,
                },
                {
                  icon: Zap,
                  text: "Only a few experts activate per token",
                  color: "hsl(45,85%,62%)",
                },
                {
                  icon: Coins,
                  text: "Many parameters, less compute per token",
                  color: GREEN,
                },
                {
                  icon: Trophy,
                  text: "DeepSeek and Mixtral use this architecture",
                  color: tone(65),
                },
                {
                  icon: Sparkles,
                  text: "Widely used in large models since 2024",
                  color: PURPLE,
                },
              ]
            : [
                {
                  icon: Users,
                  text: "Varias sub-redes 'expertas' en cada capa",
                  color: tone(65),
                },
                {
                  icon: Shuffle,
                  text: "Un router elige qué expertos usa cada token",
                  color: BLUE,
                },
                {
                  icon: Zap,
                  text: "Solo unos pocos expertos se activan por token",
                  color: "hsl(45,85%,62%)",
                },
                {
                  icon: Coins,
                  text: "Muchos parámetros, menos cómputo por token",
                  color: GREEN,
                },
                {
                  icon: Trophy,
                  text: "DeepSeek y Mixtral usan esta arquitectura",
                  color: tone(65),
                },
                {
                  icon: Sparkles,
                  text: "Muy usado en modelos grandes desde 2024",
                  color: PURPLE,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
