import { useId } from "react";
import { m } from "./kit/motion";
import {
  AlertTriangle,
  AppWindow,
  Archive,
  Brain,
  Check,
  Coins,
  EyeOff,
  FileText,
  KeyRound,
  Package,
  Rabbit,
  RefreshCw,
  Ruler,
  Save,
  Scissors,
  Shrink,
  TrendingDown,
  TrendingUp,
  Turtle,
  Wrench,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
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

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const PURPLE = "hsl(280,60%,68%)";
const GOLD = "hsl(45,80%,58%)";
const BLUE = "hsl(200,65%,62%)";

export function LearnKVCache() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="K-V Cache"
      subtitle={
        en
          ? "The model's working memory while it writes"
          : "La memoria de trabajo del modelo mientras escribe"
      }
      hue={310}
      sat={65}
      slides={[
        WhatSlide,
        NoCacheSlide,
        CacheSlide,
        MemorySlide,
        FullSlide,
        OptimizeSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Key + Value pairs pile up in a cache shelf ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  return (
    <g>
      <SlideTitle sub="Key-Value Cache">
        {en ? "What is K-V Cache?" : "¿Qué es el K-V Cache?"}
      </SlideTitle>
      <Card
        x={150}
        y={98}
        w={210}
        h={84}
        r={14}
        delay={0.2}
        stroke={tone(50)}
        fill={tone(8)}
      >
        <text
          x="270"
          y="134"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="16"
          fontWeight="800"
        >
          Key
        </text>
        <text
          x="255"
          y="162"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? '"What is this about?"' : '"¿De qué se trata?"'}
        </text>
      </Card>
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ rotate: -30, opacity: 0 }}
        animate={
          reduced
            ? { rotate: 0, opacity: 1 }
            : { rotate: [0, -18, 0], opacity: 1 }
        }
        transition={
          reduced
            ? { delay: 0.4 }
            : {
                rotate: { duration: 2, repeat: Infinity, delay: 0.6 },
                opacity: { delay: 0.4 },
              }
        }
      >
        <KeyRound x={200} y={117} width={22} height={22} color={tone(72)} />
      </m.g>
      <Card
        x={440}
        y={98}
        w={210}
        h={84}
        r={14}
        delay={0.5}
        stroke={PURPLE}
        fill="hsl(280,40%,8%)"
      >
        <text
          x="560"
          y="134"
          textAnchor="middle"
          fill={PURPLE}
          fontSize="16"
          fontWeight="800"
        >
          Value
        </text>
        <text
          x="545"
          y="162"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? '"The actual content"' : '"El contenido real"'}
        </text>
      </Card>
      <Pulse scale={1.12} duration={1.6} delay={0.8}>
        <Package x={484} y={117} width={22} height={22} color={PURPLE} />
      </Pulse>
      <DrawLine
        x1={364}
        y1={140}
        x2={436}
        y2={140}
        stroke={tone(55)}
        strokeWidth="2"
        strokeDasharray="5 4"
        delay={0.8}
      />
      <FlowDots
        path="M364,140 L436,140"
        count={2}
        dur={1}
        r={3}
        color={tone(70)}
        delay={1}
      />

      <ConceptList
        x={60}
        y={240}
        dy={50}
        delay={1.1}
        fontSize={14}
        items={[
          {
            icon: Save,
            text: en
              ? "Temporary memory while generating the answer"
              : "Memoria temporal mientras genera la respuesta",
            color: tone(66),
          },
          {
            icon: Zap,
            text: en
              ? "Avoids recomputing K and V for previous tokens"
              : "Evita recalcular K y V de los tokens anteriores",
            color: GOLD,
          },
          {
            icon: Brain,
            text: en
              ? "Without it, every new token would redo all the work"
              : "Sin cache, cada token nuevo repetiría todo el trabajo",
            color: PURPLE,
          },
          {
            icon: TrendingUp,
            text: en
              ? "Grows with every token in the context"
              : "Crece con cada token del contexto",
            color: GREEN,
          },
        ]}
      />

      {/* The cache shelf: one K|V pair stacks up per generated token */}
      <Card
        x={624}
        y={220}
        w={140}
        h={210}
        r={14}
        delay={1.2}
        stroke={tone(35)}
        fill={tone(7)}
      />
      <Archive x={682} y={394} width={24} height={24} color={tone(60)} />
      {Array.from({ length: 8 }).map((_, k) => {
        const y = 374 - k * 19;
        const d = 1.6 + k * 0.45;
        return (
          <m.g
            key={k}
            initial={{ opacity: 0, y: -20 }}
            animate={
              reduced
                ? { opacity: 1, y: 0 }
                : { opacity: [0, 1, 1, 0], y: [-20, 0, 0, 0] }
            }
            transition={
              reduced
                ? { delay: d }
                : {
                    duration: 6,
                    times: [0, 0.08, 0.9, 1],
                    repeat: Infinity,
                    repeatDelay: 0.6,
                    delay: d,
                  }
            }
          >
            <rect
              x={640}
              y={y}
              width="52"
              height="15"
              rx="3"
              fill={tone(30)}
              stroke={tone(55)}
              strokeWidth="0.8"
            />
            <rect
              x={696}
              y={y}
              width="52"
              height="15"
              rx="3"
              fill="hsl(280,40%,28%)"
              stroke={PURPLE}
              strokeWidth="0.8"
            />
          </m.g>
        );
      })}
    </g>
  );
}

