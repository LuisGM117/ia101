import { useEffect } from "react";
import { useMotionValue, useTransform } from "motion/react";
import { animate, m } from "./kit/motion";
import {
  BarChart3,
  Bot,
  Boxes,
  Calculator,
  Car,
  Check,
  Compass,
  Crown,
  Globe,
  RefreshCw,
  Ruler,
  Search,
  Shield,
  Target,
  Trophy,
  X,
  Zap,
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

const GREEN = "hsl(130,60%,55%)";
const BLUE = "hsl(205,70%,62%)";
const RED = "hsl(0,65%,60%)";
const ORANGE = "hsl(25,80%,58%)";

/** Green for very similar, through gold, to red for unrelated. */
const simColor = (s: number, alpha = 1) =>
  `hsla(${Math.round(Math.max(0, s) * 125)},65%,55%,${alpha})`;

export function LearnSimilitudCoseno() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Cosine Similarity" : "Similitud del Coseno"}
      subtitle={
        en
          ? "How AI measures if two things mean the same"
          : "Cómo la IA mide si dos cosas significan lo mismo"
      }
      hue={46}
      sat={85}
      slides={[
        MeasureSlide,
        MathSlide,
        ScaleSlide,
        EuclidSlide,
        UsesSlide,
        LiveSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What does it measure? The angle ───────────── */

function MeasureSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const o = { x: 110, y: 400 };

  // Live dial: one vector sweeps around, the cosine updates as it moves.
  const deg = useMotionValue(35);
  useEffect(() => {
    if (reduced) return;
    const controls = animate(deg, [10, 170, 10], {
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 2.4,
    });
    return () => controls.stop();
  }, [deg, reduced]);
  const c = { x: 690, y: 214 };
  const tipX = useTransform(
    deg,
    (a) => c.x + Math.cos((a * Math.PI) / 180) * 58,
  );
  const tipY = useTransform(
    deg,
    (a) => c.y - Math.sin((a * Math.PI) / 180) * 58,
  );
  const cosText = useTransform(
    deg,
    (a) => `cos θ = ${Math.cos((a * Math.PI) / 180).toFixed(2)}`,
  );
  const cosColor = useTransform(deg, (a) =>
    simColor(Math.cos((a * Math.PI) / 180)),
  );
  const arc = useTransform(deg, (a) => {
    const r = 22;
    const ex = c.x + Math.cos((a * Math.PI) / 180) * r;
    const ey = c.y - Math.sin((a * Math.PI) / 180) * r;
    return `M${c.x + r},${c.y} A${r},${r} 0 0 0 ${ex},${ey}`;
  });

  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The angle between two vectors in space"
            : "El ángulo entre dos vectores en el espacio"
        }
      >
        {en ? "What Does It Measure?" : "¿Qué Mide?"}
      </SlideTitle>

      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={o.x}
        y2={106}
        stroke={INK.stroke}
        strokeWidth="1.5"
        delay={0.1}
        duration={0.5}
      />
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={590}
        y2={o.y}
        stroke={INK.stroke}
        strokeWidth="1.5"
        delay={0.1}
        duration={0.5}
      />
      <FadeText x="96" y="114" fill={INK.dim} fontSize="13" delay={0.4}>
        y
      </FadeText>
      <FadeText x="592" y="418" fill={INK.dim} fontSize="13" delay={0.4}>
        x
      </FadeText>

      {/* King and Queen point almost the same way */}
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={440}
        y2={160}
        stroke={GREEN}
        strokeWidth="3"
        delay={0.4}
        duration={0.8}
      />
      <Reveal from="scale" spring delay={1.1}>
        <circle
          cx="440"
          cy="160"
          r="6"
          fill={GREEN}
          filter={`url(#${ids.glow})`}
        />
        <Crown x={452} y={140} width={18} height={18} color={GREEN} />
        <text x="474" y="155" fill={GREEN} fontSize="14" fontWeight="800">
          {en ? "King" : "Rey"}
        </text>
      </Reveal>
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={470}
        y2={210}
        stroke={BLUE}
        strokeWidth="3"
        delay={0.7}
        duration={0.8}
      />
      <Reveal from="scale" spring delay={1.4}>
        <circle
          cx="470"
          cy="210"
          r="6"
          fill={BLUE}
          filter={`url(#${ids.glow})`}
        />
        <Crown x={482} y={192} width={16} height={16} color={BLUE} />
        <text x="502" y="206" fill={BLUE} fontSize="14" fontWeight="800">
          {en ? "Queen" : "Reina"}
        </text>
      </Reveal>
      {/* Small angle between them */}
      <DrawPath
        d="M189,342 A98,98 0 0 1 197,354"
        stroke={tone(62)}
        strokeWidth="3"
        delay={1.6}
        duration={0.4}
      />
      <Pulse scale={1.2} duration={1.6} delay={2}>
        <text
          x="214"
          y="336"
          fill={tone(70)}
          fontSize="18"
          fontWeight="800"
          filter={`url(#${ids.glow})`}
        >
          θ
        </text>
      </Pulse>

      {/* Car points somewhere else entirely */}
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={510}
        y2={380}
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="6 4"
        delay={1.8}
        duration={0.8}
      />
      <Reveal from="scale" spring delay={2.4}>
        <circle cx="510" cy="380" r="5" fill={RED} />
        <Car x={520} y={360} width={18} height={18} color={RED} />
        <text x="542" y="374" fill={RED} fontSize="13.5" fontWeight="700">
          {en ? "Car" : "Auto"}
        </text>
      </Reveal>
      <DrawPath
        d="M250,302 A172,172 0 0 1 281,392"
        stroke={RED}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeDasharray="3 3"
        delay={2.4}
        duration={0.6}
      />

      {/* The dial */}
      <Card
        x={612}
        y={112}
        w={160}
        h={190}
        r={16}
        delay={1}
        stroke={tone(40)}
        fill={tone(6)}
      />
      <Reveal from="fade" delay={1.4}>
        <line
          x1={c.x}
          y1={c.y}
          x2={c.x + 58}
          y2={c.y}
          stroke={GREEN}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <m.path d={arc} fill="none" stroke={tone(62)} strokeWidth="2" />
        <m.line
          x1={c.x}
          y1={c.y}
          x2={tipX}
          y2={tipY}
          stroke={cosColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <m.circle cx={tipX} cy={tipY} r="5" fill={cosColor} />
        <circle cx={c.x} cy={c.y} r="4" fill={INK.text} />
        <m.text
          x={c.x}
          y={272}
          textAnchor="middle"
          fill={cosColor}
          fontSize="15"
          fontWeight="800"
          fontFamily="monospace"
        >
          {cosText}
        </m.text>
      </Reveal>

      <Reveal from="up" delay={2.6}>
        <rect
          x="130"
          y="430"
          width="250"
          height="38"
          rx="10"
          fill="hsl(130,40%,8%)"
          stroke={GREEN}
          strokeOpacity="0.6"
        />
        <text
          x="255"
          y="454"
          textAnchor="middle"
          fill={GREEN}
          fontSize="13"
          fontWeight="700"
        >
          {en ? "Small angle = Similar" : "Ángulo pequeño = Similares"}
        </text>
        <rect
          x="410"
          y="430"
          width="260"
          height="38"
          rx="10"
          fill="hsl(0,40%,8%)"
          stroke={RED}
          strokeOpacity="0.6"
        />
        <text
          x="540"
          y="454"
          textAnchor="middle"
          fill={RED}
          fontSize="13"
          fontWeight="700"
        >
          {en ? "Large angle = Different" : "Ángulo grande = Diferentes"}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 1. The math (simple!) ───────────── */

function MathSlide() {
  const { en, tone, ids } = useDeck();
  const steps = [
    {
      label: en ? "Dot product: " : "Producto punto: ",
      calc: "3×4 + 4×3 = 24",
    },
    { label: "|A|: ", calc: "√(9+16) = 5" },
    { label: "|B|: ", calc: "√(16+9) = 5" },
    { label: en ? "Cosine: " : "Coseno: ", calc: "24 / (5×5) = 0.96" },
  ];
  // Mini plot: 28px per unit
  const o = { x: 572, y: 432 };
  const u = 28;
  return (
    <g>
      <SlideTitle>
        {en ? "The Math (Simple!)" : "La Matemática (¡Simple!)"}
      </SlideTitle>
      <Card
        x={120}
        y={70}
        w={560}
        h={72}
        r={16}
        delay={0.2}
        stroke={tone(50)}
        fill={tone(6)}
        glow
      >
        <Typewriter
          x="400"
          y="102"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="19"
          fontFamily="monospace"
          fontWeight="800"
          delay={0.5}
          speed={30}
          text="cos(θ) = (A · B) / (|A| × |B|)"
        />
        <text
          x="400"
          y="128"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "Dot product divided by magnitudes"
            : "Producto punto dividido por magnitudes"}
        </text>
      </Card>

      <FadeText
        x="400"
        y="176"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.4}
      >
        {en ? "Example with 2D vectors:" : "Ejemplo con vectores 2D:"}
      </FadeText>
      <Card
        x={90}
        y={192}
        w={290}
        h={44}
        r={10}
        delay={1.6}
        stroke={GREEN}
        fill="hsl(130,35%,6%)"
      >
        <text
          x="235"
          y="220"
          textAnchor="middle"
          fill={GREEN}
          fontSize="14"
          fontFamily="monospace"
        >
          A = [3, 4] ({en ? "cat" : "gato"})
        </text>
      </Card>
      <Card
        x={420}
        y={192}
        w={290}
        h={44}
        r={10}
        delay={1.8}
        stroke={BLUE}
        fill="hsl(205,35%,6%)"
      >
        <text
          x="565"
          y="220"
          textAnchor="middle"
          fill={BLUE}
          fontSize="14"
          fontFamily="monospace"
        >
          B = [4, 3] ({en ? "kitten" : "gatito"})
        </text>
      </Card>

      {steps.map((s, i) => {
        const y = 284 + i * 42;
        const d = 2.2 + i * 0.45;
        const last = i === steps.length - 1;
        return (
          <Reveal key={s.calc} from="left" delay={d}>
            <circle cx="92" cy={y - 5} r="4" fill={tone(60)} />
            <text x="106" y={y} fill={INK.muted} fontSize="13.5">
              {s.label}
            </text>
            <text
              x="250"
              y={y}
              fill={last ? GREEN : tone(72)}
              fontSize="15"
              fontFamily="monospace"
              fontWeight="700"
            >
              {s.calc}
            </text>
            {last && (
              <Check
                x={418}
                y={y - 15}
                width={20}
                height={20}
                color={GREEN}
                strokeWidth={3}
              />
            )}
          </Reveal>
        );
      })}

      {/* Mini plot of both vectors */}
      <Reveal from="fade" delay={1.8}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k}>
            <line
              x1={o.x + k * u}
              y1={o.y}
              x2={o.x + k * u}
              y2={o.y - 5 * u}
              stroke={INK.stroke}
              strokeWidth="0.6"
            />
            <line
              x1={o.x}
              y1={o.y - k * u}
              x2={o.x + 5 * u}
              y2={o.y - k * u}
              stroke={INK.stroke}
              strokeWidth="0.6"
            />
          </g>
        ))}
      </Reveal>
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={o.x + 3 * u}
        y2={o.y - 4 * u}
        stroke={GREEN}
        strokeWidth="3"
        delay={2.2}
        duration={0.6}
      />
      <DrawLine
        x1={o.x}
        y1={o.y}
        x2={o.x + 4 * u}
        y2={o.y - 3 * u}
        stroke={BLUE}
        strokeWidth="3"
        delay={2.5}
        duration={0.6}
      />
      <Reveal from="scale" spring delay={2.8}>
        <circle
          cx={o.x + 3 * u}
          cy={o.y - 4 * u}
          r="5"
          fill={GREEN}
          filter={`url(#${ids.glow})`}
        />
        <text
          x={o.x + 3 * u - 8}
          y={o.y - 4 * u - 10}
          fill={GREEN}
          fontSize="13"
          fontWeight="800"
        >
          A
        </text>
        <circle
          cx={o.x + 4 * u}
          cy={o.y - 3 * u}
          r="5"
          fill={BLUE}
          filter={`url(#${ids.glow})`}
        />
        <text
          x={o.x + 4 * u + 8}
          y={o.y - 3 * u + 4}
          fill={BLUE}
          fontSize="13"
          fontWeight="800"
        >
          B
        </text>
      </Reveal>
      <DrawPath
        d={`M${o.x + 36},${o.y - 48} A60,60 0 0 1 ${o.x + 48},${o.y - 36}`}
        stroke={tone(65)}
        strokeWidth="2.5"
        delay={3.2}
        duration={0.4}
      />

      <Reveal from="up" delay={4}>
        <Pulse scale={1.05} duration={2}>
          <text
            x="400"
            y="472"
            textAnchor="middle"
            fill={GREEN}
            fontSize="15"
            fontWeight="800"
          >
            0.96 ≈ 1.0 → {en ? "Very similar!" : "¡Muy similares!"}
          </text>
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. Similarity scale ───────────── */

function ScaleSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      score: 1,
      label: en ? "Identical" : "Idénticos",
      example: en ? '"cat" ↔ "cat"' : '"gato" ↔ "gato"',
    },
    {
      score: 0.9,
      label: en ? "Very similar" : "Muy similar",
      example: en ? '"cat" ↔ "feline"' : '"gato" ↔ "felino"',
    },
    {
      score: 0.7,
      label: en ? "Related" : "Relacionado",
      example: en ? '"cat" ↔ "dog"' : '"gato" ↔ "perro"',
    },
    {
      score: 0.4,
      label: en ? "Somewhat related" : "Algo relacionado",
      example: en ? '"cat" ↔ "pet"' : '"gato" ↔ "mascota"',
    },
    {
      score: 0.1,
      label: en ? "Barely related" : "Poco relacionado",
      example: en ? '"cat" ↔ "airplane"' : '"gato" ↔ "avión"',
    },
    {
      score: 0,
      label: en ? "No relation" : "Sin relación",
      example: en ? '"cat" ↔ "logarithm"' : '"gato" ↔ "logaritmo"',
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Similarity Scale" : "Escala de Similitud"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 76 + i * 62;
        const d = 0.2 + i * 0.18;
        const color = simColor(r.score);
        const angle = Math.acos(r.score);
        const ax = 690;
        const ay = y + 38;
        return (
          <g key={r.label}>
            <Card
              x={70}
              y={y}
              w={660}
              h={50}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <GrowBar
              x={70}
              y={y}
              w={Math.max(8, r.score * 660)}
              h={50}
              r={12}
              fill={simColor(r.score, 0.13)}
              delay={d + 0.3}
              duration={1}
            />
            <Reveal from="scale" spring delay={d + 0.2}>
              <rect
                x="84"
                y={y + 11}
                width="54"
                height="28"
                rx="7"
                fill={INK.panelHi}
                stroke={color}
                strokeWidth="1.5"
              />
              <CountUp
                x="111"
                y={y + 30}
                textAnchor="middle"
                fill={color}
                fontSize="15"
                fontWeight="800"
                to={r.score}
                decimals={1}
                delay={d + 0.3}
                duration={0.9}
              />
            </Reveal>
            <FadeText
              x="156"
              y={y + 31}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="700"
              delay={d + 0.3}
            >
              {r.label}
            </FadeText>
            <FadeText
              x="640"
              y={y + 31}
              textAnchor="end"
              fill={INK.muted}
              fontSize="12.5"
              fontFamily="monospace"
              delay={d + 0.4}
            >
              {r.example}
            </FadeText>
            {/* The angle that produces this score */}
            <line
              x1={ax - 18}
              y1={ay}
              x2={ax + 18}
              y2={ay}
              stroke={INK.body}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <m.line
              x1={ax - 18}
              y1={ay}
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ x2: ax + 18, y2: ay }}
              animate={{
                x2: ax - 18 + Math.cos(angle) * 36,
                y2: ay - Math.sin(angle) * 26,
              }}
              transition={{ duration: 0.9, delay: d + 0.4, ease: "easeOut" }}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="476"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Range: -1 (opposite) to 1 (identical)"
          : "Rango: -1 (opuestos) a 1 (idénticos)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Why not Euclidean distance? ───────────── */

