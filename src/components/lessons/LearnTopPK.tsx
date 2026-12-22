import { m } from "./kit/motion";
import {
  BarChart3,
  Brain,
  Check,
  Dices,
  Hash,
  Lightbulb,
  Link2,
  Scissors,
  Settings,
  Shield,
  Thermometer,
  X,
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
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(15,80%,60%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnTopPK() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Top-P & Top-K"
      subtitle={
        en
          ? "Filters that prevent AI from saying nonsense"
          : "Filtros que evitan que la IA diga sinsentidos"
      }
      hue={260}
      sat={60}
      slides={[
        WhatSlide,
        TopKSlide,
        TopPSlide,
        VersusSlide,
        SettingsSlide,
        PipelineSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A distribution whose long tail gets cut off ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const probs = [60, 44, 32, 22, 15, 10, 7, 5, 4, 3];
  return (
    <g>
      <SlideTitle>
        {en ? "What Are Top-P & Top-K?" : "¿Qué son Top-P y Top-K?"}
      </SlideTitle>
      {probs.map((p, k) => {
        const tail = k >= 4;
        return (
          <m.rect
            key={k}
            x={232 + k * 34}
            width="26"
            rx="4"
            fill={tail ? INK.dim : c}
            initial={{ y: 170, height: 0 }}
            animate={
              tail && !reduced
                ? {
                    // Short drop (bottom ends at y=186) so the falling bar never reaches the list below
                    y: [170 - p, 170 - p, 186 - p],
                    height: [p, p, p],
                    opacity: [1, 1, 0],
                  }
                : { y: 170 - p, height: p, opacity: tail ? 0.3 : 1 }
            }
            transition={
              tail && !reduced
                ? {
                    duration: 3.5,
                    times: [0, 0.55, 0.8],
                    repeat: Infinity,
                    delay: 0.4 + k * 0.05,
                  }
                : { duration: 0.6, delay: 0.3 + k * 0.05 }
            }
          />
        );
      })}
      <line x1="226" y1="172" x2="574" y2="172" stroke={INK.stroke} />
      <m.g
        initial={{ x: 120, opacity: 0 }}
        animate={
          reduced
            ? { x: 0, opacity: 1 }
            : { x: [120, 0, 0, 120], opacity: [0, 1, 1, 0] }
        }
        transition={
          reduced
            ? { delay: 1 }
            : {
                duration: 3.5,
                times: [0, 0.4, 0.75, 1],
                repeat: Infinity,
                delay: 0.4,
              }
        }
      >
        <line
          x1="364"
          y1="92"
          x2="364"
          y2="180"
          stroke={GOLD}
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <Scissors x={352} y={74} width={24} height={24} color={GOLD} />
      </m.g>
      <ConceptList
        x={110}
        y={216}
        dy={48}
        delay={0.8}
        fontSize={14}
        items={[
          {
            icon: Scissors,
            text: en
              ? "Filters that limit which tokens the AI can choose"
              : "Filtros que limitan qué tokens puede elegir la IA",
            color: c,
          },
          {
            icon: BarChart3,
            text: en
              ? "Cut options before the token is picked"
              : "Cortan opciones antes de elegir el token",
            color: GOLD,
          },
          {
            icon: Shield,
            text: en
              ? "Prevent choosing absurd or incoherent tokens"
              : "Evitan que elija tokens absurdos o incoherentes",
            color: GREEN,
          },
          {
            icon: Settings,
            text: en
              ? "Used together with temperature"
              : "Se usan junto con la temperatura",
            color: ORANGE,
          },
          {
            icon: Link2,
            text: en
              ? "Typical: logits → Temperature → Top-K → Top-P → sample"
              : "Típico: logits → Temperatura → Top-K → Top-P → muestreo",
            color: c,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Top-K: keep the first K, drop the rest ───────────── */

function TopKSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const words = en
    ? ["blue", "clear", "vast", "bright", "purple", "infinite", "..."]
    : ["azul", "claro", "inmenso", "brillante", "morado", "infinito", "..."];
  const bars = [120, 80, 56, 34, 22, 14, 8];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Only consider the K most probable tokens"
            : "Solo considerar los K tokens más probables"
        }
      >
        {"Top-K: " + (en ? "Filter by Quantity" : "Filtro por Cantidad")}
      </SlideTitle>
      {words.map((w, i) => {
        const y = 98 + i * 42;
        const keep = i < 3;
        const d = 0.2 + i * 0.12;
        return (
          <m.g
            key={w}
            initial={{ opacity: 1, x: 0 }}
            animate={keep ? { opacity: 1, x: 0 } : { opacity: 0.4, x: 16 }}
            transition={{ delay: 1.8 + i * 0.08, duration: 0.5 }}
          >
            <Card
              x={200}
              y={y}
              w={400}
              h={34}
              r={8}
              delay={d}
              stroke={keep ? c : INK.stroke}
              fill={keep ? tone(9) : INK.panel}
            />
            <FadeText
              x="222"
              y={y + 22}
              fill={keep ? INK.text : INK.muted}
              fontSize="14"
              delay={d + 0.05}
            >
              {w}
            </FadeText>
            <GrowBar
              x={360}
              y={y + 11}
              w={bars[i]}
              h={12}
              r={4}
              fill={keep ? c : INK.dim}
              delay={d + 0.1}
              duration={0.6}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: 1.8 + i * 0.08,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {keep ? (
                <Check x={566} y={y + 8} width={18} height={18} color={GREEN} />
              ) : (
                <X x={566} y={y + 8} width={18} height={18} color={RED} />
              )}
            </m.g>
          </m.g>
        );
      })}
      {/* The K=3 bracket */}
      <DrawLine
        x1={186}
        y1={100}
        x2={186}
        y2={224}
        stroke={GOLD}
        strokeWidth="2.5"
        delay={1.5}
        duration={0.4}
      />
      <DrawLine
        x1={186}
        y1={100}
        x2={196}
        y2={100}
        stroke={GOLD}
        strokeWidth="2.5"
        delay={1.5}
        duration={0.2}
      />
      <DrawLine
        x1={186}
        y1={224}
        x2={196}
        y2={224}
        stroke={GOLD}
        strokeWidth="2.5"
        delay={1.5}
        duration={0.2}
      />
      <FadeText
        x="174"
        y="167"
        textAnchor="end"
        fill={GOLD}
        fontSize="15"
        fontWeight="900"
        fontFamily={MONO}
        delay={1.7}
      >
        K=3
      </FadeText>
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={2.2}
      >
        {"K=3: " +
          (en
            ? "only the top 3 most probable tokens"
            : "solo los 3 tokens más probables")}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Top-P: add up probabilities until P is reached ───────────── */

function TopPSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const rows = [
    { word: en ? "blue" : "azul", prob: 45, cum: 45, inc: true },
    { word: en ? "clear" : "claro", prob: 25, cum: 70, inc: true },
    { word: en ? "vast" : "inmenso", prob: 15, cum: 85, inc: true },
    { word: en ? "bright" : "brillante", prob: 8, cum: 93, inc: true },
    { word: en ? "purple" : "morado", prob: 4, cum: 97, inc: false },
  ];
  const gx = 660;
  const gTop = 96;
  const gH = 280;
  let acc = 0;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Consider tokens until cumulative P% reached"
            : "Considerar tokens hasta alcanzar P% acumulado"
        }
      >
        {"Top-P: " + (en ? "Filter by Probability" : "Filtro por Probabilidad")}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 96 + i * 58;
        const d = 0.2 + i * 0.35;
        const segY = gTop + gH - ((acc + r.prob) / 100) * gH;
        const segH = (r.prob / 100) * gH;
        acc += r.prob;
        return (
          <g key={r.word}>
            <Card
              x={40}
              y={y}
              w={560}
              h={44}
              r={10}
              delay={d}
              stroke={r.inc ? c : INK.stroke}
              fill={r.inc ? tone(8) : INK.panel}
            />
            <FadeText
              x="62"
              y={y + 28}
              fill={r.inc ? INK.text : INK.muted}
              fontSize="14"
              delay={d + 0.05}
            >
              {r.word}
            </FadeText>
            <GrowBar
              x={180}
              y={y + 14}
              w={r.prob * 3}
              h={16}
              r={4}
              fill={r.inc ? c : INK.dim}
              delay={d + 0.1}
              duration={0.6}
            />
            <CountUp
              x={188 + r.prob * 3}
              y={y + 27}
              fill={INK.muted}
              fontSize="12"
              to={r.prob}
              suffix="%"
              delay={d + 0.1}
              duration={0.6}
            />
            <FadeText
              x="400"
              y={y + 28}
              fill={r.inc ? c : INK.muted}
              fontSize="13"
              fontWeight="700"
              delay={d + 0.3}
            >
              {`${en ? "cum" : "acum"}: ${r.cum}%`}
            </FadeText>
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: d + 0.4,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {r.inc ? (
                <Check
                  x={564}
                  y={y + 13}
                  width={18}
                  height={18}
                  color={GREEN}
                />
              ) : (
                <X x={564} y={y + 13} width={18} height={18} color={RED} />
              )}
            </m.g>
            {/* Its slice stacks into the cumulative gauge */}
            <m.rect
              x={gx}
              width="44"
              height={segH}
              fill={r.inc ? c : INK.dim}
              stroke={INK.bg}
              strokeWidth="1"
              initial={{ opacity: 0, y: segY - 30 }}
              animate={{ opacity: 1, y: segY }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 16,
                delay: d + 0.3,
              }}
            />
          </g>
        );
      })}
      <rect
        x={gx}
        y={gTop}
        width="44"
        height={gH}
        rx="4"
        fill="none"
        stroke={INK.stroke}
      />
      <DrawLine
        x1={gx - 10}
        y1={gTop + gH * 0.1}
        x2={gx + 54}
        y2={gTop + gH * 0.1}
        stroke={GOLD}
        strokeWidth="2"
        strokeDasharray="5 3"
        delay={2}
        duration={0.4}
      />
      <FadeText
        x={gx - 14}
        y={gTop + gH * 0.1 + 4}
        textAnchor="end"
        fill={GOLD}
        fontSize="12.5"
        fontWeight="900"
        fontFamily={MONO}
        delay={2.2}
      >
        P=0.9
      </FadeText>
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={c}
        fontSize="14"
        fontWeight="700"
        delay={2.4}
      >
        {"P=0.9 → " +
          (en
            ? "stops once it reaches 90%: 4 tokens included"
            : "para al llegar al 90%: 4 tokens incluidos")}
      </FadeText>
      <FadeText
        x="400"
        y="448"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="13"
        delay={2.6}
      >
        {en
          ? "Adapts to context: sometimes 2 tokens, sometimes 20"
          : "Se adapta al contexto: a veces 2 tokens, a veces 20"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. K is fixed; P adapts when the distribution changes ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const peaked = [70, 20, 8, 5, 4, 3, 2, 2];
  const flat = [30, 28, 26, 24, 22, 20, 18, 16];
  const cols = [
    {
      x: 50,
      title: "Top-K",
      color: GOLD,
      lines: en
        ? [
            "Fixed number of options",
            "Simple to understand",
            "Can cut valid options",
            "Doesn't adapt to context",
          ]
        : [
            "Cantidad fija de opciones",
            "Simple de entender",
            "Puede cortar opciones válidas",
            "No se adapta al contexto",
          ],
      kept: [3, 3],
    },
    {
      x: 420,
      title: "Top-P",
      color: c,
      lines: en
        ? [
            "Cumulative % of probability",
            "Smarter and adaptive",
            "Adapts to context",
            "Preferred in practice",
          ]
        : [
            "% acumulado de probabilidad",
            "Más inteligente y adaptativo",
            "Se adapta al contexto",
            "Preferido en la práctica",
          ],
      kept: [2, 7],
    },
  ];
  return (
    <g>
      <SlideTitle>Top-K vs Top-P</SlideTitle>
      {cols.map((col, ci) => {
        const d = 0.2 + ci * 0.4;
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
              fill={ci ? tone(5) : "hsl(45,40%,5%)"}
            />
            <FadeText
              x={col.x + 165}
              y="120"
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
                y={160 + k * 32}
                fill={INK.text}
                fontSize="13.5"
                delay={d + 0.3 + k * 0.1}
              >
                {t}
              </FadeText>
            ))}
            {/* Bars flip between a peaked and a flat distribution */}
            {peaked.map((p, k) => {
              const inPeaked = k < col.kept[0];
              const inFlat = k < col.kept[1];
              return (
                <m.rect
                  key={k}
                  x={col.x + 40 + k * 32}
                  width="24"
                  rx="3"
                  initial={{
                    y: 370 - p,
                    height: p,
                    fill: inPeaked ? col.color : INK.dim,
                  }}
                  animate={
                    reduced
                      ? {}
                      : {
                          y: [370 - p, 370 - flat[k], 370 - p],
                          height: [p, flat[k], p],
                          fill: [
                            inPeaked ? col.color : INK.dim,
                            inFlat ? col.color : INK.dim,
                            inPeaked ? col.color : INK.dim,
                          ],
                        }
                  }
                  transition={{
                    duration: 4,
                    times: [0, 0.5, 1],
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: d + 1,
                  }}
                />
              );
            })}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Most APIs default to Top-P=1.0 (no filtering)"
          : "La mayoría de APIs default Top-P=1.0 (sin filtro)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Recommended settings with little gauges ───────────── */

function SettingsSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const rows = [
    {
      task: en ? "Code generation" : "Generación de código",
      temp: "0.0",
      topP: "1.0",
      topK: "1",
    },
    {
      task: en ? "Factual Q&A" : "Q&A factual",
      temp: "0.3",
      topP: "0.9",
      topK: "40",
    },
    {
      task: en ? "General chat" : "Chat general",
      temp: "0.7",
      topP: "0.95",
      topK: "50",
    },
    {
      task: en ? "Creative writing" : "Escritura creativa",
      temp: "0.9",
      topP: "0.98",
      topK: "100",
    },
    { task: "Brainstorming", temp: "1.0", topP: "0.99", topK: "200" },
  ];
  const cols = [
    {
      key: "temp" as const,
      x: 330,
      label: "T",
      color: ORANGE,
      norm: (v: string) => parseFloat(v),
    },
    {
      key: "topP" as const,
      x: 470,
      label: "P",
      color: c,
      norm: (v: string) => parseFloat(v),
    },
    {
      key: "topK" as const,
      x: 610,
      label: "K",
      color: GOLD,
      norm: (v: string) => Math.log(parseFloat(v) + 1) / Math.log(201),
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Recommended Settings" : "Configuraciones Recomendadas"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        return (
          <g key={r.task}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="62"
              y={y + 33}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="700"
              delay={d + 0.1}
            >
              {r.task}
            </FadeText>
            {cols.map((col, k) => {
              const v = r[col.key];
              return (
                <g key={col.key}>
                  <Reveal from="scale" delay={d + 0.2 + k * 0.1}>
                    <text
                      x={col.x}
                      y={y + 26}
                      fill={col.color}
                      fontSize="13.5"
                      fontWeight="900"
                      fontFamily={MONO}
                    >
                      {`${col.label}=${v}`}
                    </text>
                  </Reveal>
                  <rect
                    x={col.x}
                    y={y + 36}
                    width="100"
                    height="6"
                    rx="3"
                    fill={INK.panelHi}
                  />
                  <GrowBar
                    x={col.x}
                    y={y + 36}
                    w={Math.max(3, col.norm(v) * 100)}
                    h={6}
                    r={3}
                    fill={col.color}
                    delay={d + 0.3 + k * 0.1}
                    duration={0.8}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. The complete pipeline: candidates narrow at each stage ───────────── */

function PipelineSlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  const rows: { icon: LucideIcon; label: string; desc: string; w: number }[] = [
    {
      icon: Brain,
      label: en ? "Model outputs logits" : "Modelo produce logits",
      desc: en
        ? "Raw scores for all ~100K tokens"
        : "Scores crudos para ~100K tokens",
      w: 150,
    },
    {
      icon: Thermometer,
      label: en ? "Temperature" : "Temperatura",
      desc: en
        ? "Divide logits by T, apply softmax"
        : "Dividir logits por T, aplicar softmax",
      w: 150,
    },
    {
      icon: Scissors,
      label: en ? "Top-K filter" : "Filtro Top-K",
      desc: en
        ? "Keep only the K most likely"
        : "Mantener solo los K más probables",
      w: 90,
    },
    {
      icon: BarChart3,
      label: en ? "Top-P filter" : "Filtro Top-P",
      desc: en
        ? "Keep tokens up to cumulative P%"
        : "Mantener hasta P% acumulado",
      w: 50,
    },
    {
      icon: Dices,
      label: en ? "Sample" : "Samplear",
      desc: en
        ? "Random pick from final distribution"
        : "Selección aleatoria de distribución final",
      w: 14,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "The Complete Pipeline" : "El Pipeline Completo"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 68;
        const d = 0.2 + i * 0.3;
        const cy = y + 27;
        return (
          <g key={r.label}>
            <Card
              x={40}
              y={y}
              w={540}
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
                cy={cy}
                r="15"
                fill={tone(14)}
                stroke={c}
                strokeWidth="1.5"
              />
              <text
                x="68"
                y={cy + 5}
                textAnchor="middle"
                fill={c}
                fontSize="13.5"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <IconBadge
              icon={r.icon}
              x={106}
              y={cy}
              size={28}
              color={c}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x="132"
              y={y + 23}
              fill={INK.text}
              fontSize="14"
              fontWeight="700"
              delay={d + 0.2}
            >
              {r.label}
            </FadeText>
            <FadeText
              x="132"
              y={y + 42}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.25}
            >
              {r.desc}
            </FadeText>
            {/* Funnel: how many candidates survive this stage */}
            <m.rect
              x={680 - r.w / 2}
              y={cy - 12}
              width={r.w}
              height="24"
              rx="5"
              fill={i === 4 ? GREEN : c}
              fillOpacity={i === 4 ? 1 : 0.6}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: d + 0.4 }}
              style={{ transformOrigin: "50% 50%" }}
            />
            {i < 4 && (
              <FlowDots
                path={`M680,${cy + 14} L680,${cy + 54}`}
                count={1}
                dur={0.8}
                r={3}
                color={c}
                delay={d + 0.6}
              />
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={2}
      >
        {en
          ? "Common order (e.g. Hugging Face); some libraries apply temperature last"
          : "Orden común (ej. Hugging Face); algunas librerías aplican la temperatura al final"}
      </FadeText>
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
        fontSize={14.5}
        items={[
          {
            icon: Scissors,
            text: en
              ? "Filters that limit options before the draw"
              : "Filtros que limitan opciones antes del sorteo",
            color: c,
          },
          {
            icon: Hash,
            text: en
              ? "Top-K: fixed number of options"
              : "Top-K: cantidad fija de opciones",
            color: GOLD,
          },
          {
            icon: BarChart3,
            text: en
              ? "Top-P: cumulative percentage of probability"
              : "Top-P: porcentaje acumulado de probabilidad",
            color: c,
          },
          {
            icon: Shield,
            text: en
              ? "Prevent incoherent responses"
              : "Previenen respuestas incoherentes",
            color: GREEN,
          },
          {
            icon: Settings,
            text: en
              ? "Typical pipeline: logits → T → Top-K → Top-P → sample"
              : "Pipeline típico: logits → T → Top-K → Top-P → muestreo",
            color: ORANGE,
          },
          {
            icon: Lightbulb,
            text: en
              ? "Safe combo: T=0.7, Top-P=0.9"
              : "Combo seguro: T=0.7, Top-P=0.9",
            color: GOLD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
