import { m } from "./kit/motion";
import {
  AlertTriangle,
  BarChart3,
  Eye,
  KeyRound,
  Lightbulb,
  Microscope,
  Package,
  RefreshCw,
  Search,
  Users,
  Zap,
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
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,62%,60%)";
const PINK = "hsl(330,70%,64%)";
const BLUE = "hsl(200,65%,62%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnSelfAttention() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Self-Attention Mechanism" : "Mecanismo de Auto-Atención"}
      subtitle={
        en
          ? "How AI understands the context of each word"
          : "Cómo la IA entiende el contexto de cada palabra"
      }
      hue={280}
      sat={60}
      slides={[
        IdeaSlide,
        QkvSlide,
        ScoresSlide,
        MultiHeadSlide,
        QuadraticSlide,
        SolutionsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. "bank" looks at the rest of the sentence ───────────── */

const CW = 9; // mono glyph width at 15px

function Sentence({
  text,
  y,
  from,
  to,
  color,
  delay,
}: {
  text: string;
  y: number;
  from: number;
  to: number;
  color: string;
  delay: number;
}) {
  const { reduced } = useDeck();
  const words = text.split(" ");
  const total = text.length * CW;
  let x = 400 - total / 2;
  const centers = words.map((w) => {
    const c = x + (w.length * CW) / 2;
    x += (w.length + 1) * CW;
    return c;
  });
  const [x1, x2] = [centers[from], centers[to]];
  return (
    <g>
      {words.map((w, i) => (
        <FadeText
          key={i}
          x={centers[i]}
          y={y}
          textAnchor="middle"
          fill={i === from || i === to ? color : INK.text}
          fontSize="15"
          fontWeight={i === from || i === to ? 800 : 400}
          fontFamily={MONO}
          delay={delay + i * 0.06}
        >
          {w}
        </FadeText>
      ))}
      <DrawPath
        d={`M${x1},${y - 17} Q${(x1 + x2) / 2},${y - 52} ${x2},${y - 17}`}
        stroke={color}
        strokeWidth="2"
        delay={delay + 0.7}
        duration={0.7}
      />
      <FlowDots
        path={`M${x1},${y - 17} Q${(x1 + x2) / 2},${y - 52} ${x2},${y - 17}`}
        count={2}
        dur={1.3}
        r={3}
        color={color}
        delay={delay + 1.4}
      />
      <m.circle
        cx={x1}
        cy={y - 5}
        r="22"
        fill={color}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.12 } : { opacity: [0, 0.2, 0] }}
        transition={
          reduced
            ? { delay }
            : { duration: 1.8, repeat: Infinity, delay: delay + 1.4 }
        }
      />
    </g>
  );
}

function IdeaSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "The Key Idea" : "La Idea Clave"}</SlideTitle>
      <Card
        x={70}
        y={80}
        w={660}
        h={104}
        r={14}
        delay={0.1}
        stroke={tone(35)}
      />
      <Sentence
        text={
          en
            ? '"The bank of the river was green"'
            : '"El banco del río estaba verde"'
        }
        y={138}
        from={1}
        to={en ? 4 : 3}
        color={GREEN}
        delay={0.3}
      />
      <FadeText
        x="400"
        y="168"
        textAnchor="middle"
        fill={GREEN}
        fontSize="13"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? 'bank → connected to "river" → riverbank'
          : 'banco → conectado a "río" → ribera'}
      </FadeText>
      <Card
        x={70}
        y={196}
        w={660}
        h={104}
        r={14}
        delay={0.5}
        stroke={tone(35)}
      />
      <Sentence
        text={
          en
            ? '"I went to the bank to get money"'
            : '"Fui al banco a sacar dinero"'
        }
        y={254}
        from={en ? 4 : 2}
        to={en ? 7 : 5}
        color={GOLD}
        delay={1.2}
      />
      <FadeText
        x="400"
        y="284"
        textAnchor="middle"
        fill={GOLD}
        fontSize="13"
        fontWeight="700"
        delay={2.5}
      >
        {en
          ? 'bank → connected to "money" → financial bank'
          : 'banco → conectado a "dinero" → entidad financiera'}
      </FadeText>
      <ConceptList
        x={110}
        y={340}
        dy={44}
        delay={2.7}
        fontSize={14.5}
        items={[
          {
            icon: Eye,
            text: en
              ? "AI reviews the ENTIRE sentence to understand each word"
              : "La IA revisa TODA la frase para entender cada palabra",
            color: tone(68),
          },
          {
            icon: BarChart3,
            text: en
              ? "Assigns 'importance scores' between words"
              : "Asigna 'puntuación de importancia' entre palabras",
            color: BLUE,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Same word, different meaning based on context"
              : "Misma palabra, diferente significado según contexto",
            color: GOLD,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Query, Key, Value — a search that finds a match ───────────── */

function QkvSlide() {
  const { en, tone, reduced } = useDeck();
  const rows: {
    icon: LucideIcon;
    name: string;
    q: string;
    desc: string;
    color: string;
  }[] = [
    {
      icon: Search,
      name: "Query (Q)",
      q: en ? "What am I looking for?" : "¿Qué estoy buscando?",
      desc: en ? "The current word asking" : "La palabra actual preguntando",
      color: tone(66),
    },
    {
      icon: KeyRound,
      name: "Key (K)",
      q: en ? "What do I offer?" : "¿Qué ofrezco?",
      desc: en
        ? "Each other word advertising"
        : "Cada otra palabra ofreciéndose",
      color: PINK,
    },
    {
      icon: Package,
      name: "Value (V)",
      q: en ? "My actual content" : "Mi contenido real",
      desc: en
        ? "The real information to retrieve"
        : "La información real a recuperar",
      color: BLUE,
    },
  ];
  // The match cycles through three candidate words
  const cycle = { duration: 4.5, repeat: Infinity, ease: "easeInOut" as const };
  return (
    <g>
      <SlideTitle>Query, Key, Value</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 108;
        const d = 0.2 + i * 0.3;
        return (
          <g key={r.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={88}
              r={16}
              delay={d}
              stroke={r.color}
            />
            <IconBadge
              icon={r.icon}
              x={88}
              y={y + 44}
              size={46}
              color={r.color}
              delay={d + 0.1}
            />
            <FadeText
              x="128"
              y={y + 38}
              fill={r.color}
              fontSize="18"
              fontWeight="900"
              delay={d + 0.15}
            >
              {r.name}
            </FadeText>
            <FadeText
              x="290"
              y={y + 38}
              fill={INK.text}
              fontSize="14.5"
              delay={d + 0.2}
            >
              {`"${r.q}"`}
            </FadeText>
            <FadeText
              x="128"
              y={y + 64}
              fill={INK.muted}
              fontSize="13"
              delay={d + 0.25}
            >
              {r.desc}
            </FadeText>
            {/* Three candidate slots on the right */}
            {[0, 1, 2].map((k) => (
              <rect
                key={k}
                x={570 + k * 60}
                y={y + 30}
                width="46"
                height="28"
                rx="7"
                fill={INK.panelHi}
                stroke={INK.stroke}
              />
            ))}
          </g>
        );
      })}
      {/* Q: a magnifier scans the candidates */}
      <m.g
        initial={{ opacity: 0, x: 0 }}
        animate={
          reduced ? { opacity: 1 } : { opacity: 1, x: [0, 60, 120, 60, 0] }
        }
        transition={
          reduced
            ? { delay: 1.2 }
            : { opacity: { delay: 1.2 }, x: { ...cycle, delay: 1.2 } }
        }
      >
        <Search x={582} y={113} width={22} height={22} color={tone(72)} />
      </m.g>
      {/* K: the best-matching key lights up */}
      <m.rect
        x={570}
        y={218}
        width="46"
        height="28"
        rx="7"
        fill={PINK}
        initial={{ opacity: 0, x: 0 }}
        animate={
          reduced
            ? { opacity: 0.6, x: 60 }
            : { opacity: [0, 0.7, 0.7, 0.7, 0], x: [0, 60, 120, 60, 0] }
        }
        transition={reduced ? { delay: 1.4 } : { ...cycle, delay: 1.4 }}
      />
      <KeyRound x={642} y={223} width={18} height={18} color={INK.text} />
      {/* V: the matched value gets pulled out */}
      <m.rect
        x={570}
        y={326}
        width="46"
        height="28"
        rx="7"
        fill={BLUE}
        initial={{ opacity: 0, x: 0, y: 0 }}
        animate={
          reduced
            ? { opacity: 0.6, x: 60 }
            : {
                opacity: [0, 0.8, 0.8, 0.8, 0],
                x: [0, 60, 120, 60, 0],
                y: [0, -6, 0, -6, 0],
              }
        }
        transition={reduced ? { delay: 1.6 } : { ...cycle, delay: 1.6 }}
      />
      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="15"
        fontWeight="700"
        delay={1.8}
      >
        {"Score = Q × K → " +
          (en ? "how much attention to pay" : "cuánta atención prestar")}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. The attention matrix, scanned row by row ───────────── */

function ScoresSlide() {
  const { en, tone, reduced } = useDeck();
  const words = en
    ? ["The", "cat", "sat", "on", "mat"]
    : ["El", "gato", "se", "sentó", "alfombra"];
  const M = [
    [0.9, 0.3, 0.1, 0.2, 0.1],
    [0.2, 0.8, 0.1, 0.1, 0.4],
    [0.1, 0.3, 0.7, 0.5, 0.1],
    [0.2, 0.1, 0.4, 0.8, 0.3],
    [0.1, 0.5, 0.1, 0.3, 0.9],
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Attention Scores" : "Puntuaciones de Atención"}
      </SlideTitle>
      {words.map((w, i) => (
        <g key={w}>
          <FadeText
            x={217 + i * 100}
            y="96"
            textAnchor="middle"
            fill={tone(70)}
            fontSize="13"
            fontWeight="800"
            delay={0.2 + i * 0.05}
          >
            {w}
          </FadeText>
          <FadeText
            x="158"
            y={137 + i * 50}
            textAnchor="end"
            fill={tone(70)}
            fontSize="13"
            fontWeight="800"
            delay={0.2 + i * 0.05}
          >
            {w}
          </FadeText>
        </g>
      ))}
      {M.map((row, i) =>
        row.map((v, j) => (
          <m.g
            key={`${i}-${j}`}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 16,
              delay: 0.5 + (i + j) * 0.07,
            }}
            style={{ transformOrigin: "50% 50%" }}
          >
            <rect
              x={175 + j * 100}
              y={112 + i * 50}
              width="85"
              height="40"
              rx="7"
              fill={`hsla(280,60%,${20 + v * 40}%,${0.3 + v * 0.7})`}
              stroke={tone(25)}
              strokeWidth="0.6"
            />
            <text
              x={217 + j * 100}
              y={137 + i * 50}
              textAnchor="middle"
              fill={INK.text}
              fontSize="13"
              fontWeight={v >= 0.7 ? 800 : 400}
            >
              {v.toFixed(1)}
            </text>
          </m.g>
        )),
      )}
      {/* A scanner walks down the rows: one word attending to the others */}
      <m.rect
        x={170}
        y={108}
        width="500"
        height="48"
        rx="9"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
        initial={{ opacity: 0, y: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : { opacity: 1, y: [0, 0, 50, 50, 100, 100, 150, 150, 200, 200, 0] }
        }
        transition={
          reduced
            ? { delay: 2.2 }
            : {
                opacity: { delay: 2.2 },
                y: {
                  duration: 9,
                  times: [
                    0, 0.16, 0.2, 0.36, 0.4, 0.56, 0.6, 0.76, 0.8, 0.96, 1,
                  ],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.2,
                },
              }
        }
      />
      <FadeText
        x="400"
        y="400"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={2}
      >
        {en
          ? "Higher score = more attention between words"
          : "Mayor score = más atención entre palabras"}
      </FadeText>
      <FadeText
        x="400"
        y="430"
        textAnchor="middle"
        fill={GOLD}
        fontSize="14"
        fontWeight="700"
        delay={2.3}
      >
        {en
          ? "Each row: how much attention that word pays to the others"
          : "Cada fila: cuánta atención presta esa palabra a las demás"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Multi-head: each head draws its own arcs, all at once ───────────── */

function MultiHeadSlide() {
  const { en, tone } = useDeck();
  const heads = [
    {
      head: "H1",
      label: en ? "Grammar (subject-verb)" : "Gramática (sujeto-verbo)",
      color: tone(66),
      arcs: [[0, 2]],
    },
    {
      head: "H2",
      label: en ? "Semantics (meaning)" : "Semántica (significado)",
      color: PINK,
      arcs: [[1, 4]],
    },
    {
      head: "H3",
      label: en ? "Position (distance)" : "Posición (distancia)",
      color: BLUE,
      arcs: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
      ],
    },
    {
      head: "H4",
      label: en ? "Co-reference (pronouns)" : "Co-referencia (pronombres)",
      color: GREEN,
      arcs: [[4, 0]],
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Multiple 'heads' look at different patterns"
            : "Múltiples 'cabezas' buscan patrones diferentes"
        }
      >
        {en ? "Multi-Head Attention" : "Atención Multi-Cabeza"}
      </SlideTitle>
      {heads.map((h, i) => {
        const y = 100 + i * 80;
        const d = 0.2 + i * 0.2;
        const dotY = y + 46;
        const dx = (k: number) => 480 + k * 58;
        return (
          <g key={h.head}>
            <Card
              x={40}
              y={y}
              w={720}
              h={64}
              r={14}
              delay={d}
              stroke={h.color}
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
                cx="82"
                cy={y + 32}
                r="19"
                fill={h.color}
                fillOpacity="0.2"
                stroke={h.color}
                strokeWidth="1.5"
              />
              <text
                x="82"
                y={y + 37}
                textAnchor="middle"
                fill={h.color}
                fontSize="13.5"
                fontWeight="900"
              >
                {h.head}
              </text>
            </m.g>
            <FadeText
              x="118"
              y={y + 28}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="700"
              delay={d + 0.15}
            >
              {h.label}
            </FadeText>
            <FadeText
              x="118"
              y={y + 48}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {en ? "Parallel computation" : "Cálculo en paralelo"}
            </FadeText>
            {[0, 1, 2, 3, 4].map((k) => (
              <circle
                key={k}
                cx={dx(k)}
                cy={dotY}
                r="5"
                fill={INK.panelHi}
                stroke={h.color}
                strokeWidth="1.2"
              />
            ))}
            {h.arcs.map(([a, b], k) => {
              const p = `M${dx(a)},${dotY - 7} Q${(dx(a) + dx(b)) / 2},${dotY - 7 - Math.abs(b - a) * 9 - 10} ${dx(b)},${dotY - 7}`;
              return (
                <g key={k}>
                  <DrawPath
                    d={p}
                    stroke={h.color}
                    strokeWidth="1.8"
                    delay={d + 0.5 + k * 0.1}
                    duration={0.6}
                  />
                  <FlowDots
                    path={p}
                    count={1}
                    dur={1.4}
                    r={2.8}
                    color={h.color}
                    delay={1.4}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "GPT-3 has 96 attention heads per layer"
          : "GPT-3 tiene 96 cabezas de atención por capa"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. O(n²): the grid grows as a square ───────────── */

function QuadraticSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = [
    { tokens: "1K", ops: "1M", time: "~1ms" },
    { tokens: "8K", ops: "64M", time: "~10ms" },
    { tokens: "32K", ops: en ? "1B" : "1,000M", time: "~100ms" },
    { tokens: "128K", ops: en ? "16B" : "16,000M", time: "~1.6s" },
    { tokens: "1M", ops: en ? "1T" : "1 billón de", time: "~100s" },
  ];
  const N = 8;
  const cell = 21;
  const gx = 560;
  const gy = 108;
  return (
    <g>
      <SlideTitle>
        {en ? "Attention is O(n²)" : "La Atención es O(n²)"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 84 + i * 66;
        const d = 0.2 + i * 0.2;
        const slow = i > 2;
        return (
          <g key={r.tokens}>
            <Card
              x={40}
              y={y}
              w={470}
              h={52}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="64"
              y={y + 32}
              fill={tone(70)}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.tokens + " tokens"}
            </FadeText>
            <FadeText
              x={en ? 200 : 190}
              y={y + 32}
              fill={INK.body}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.ops + (en ? " operations" : " operaciones")}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 13,
                delay: d + 0.3,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <rect
                x="392"
                y={y + 12}
                width="96"
                height="28"
                rx="14"
                fill={slow ? "hsl(0,45%,14%)" : "hsl(140,40%,12%)"}
                stroke={slow ? RED : GREEN}
              />
              <text
                x="440"
                y={y + 31}
                textAnchor="middle"
                fill={slow ? RED : GREEN}
                fontSize="13.5"
                fontWeight="800"
              >
                {r.time}
              </text>
            </m.g>
          </g>
        );
      })}
      {/* n × n grid: as n grows, the lit square grows quadratically */}
      <Card
        x={540}
        y={88}
        w={220}
        h={232}
        r={14}
        delay={0.3}
        stroke={tone(30)}
        fill={tone(7)}
      />
      {Array.from({ length: N * N }).map((_, k) => {
        const r = Math.floor(k / N);
        const c = k % N;
        const ring = Math.max(r, c);
        return (
          <m.rect
            key={k}
            x={gx + c * cell}
            y={gy + r * cell}
            width={cell - 3}
            height={cell - 3}
            rx="3"
            fill={tone(30 + ring * 5)}
            initial={{ opacity: 0.08 }}
            animate={
              reduced ? { opacity: 0.85 } : { opacity: [0.08, 0.9, 0.9, 0.08] }
            }
            transition={
              reduced
                ? { delay: 0.6 }
                : {
                    duration: 6,
                    times: [0, 0.08, 0.85, 1],
                    repeat: Infinity,
                    delay: 0.8 + ring * 0.45,
                  }
            }
          />
        );
      })}
      <FadeText
        x="650"
        y="300"
        textAnchor="middle"
        fill={tone(72)}
        fontSize="13.5"
        fontWeight="800"
        delay={0.8}
      >
        n × n
      </FadeText>
      <FadeText
        x="400"
        y="438"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Doubling tokens = 4x computation → this is the bottleneck"
          : "Duplicar tokens = 4x computación → este es el cuello de botella"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Solutions, each with a mini attention pattern ───────────── */

function MiniMatrix({
  x,
  y,
  lit,
  color,
  delay,
}: {
  x: number;
  y: number;
  lit: (r: number, c: number) => boolean;
  color: string;
  delay: number;
}) {
  const { reduced } = useDeck();
  return (
    <g>
      {Array.from({ length: 36 }).map((_, k) => {
        const r = Math.floor(k / 6);
        const c = k % 6;
        const on = lit(r, c);
        return (
          <m.rect
            key={k}
            x={x + c * 7}
            y={y + r * 7}
            width="6"
            height="6"
            rx="1.5"
            fill={on ? color : INK.panelHi}
            initial={{ opacity: 0 }}
            animate={
              on && !reduced ? { opacity: [0.4, 1, 0.4] } : { opacity: 1 }
            }
            transition={
              on && !reduced
                ? {
                    duration: 1.8,
                    repeat: Infinity,
                    delay: delay + (r + c) * 0.05,
                  }
                : { delay }
            }
          />
        );
      })}
    </g>
  );
}

function SolutionsSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const rows: { icon: LucideIcon; label: string; desc: string }[] = [
    {
      icon: Search,
      label: en ? "Sliding Window" : "Ventana Deslizante",
      desc: en
        ? "Only attend to nearby tokens"
        : "Solo atender tokens cercanos",
    },
    {
      icon: Zap,
      label: "Flash Attention",
      desc: en ? "Optimize GPU memory usage" : "Optimizar uso de memoria GPU",
    },
    {
      icon: RefreshCw,
      label: "Ring Attention",
      desc: en
        ? "Distribute attention across GPUs"
        : "Distribuir atención entre GPUs",
    },
    {
      icon: BarChart3,
      label: "Sparse Attention",
      desc: en
        ? "Attend only to relevant positions"
        : "Atender solo posiciones relevantes",
    },
    {
      icon: Microscope,
      label: "Mamba / SSM",
      desc: en
        ? "Alternatives without quadratic attention"
        : "Alternativas sin atención cuadrática",
    },
  ];
  const sparse = new Set([
    "0-0",
    "1-1",
    "2-0",
    "2-2",
    "3-3",
    "4-1",
    "4-4",
    "5-0",
    "5-3",
    "5-5",
  ]);
  return (
    <g>
      <SlideTitle>
        {en ? "Solutions to O(n²)" : "Soluciones al O(n²)"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 76 + i * 72;
        const d = 0.2 + i * 0.2;
        const cy = y + 29;
        return (
          <g key={r.label}>
            <Card
              x={40}
              y={y}
              w={720}
              h={58}
              r={12}
              delay={d}
              stroke={tone(25)}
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
              fontSize="14"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.label}
            </FadeText>
            <FadeText
              x="102"
              y={y + 44}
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
                <MiniMatrix
                  x={660}
                  y={y + 8}
                  lit={(a, b) => b <= a && a - b <= 1}
                  color={c}
                  delay={d + 0.4}
                />
              )}
              {i === 1 &&
                // Tiles processed one block at a time
                [0, 1, 2, 3].map((k) => (
                  <m.rect
                    key={k}
                    x={612 + k * 34}
                    y={cy - 12}
                    width="28"
                    height="24"
                    rx="4"
                    fill={GOLD}
                    initial={{ opacity: 0.15 }}
                    animate={
                      reduced ? { opacity: 0.8 } : { opacity: [0.15, 1, 0.15] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 2,
                            repeat: Infinity,
                            delay: d + 0.4 + k * 0.5,
                          }
                    }
                  />
                ))}
              {i === 2 && (
                // GPUs in a ring passing a block around
                <g>
                  <circle
                    cx={690}
                    cy={cy}
                    r="16"
                    fill="none"
                    stroke={tone(35)}
                    strokeDasharray="3 3"
                  />
                  {[0, 1, 2, 3].map((k) => {
                    const a = (k * Math.PI) / 2;
                    return (
                      <rect
                        key={k}
                        x={690 + 16 * Math.cos(a) - 5}
                        y={cy + 16 * Math.sin(a) - 5}
                        width="10"
                        height="10"
                        rx="2"
                        fill={INK.panelHi}
                        stroke={c}
                      />
                    );
                  })}
                  <FlowDots
                    path={`M706,${cy} A16,16 0 1,1 705.9,${cy - 1}`}
                    count={1}
                    dur={2}
                    r={3.5}
                    color={GOLD}
                    delay={d + 0.4}
                  />
                </g>
              )}
              {i === 3 && (
                <MiniMatrix
                  x={660}
                  y={y + 8}
                  lit={(a, b) => sparse.has(`${a}-${b}`)}
                  color={c}
                  delay={d + 0.4}
                />
              )}
              {i === 4 && (
                // A linear chain of states: cost grows in a line, not a square
                <g>
                  <line
                    x1={608}
                    y1={cy}
                    x2={740}
                    y2={cy}
                    stroke={tone(35)}
                    strokeWidth="1.5"
                  />
                  {[0, 1, 2, 3, 4].map((k) => (
                    <circle
                      key={k}
                      cx={612 + k * 32}
                      cy={cy}
                      r="7"
                      fill={INK.panelHi}
                      stroke={GREEN}
                    />
                  ))}
                  <FlowDots
                    path={`M612,${cy} L740,${cy}`}
                    count={1}
                    dur={2}
                    r={4}
                    color={GREEN}
                    delay={d + 0.4}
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
        fontSize={15}
        items={[
          {
            icon: Eye,
            text: en
              ? "Each word 'looks at' all others"
              : "Cada palabra 'mira' a todas las demás",
            color: c,
          },
          {
            icon: KeyRound,
            text: en
              ? "Query-Key-Value: the core mechanism"
              : "Query-Key-Value: el mecanismo central",
            color: PINK,
          },
          {
            icon: BarChart3,
            text: en
              ? "Scores determine how much attention to pay"
              : "Scores determinan cuánta atención prestar",
            color: BLUE,
          },
          {
            icon: Users,
            text: en
              ? "Multi-Head: multiple patterns in parallel"
              : "Multi-Head: múltiples patrones en paralelo",
            color: GREEN,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "O(n²) complexity is the bottleneck"
              : "Complejidad O(n²) es el cuello de botella",
            color: RED,
          },
          {
            icon: Zap,
            text: en
              ? "Flash Attention and SSMs are active solutions"
              : "Flash Attention y SSMs son soluciones activas",
            color: GOLD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