/* ───────────── 1 & 2. Token rows: recompute everything vs reuse the cache ───────────── */

function TokenRows({ cached }: { cached: boolean }) {
  const { en, reduced } = useDeck();
  const edge = cached ? "hsl(140,45%,28%)" : "hsl(0,45%,30%)";
  return (
    <>
      {[1, 2, 3].map((n, i) => {
        const y = 78 + i * 120;
        const d = 0.2 + i * 0.4;
        return (
          <g key={n}>
            <Card x={70} y={y} w={660} h={104} r={12} delay={d} stroke={edge} />
            <FadeText
              x="98"
              y={y + 30}
              fill={INK.text}
              fontSize="14"
              fontWeight="700"
              delay={d + 0.1}
            >
              {en ? `New token ${n}` : `Token nuevo ${n}`}
            </FadeText>
            <FadeText
              x="98"
              y={y + 54}
              fill={INK.body}
              fontSize="13"
              delay={d + 0.15}
            >
              {cached
                ? en
                  ? "Reuse cache → only compute K and V for the new token"
                  : "Reutiliza cache → solo calcula K y V del token nuevo"
                : en
                  ? "Must recompute K and V for ALL previous tokens"
                  : "Debe recalcular K y V de TODOS los tokens anteriores"}
            </FadeText>
            {Array.from({ length: n }).map((_, j) => {
              const x = 98 + j * 100;
              const isNew = j === n - 1;
              const work = !cached || isNew;
              const fill = cached
                ? isNew
                  ? "hsl(140,50%,30%)"
                  : INK.panelHi
                : "hsl(0,50%,30%)";
              return (
                <g key={j}>
                  <rect
                    x={x}
                    y={y + 68}
                    width="84"
                    height="20"
                    rx="5"
                    fill={INK.panel}
                    stroke={
                      cached && !isNew ? INK.stroke : cached ? GREEN : RED
                    }
                    strokeWidth="1"
                  />
                  {work ? (
                    <m.rect
                      x={x}
                      y={y + 68}
                      height="20"
                      rx="5"
                      fill={fill}
                      initial={{ width: 0 }}
                      animate={reduced ? { width: 84 } : { width: [0, 84, 84] }}
                      transition={
                        reduced
                          ? { delay: d + 0.4 }
                          : {
                              duration: 1.6,
                              times: [0, 0.6, 1],
                              repeat: Infinity,
                              repeatDelay: 0.4,
                              delay: d + 0.4 + j * 0.15,
                            }
                      }
                    />
                  ) : (
                    <Reveal from="scale" delay={d + 0.4}>
                      <rect
                        x={x}
                        y={y + 68}
                        width="84"
                        height="20"
                        rx="5"
                        fill={fill}
                      />
                      <Check
                        x={x + 34}
                        y={y + 70}
                        width={16}
                        height={16}
                        color={GREEN}
                      />
                    </Reveal>
                  )}
                  {!cached && (
                    <m.g
                      style={{ transformOrigin: "50% 50%" }}
                      initial={{ opacity: 0 }}
                      animate={
                        reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }
                      }
                      transition={
                        reduced
                          ? { delay: d + 0.4 }
                          : {
                              opacity: { delay: d + 0.4 },
                              rotate: {
                                duration: 1.6,
                                repeat: Infinity,
                                ease: "linear",
                              },
                            }
                      }
                    >
                      <RefreshCw
                        x={x + 35}
                        y={y + 71}
                        width={14}
                        height={14}
                        color={INK.text}
                      />
                    </m.g>
                  )}
                </g>
              );
            })}
            {cached && i > 0 && (
              <FadeText
                x="704"
                y={y + 30}
                textAnchor="end"
                fill={GREEN}
                fontSize="12.5"
                fontWeight="800"
                delay={d + 0.5}
              >
                {en ? "CACHED ✓" : "EN CACHE ✓"}
              </FadeText>
            )}
            <IconBadge
              icon={cached ? Rabbit : Turtle}
              x={684}
              y={y + 76}
              size={30}
              color={cached ? GREEN : RED}
              delay={d + 0.5}
              ripple={false}
            />
          </g>
        );
      })}
    </>
  );
}

function NoCacheSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>
        {en ? "Without Cache (Slow)" : "Sin Cache (Lento)"}
      </SlideTitle>
      <TokenRows cached={false} />
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={RED}
        fontSize="14.5"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Total work grows with the square of the length!"
          : "¡El trabajo total crece con el cuadrado de la longitud!"}
      </FadeText>
    </g>
  );
}

function CacheSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "With Cache (Fast)" : "Con Cache (Rápido)"}</SlideTitle>
      <TokenRows cached />
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={GREEN}
        fontSize="14.5"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Much faster (though attention still grows with the context)"
          : "Mucho más rápido (aunque la atención sigue creciendo con el contexto)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Memory cost vs one GPU ───────────── */

function MemorySlide() {
  const { en, reduced } = useDeck();
  const rows = [
    {
      model: "Llama 3.1 8B (128K)",
      cache: "~16 GB",
      gb: 16,
      color: "hsl(160,55%,50%)",
    },
    {
      model: "Llama 3.1 70B (128K)",
      cache: "~40 GB",
      gb: 40,
      color: "hsl(30,75%,58%)",
    },
    {
      model: "Llama 3.1 405B (128K)",
      cache: "~63 GB",
      gb: 63,
      color: "hsl(0,62%,60%)",
    },
    {
      model: en ? "405B @ 1M (hypothetical)" : "405B a 1M (hipotético)",
      cache: "~500 GB",
      gb: 500,
      color: "hsl(270,60%,66%)",
    },
  ];
  const bx = 340;
  const scale = 320 / 80; // px per GB: one 80 GB GPU = 320 px
  const gpuX = bx + 80 * scale;
  return (
    <g>
      <SlideTitle>
        {en ? "Cache Memory Cost" : "Costo de Memoria del Cache"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 92 + i * 78;
        const d = 0.2 + i * 0.3;
        const over = r.gb > 80;
        const w = over ? 760 - bx : r.gb * scale;
        return (
          <g key={r.model}>
            <Card
              x={40}
              y={y}
              w={720}
              h={62}
              r={12}
              delay={d}
              stroke={r.color}
            />
            <FadeText
              x="62"
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="700"
              delay={d + 0.1}
            >
              {r.model}
            </FadeText>
            <FadeText
              x="62"
              y={y + 48}
              fill={r.color}
              fontSize="13"
              fontWeight="700"
              delay={d + 0.15}
            >
              {(en ? "Cache at max: " : "Cache al máximo: ") + r.cache}
            </FadeText>
            <rect
              x={bx}
              y={y + 22}
              width={740 - bx}
              height="18"
              rx="5"
              fill={INK.panelHi}
            />
            {over ? (
              <m.g
                initial={{ x: 0 }}
                animate={reduced ? { x: 0 } : { x: [0, -3, 3, -2, 2, 0] }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  delay: d + 1.4,
                }}
              >
                <GrowBar
                  x={bx}
                  y={y + 22}
                  w={w - 50}
                  h={18}
                  r={5}
                  fill={r.color}
                  delay={d + 0.3}
                  duration={1.1}
                />
                <Reveal from="scale" delay={d + 1.4}>
                  {/* Sits after the bar (which stops 30px short of the track end), not on it */}
                  <AlertTriangle
                    x={718}
                    y={y + 21}
                    width={20}
                    height={20}
                    color={GOLD}
                  />
                </Reveal>
              </m.g>
            ) : (
              <GrowBar
                x={bx}
                y={y + 22}
                w={w}
                h={18}
                r={5}
                fill={r.color}
                delay={d + 0.3}
                duration={1}
              />
            )}
          </g>
        );
      })}
      {/* One 80 GB GPU */}
      <DrawLine
        x1={gpuX}
        y1={84}
        x2={gpuX}
        y2={404}
        stroke={GOLD}
        strokeWidth="1.5"
        strokeDasharray="5 4"
        delay={1.4}
      />
      <FadeText
        x={gpuX}
        y="78"
        textAnchor="middle"
        fill={GOLD}
        fontSize="12"
        fontWeight="800"
        delay={1.4}
      >
        GPU 80 GB
      </FadeText>
      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={2}
      >
        {en
          ? "This is why GPU memory (VRAM) is so expensive"
          : "Por eso la memoria GPU (VRAM) es tan cara"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The window fills up: the oldest tokens fall off ───────────── */

function FullSlide() {
  const { en, tone, reduced } = useDeck();
  const clip = useId();
  const chip = 56;
  const n = 11;
  return (
    <g>
      <SlideTitle>
        {en ? "When the Window Fills Up" : "Cuando se Llena la Ventana"}
      </SlideTitle>
      <defs>
        <clipPath id={clip}>
          <rect x="150" y="84" width="500" height="44" rx="8" />
        </clipPath>
      </defs>
      <rect x="150" y="84" width="500" height="44" rx="8" fill={INK.panel} />
      <GrowBar
        x={150}
        y={84}
        w={500}
        h={44}
        r={8}
        fill="hsl(0,55%,22%)"
        delay={0.2}
        duration={1.2}
      />
      {/* Tokens stream in from the right and the oldest slide out the left */}
      <g clipPath={`url(#${clip})`}>
        <m.g
          initial={{ x: 0, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, x: [0, -chip] }}
          transition={
            reduced
              ? { delay: 1.4 }
              : {
                  opacity: { delay: 1.4 },
                  x: {
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1.4,
                  },
                }
          }
        >
          {Array.from({ length: n }).map((_, k) => (
            <rect
              key={k}
              x={156 + k * chip}
              y={92}
              width={chip - 8}
              height="28"
              rx="6"
              fill={tone(28)}
              stroke={tone(55)}
              strokeWidth="0.8"
            />
          ))}
        </m.g>
      </g>
      <rect
        x="150"
        y="84"
        width="500"
        height="44"
        rx="8"
        fill="none"
        stroke={RED}
        strokeWidth="2"
      />
      {!reduced && (
        <m.rect
          x={100}
          y={92}
          width={chip - 8}
          height="28"
          rx="6"
          fill={tone(28)}
          stroke={tone(55)}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.9, 0], y: [0, 50], rotate: [0, -25] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeIn",
            delay: 1.4,
          }}
          style={{ transformOrigin: "50% 50%" }}
        />
      )}
      <FlowDots
        path="M760,106 L656,106"
        count={2}
        dur={1.4}
        r={4}
        color={tone(70)}
        delay={1.4}
      />
      <Reveal from="up" delay={1.4}>
        <AlertTriangle x={244} y={141} width={17} height={17} color={RED} />
        <text
          x="410"
          y="155"
          textAnchor="middle"
          fill={RED}
          fontSize="13"
          fontWeight="800"
          letterSpacing="0.5"
        >
          {en ? "CONTEXT WINDOW FULL" : "VENTANA DE CONTEXTO LLENA"}
        </text>
      </Reveal>
      <ConceptList
        x={110}
        y={206}
        dy={50}
        delay={1.8}
        fontSize={14.5}
        items={[
          {
            icon: EyeOff,
            text: en
              ? "Whatever doesn't fit in the window, the model can't see"
              : "Lo que no cabe en la ventana, el modelo no lo ve",
            color: RED,
          },
          {
            icon: TrendingDown,
            text: en
              ? "Apps usually drop the oldest messages"
              : "Las apps suelen recortar los mensajes más viejos",
            color: GOLD,
          },
          {
            icon: RefreshCw,
            text: en
              ? "That's why chats have length limits"
              : "Por eso los chats tienen límite de longitud",
            color: BLUE,
          },
          {
            icon: Scissors,
            text: en
              ? "Solution: summarize or truncate old messages"
              : "Solución: resumir o truncar mensajes viejos",
            color: GREEN,
          },
          {
            icon: AppWindow,
            text: en
              ? "This defines the 'Context Window'"
              : "Esto define la 'Ventana de Contexto'",
            color: tone(66),
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Optimization techniques, each with a tiny live demo ───────────── */

function OptimizeSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(66);
  const rows = [
    {
      icon: FileText,
      label: "Prompt Caching",
      desc: en
        ? "Reuse cache across similar requests"
        : "Reutilizar cache entre requests similares",
    },
    {
      icon: KeyRound,
      label: "MQA/GQA",
      desc: en
        ? "Share Keys and Values across attention heads"
        : "Compartir Keys y Values entre cabezas de atención",
    },
    {
      icon: Package,
      label: "Paged Attention",
      desc: en
        ? "Manage memory like an operating system"
        : "Gestionar memoria como un sistema operativo",
    },
    {
      icon: Scissors,
      label: en ? "Sliding Window" : "Ventana Deslizante",
      desc: en
        ? "Only cache the last N tokens"
        : "Solo cachear los últimos N tokens",
    },
    {
      icon: Shrink,
      label: en ? "Quantized KV" : "KV Cuantizado",
      desc: en
        ? "Compress cache with lower precision"
        : "Comprimir cache con menor precisión",
    },
  ];
  const loop = (delay: number, duration = 2) =>
    reduced ? { delay } : { duration, repeat: Infinity, delay };
  return (
    <g>
      <SlideTitle>
        {en ? "Optimization Techniques" : "Técnicas de Optimización"}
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
                // Two requests share the same cached prefix
                <g>
                  {[0, 1].map((k) => (
                    <g key={k}>
                      <rect
                        x={590}
                        y={y + 12 + k * 18}
                        width="70"
                        height="14"
                        rx="3"
                        fill={tone(30)}
                      />
                      <m.rect
                        x={664}
                        y={y + 12 + k * 18}
                        width="50"
                        height="14"
                        rx="3"
                        fill={k ? GREEN : BLUE}
                        initial={{ opacity: 0.3 }}
                        animate={
                          reduced ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }
                        }
                        transition={loop(d + 0.4 + k * 0.5)}
                      />
                    </g>
                  ))}
                  <Check
                    x={720}
                    y={cy - 9}
                    width={18}
                    height={18}
                    color={GREEN}
                  />
                </g>
              )}
              {i === 1 &&
                // Four query heads share one K/V
                [0, 1, 2, 3].map((k) => (
                  <g key={k}>
                    <line
                      x1={600 + k * 26}
                      y1={y + 17}
                      x2={700}
                      y2={cy + 12}
                      stroke={tone(45)}
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={600 + k * 26}
                      cy={y + 17}
                      r="5"
                      fill={tone(30)}
                      stroke={c}
                    />
                    {k === 0 && (
                      <rect
                        x={688}
                        y={cy + 4}
                        width="40"
                        height="16"
                        rx="4"
                        fill={PURPLE}
                      />
                    )}
                    <FlowDots
                      path={`M${600 + k * 26},${y + 17} L700,${cy + 12}`}
                      count={1}
                      dur={1.4}
                      r={2.5}
                      color={c}
                      delay={d + 0.4 + k * 0.2}
                    />
                  </g>
                ))}
              {i === 2 &&
                // Memory pages filled out of order
                Array.from({ length: 12 }).map((_, k) => {
                  const order = [3, 7, 0, 10, 5, 1, 9, 4, 11, 2, 8, 6][k];
                  return (
                    <m.rect
                      key={k}
                      x={596 + (k % 6) * 24}
                      y={y + 9 + Math.floor(k / 6) * 21}
                      width="20"
                      height="17"
                      rx="3"
                      fill={c}
                      initial={{ opacity: 0.12 }}
                      animate={
                        reduced
                          ? { opacity: 0.8 }
                          : { opacity: [0.12, 0.9, 0.9, 0.12] }
                      }
                      transition={
                        reduced
                          ? { delay: d }
                          : {
                              duration: 4,
                              times: [0, 0.1, 0.85, 1],
                              repeat: Infinity,
                              delay: d + 0.4 + order * 0.2,
                            }
                      }
                    />
                  );
                })}
              {i === 3 && (
                // A window of 4 slides along 8 tokens
                <g>
                  {Array.from({ length: 8 }).map((_, k) => (
                    <rect
                      key={k}
                      x={590 + k * 19}
                      y={cy - 8}
                      width="15"
                      height="16"
                      rx="3"
                      fill={INK.panelHi}
                    />
                  ))}
                  <m.rect
                    x={588}
                    y={cy - 11}
                    width="76"
                    height="22"
                    rx="5"
                    fill={tone(40, 0.35)}
                    stroke={c}
                    strokeWidth="1.5"
                    initial={{ x: 0 }}
                    animate={reduced ? { x: 76 } : { x: [0, 76, 76, 0] }}
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 4,
                            times: [0, 0.45, 0.6, 1],
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: d + 0.4,
                          }
                    }
                  />
                </g>
              )}
              {i === 4 && (
                // The cache bar shrinks to a smaller size
                <g>
                  <rect
                    x={600}
                    y={cy - 9}
                    width="140"
                    height="18"
                    rx="4"
                    fill={INK.panelHi}
                  />
                  <m.rect
                    x={600}
                    y={cy - 9}
                    height="18"
                    rx="4"
                    fill={c}
                    initial={{ width: 140 }}
                    animate={
                      reduced
                        ? { width: 50 }
                        : { width: [140, 140, 50, 50, 140] }
                    }
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 4,
                            times: [0, 0.2, 0.45, 0.85, 1],
                            repeat: Infinity,
                            delay: d + 0.4,
                          }
                    }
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
            icon: Save,
            text: en
              ? "Cache of Keys and Values to avoid recalculation"
              : "Cache de Keys y Values para no recalcular",
            color: c,
          },
          {
            icon: Zap,
            text: en
              ? "Makes responses much faster"
              : "Hace las respuestas mucho más rápidas",
            color: GOLD,
          },
          {
            icon: Ruler,
            text: en
              ? "Grows with each token → more GPU memory"
              : "Crece con cada token → más memoria GPU",
            color: BLUE,
          },
          {
            icon: Scissors,
            text: en
              ? "When the window fills up → context gets cut"
              : "Al llenarse la ventana → hay que recortar",
            color: RED,
          },
          {
            icon: Wrench,
            text: en
              ? "Techniques: MQA, Paged Attention, Sliding Window"
              : "Técnicas: MQA, Paged Attention, Sliding Window",
            color: GREEN,
          },
          {
            icon: Coins,
            text: en
              ? "A big share of memory when serving LLMs"
              : "Gran parte de la memoria al servir LLMs",
            color: GOLD,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