function EuclidSlide() {
  const { en, tone, reduced } = useDeck();
  const dir = { x: 220, y: -168 };
  const panel = (px: number, cosine: boolean, d: number) => {
    const o = { x: px + 40, y: 312 };
    const a = { x: o.x + dir.x * 0.4, y: o.y + dir.y * 0.4 };
    const long = { x: o.x + dir.x, y: o.y + dir.y };
    const mid = { x: o.x + dir.x * 0.75, y: o.y + dir.y * 0.75 };
    // B keeps changing length; its direction never changes
    const bAnim = reduced
      ? undefined
      : { x2: [long.x, mid.x, long.x], y2: [long.y, mid.y, long.y] };
    const loop = {
      duration: 3.2,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay: d + 1.2,
    };
    return (
      <g>
        <Card
          x={px}
          y={88}
          w={330}
          h={262}
          r={16}
          delay={d}
          stroke={cosine ? GREEN : RED}
          fill={cosine ? "hsl(130,25%,6%)" : "hsl(0,25%,6%)"}
        >
          <text
            x={px + 165}
            y="114"
            textAnchor="middle"
            fill={cosine ? tone(68) : RED}
            fontSize="15"
            fontWeight="800"
          >
            {cosine
              ? en
                ? "Cosine Similarity"
                : "Similitud Coseno"
              : en
                ? "Euclidean Distance"
                : "Distancia Euclidiana"}
          </text>
        </Card>
        <DrawLine
          x1={o.x}
          y1={o.y}
          x2={a.x}
          y2={a.y}
          stroke={GREEN}
          strokeWidth="3"
          delay={d + 0.4}
          duration={0.5}
        />
        <m.line
          x1={o.x}
          y1={o.y}
          x2={long.x}
          y2={long.y}
          stroke={BLUE}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, ...bAnim }}
          transition={{ opacity: { delay: d + 0.7 }, x2: loop, y2: loop }}
        />
        <text
          x={a.x + 10}
          y={a.y + 16}
          fill={GREEN}
          fontSize="13"
          fontWeight="700"
        >
          {cosine ? "A" : en ? "A (short)" : "A (corto)"}
        </text>
        <text
          x={long.x - 10}
          y={long.y - 4}
          textAnchor="end"
          fill={BLUE}
          fontSize="13"
          fontWeight="700"
        >
          {cosine ? "B" : en ? "B (long)" : "B (largo)"}
        </text>
        {cosine ? (
          <g>
            <FadeText
              x={a.x + 44}
              y={a.y + 28}
              fill={tone(70)}
              fontSize="14"
              fontWeight="800"
              delay={d + 1.2}
            >
              θ≈0°
            </FadeText>
          </g>
        ) : (
          <g>
            <m.line
              x1={a.x}
              y1={a.y}
              x2={long.x}
              y2={long.y}
              stroke={RED}
              strokeWidth="2"
              strokeDasharray="5 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, ...bAnim }}
              transition={{ opacity: { delay: d + 1 }, x2: loop, y2: loop }}
            />
            <FadeText
              x={a.x + 70}
              y={a.y - 36}
              fill={RED}
              fontSize="14"
              fontWeight="800"
              delay={d + 1.2}
            >
              {en ? "Far!" : "¡Lejos!"}
            </FadeText>
          </g>
        )}
        <Reveal from="up" delay={d + 1.4}>
          {cosine ? (
            <Check
              x={px + 30}
              y={321}
              width={18}
              height={18}
              color={GREEN}
              strokeWidth={3}
            />
          ) : (
            <X
              x={px + 30}
              y={321}
              width={18}
              height={18}
              color={RED}
              strokeWidth={3}
            />
          )}
          <text
            x={px + 54}
            y="335"
            fill={cosine ? GREEN : RED}
            fontSize="12.5"
            fontWeight="600"
          >
            {cosine
              ? en
                ? "Same direction = similar!"
                : "Misma dirección = ¡similares!"
              : en
                ? "Same direction but 'far apart'"
                : "Misma dirección pero 'lejos'"}
          </text>
        </Reveal>
      </g>
    );
  };
  return (
    <g>
      <SlideTitle>
        {en
          ? "Why Not Euclidean Distance?"
          : "¿Por Qué No Distancia Euclidiana?"}
      </SlideTitle>
      {panel(50, false, 0.2)}
      {panel(420, true, 0.6)}
      <Card
        x={90}
        y={372}
        w={620}
        h={64}
        r={14}
        delay={2}
        stroke={tone(50)}
        fill={tone(6)}
        glow
      >
        <text
          x="400"
          y="398"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="14.5"
          fontWeight="800"
        >
          {en
            ? "Cosine cares about DIRECTION, not magnitude"
            : "El coseno se fija en la DIRECCIÓN, no en la magnitud"}
        </text>
        <text
          x="400"
          y="421"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "A short and long doc about cats → still similar!"
            : "Un doc corto y largo sobre gatos → ¡siguen siendo similares!"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. Where is it used? ───────────── */

function UsesSlide() {
  const { en, tone, reduced } = useDeck();
  const uses = [
    {
      icon: Search,
      app: en ? "Semantic Search" : "Búsqueda Semántica",
      desc: "Google, ChatGPT, Perplexity",
      color: tone(62),
    },
    {
      icon: BarChart3,
      app: en ? "Recommendations" : "Recomendaciones",
      desc: "Netflix, Spotify, Amazon",
      color: ORANGE,
    },
    {
      icon: Bot,
      app: "RAG",
      desc: en
        ? "Find relevant docs for AI answers"
        : "Encontrar docs relevantes para la IA",
      color: "hsl(170,65%,55%)",
    },
    {
      icon: RefreshCw,
      app: en ? "Deduplication" : "Deduplicación",
      desc: en
        ? "Detect plagiarism and near-duplicates"
        : "Detectar plagio y casi-duplicados",
      color: BLUE,
    },
    {
      icon: Boxes,
      app: en ? "Clustering" : "Agrupamiento",
      desc: en
        ? "Group similar documents automatically"
        : "Agrupar documentos similares",
      color: "hsl(260,60%,68%)",
    },
    {
      icon: Globe,
      app: en ? "Translation" : "Traducción",
      desc: en
        ? "Align words across languages"
        : "Alinear palabras entre idiomas",
      color: "hsl(300,50%,65%)",
    },
    {
      icon: Shield,
      app: en ? "Anomaly Detection" : "Detección de Anomalías",
      desc: en ? "Find outliers in data" : "Encontrar datos atípicos",
      color: RED,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Where Is It Used?" : "¿Dónde Se Usa?"}</SlideTitle>
      {uses.map((u, i) => {
        const y = 70 + i * 54;
        const d = 0.2 + i * 0.15;
        const ax = 682;
        const ay = y + 31;
        return (
          <g key={u.app}>
            <Card x={60} y={y} w={680} h={44} r={11} delay={d} stroke={u.color}>
              <text
                x="126"
                y={y + 27}
                fill={u.color}
                fontSize="14.5"
                fontWeight="800"
              >
                {u.app}
              </text>
              <text x="350" y={y + 27} fill={INK.body} fontSize="12.5">
                {u.desc}
              </text>
            </Card>
            <IconBadge
              icon={u.icon}
              x={94}
              y={y + 22}
              size={30}
              color={u.color}
              delay={d + 0.12}
              ripple={false}
            />
            {/* Two vectors breathing closer and apart */}
            <line
              x1={ax}
              y1={ay}
              x2={ax + 34}
              y2={ay}
              stroke={INK.body}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <m.line
              x1={ax}
              y1={ay}
              stroke={u.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ x2: ax + 33, y2: ay - 6 }}
              animate={
                reduced
                  ? undefined
                  : {
                      x2: [ax + 33, ax + 24, ax + 33],
                      y2: [ay - 6, ay - 22, ay - 6],
                    }
              }
              transition={{
                duration: 2.4 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: d,
              }}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="466"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "The most used metric in AI for comparing meanings"
          : "La métrica más usada en IA para comparar significados"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Live example: a search engine ranks results ───────────── */

function LiveSlide() {
  const { en, tone } = useDeck();
  const results = [
    {
      title: en ? "Puppy nutrition guide" : "Guía de nutrición para cachorros",
      sim: 0.94,
    },
    {
      title: en
        ? "Best dog food brands"
        : "Mejores marcas de comida para perros",
      sim: 0.82,
    },
    {
      title: en ? "How to train your dog" : "Cómo entrenar a tu perro",
      sim: 0.65,
    },
    {
      title: en ? "Cat care essentials" : "Cuidados esenciales para gatos",
      sim: 0.31,
    },
    {
      title: en ? "Car maintenance tips" : "Consejos de mantenimiento de autos",
      sim: 0.05,
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How a search engine uses cosine similarity"
            : "Cómo un buscador usa similitud coseno"
        }
      >
        {en ? "Live Example" : "Ejemplo en Vivo"}
      </SlideTitle>
      <Card
        x={180}
        y={96}
        w={440}
        h={46}
        r={23}
        delay={0.2}
        stroke={tone(50)}
        fill={INK.panelHi}
        glow
      >
        <Typewriter
          x="240"
          y="124"
          fill={INK.text}
          fontSize="14.5"
          delay={0.5}
          speed={26}
          text={en ? '"How to feed a puppy"' : '"Cómo alimentar a un cachorro"'}
        />
      </Card>
      <IconBadge
        icon={Search}
        x={212}
        y={119}
        size={30}
        delay={0.4}
        ripple={false}
      />
      <DrawLine
        x1={400}
        y1={146}
        x2={400}
        y2={176}
        stroke={tone(50)}
        strokeWidth="2"
        delay={1.4}
        duration={0.3}
      />
      <FlowDots
        path="M400,146 L400,178"
        count={2}
        dur={0.9}
        r={3}
        color={tone(75)}
        delay={1.6}
      />
      <FadeText
        x="414"
        y="168"
        fill={tone(62)}
        fontSize="13"
        fontWeight="600"
        delay={1.5}
      >
        ↓ {en ? "embed & compare" : "embed y comparar"}
      </FadeText>

      {results.map((r, i) => {
        const y = 186 + i * 54;
        const d = 1.8 + i * 0.28;
        const color = simColor(r.sim);
        return (
          <g key={r.title}>
            <Card
              x={100}
              y={y}
              w={600}
              h={44}
              r={10}
              delay={d}
              stroke={i === 0 ? color : INK.stroke}
              glow={i === 0}
            />
            <rect
              x="120"
              y={y + 32}
              width="420"
              height="4"
              rx="2"
              fill={INK.panelHi}
            />
            <GrowBar
              x={120}
              y={y + 32}
              w={Math.max(4, r.sim * 420)}
              h={4}
              r={2}
              fill={color}
              delay={d + 0.3}
              duration={1}
            />
            <FadeText
              x="120"
              y={y + 24}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.1}
            >
              {r.title}
            </FadeText>
            {i === 0 && (
              <Reveal from="scale" spring delay={d + 1}>
                <Trophy
                  x={556}
                  y={y + 12}
                  width={20}
                  height={20}
                  color={color}
                />
              </Reveal>
            )}
            <rect
              x="592"
              y={y + 9}
              width="60"
              height="26"
              rx="7"
              fill={INK.panelHi}
              stroke={color}
              strokeWidth="1.2"
            />
            <CountUp
              x="622"
              y={y + 27}
              textAnchor="middle"
              fill={color}
              fontSize="14"
              fontWeight="800"
              to={r.sim}
              decimals={2}
              delay={d + 0.3}
              duration={1}
            />
          </g>
        );
      })}

      <FadeText
        x="400"
        y="474"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="600"
        delay={3.4}
      >
        {en
          ? "Results sorted by cosine similarity — meaning, not keywords!"
          : "Resultados ordenados por similitud coseno — ¡significado, no palabras!"}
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
        y={70}
        w={660}
        h={364}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={124}
        y={110}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Ruler,
                  text: "Measures the angle between two vectors",
                  color: tone(65),
                },
                {
                  icon: Target,
                  text: "1.0 = identical, 0.0 = no relation, -1 = opposite",
                  color: GREEN,
                },
                {
                  icon: Compass,
                  text: "Cares about direction, not magnitude",
                  color: BLUE,
                },
                {
                  icon: Calculator,
                  text: "Formula: cos(θ) = (A·B) / (|A|×|B|)",
                  color: tone(65),
                },
                {
                  icon: Search,
                  text: "Powers search, recommendations, RAG",
                  color: "hsl(170,65%,55%)",
                },
                {
                  icon: Zap,
                  text: "Fast to compute, very effective in practice",
                  color: ORANGE,
                },
                {
                  icon: Trophy,
                  text: "The #1 similarity metric in modern AI",
                  color: tone(65),
                },
              ]
            : [
                {
                  icon: Ruler,
                  text: "Mide el ángulo entre dos vectores",
                  color: tone(65),
                },
                {
                  icon: Target,
                  text: "1.0 = idénticos, 0.0 = sin relación, -1 = opuestos",
                  color: GREEN,
                },
                {
                  icon: Compass,
                  text: "Se fija en dirección, no en magnitud",
                  color: BLUE,
                },
                {
                  icon: Calculator,
                  text: "Fórmula: cos(θ) = (A·B) / (|A|×|B|)",
                  color: tone(65),
                },
                {
                  icon: Search,
                  text: "Potencia búsqueda, recomendaciones, RAG",
                  color: "hsl(170,65%,55%)",
                },
                {
                  icon: Zap,
                  text: "Rápida de calcular, muy efectiva en la práctica",
                  color: ORANGE,
                },
                {
                  icon: Trophy,
                  text: "La métrica de similitud #1 en IA moderna",
                  color: tone(65),
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
