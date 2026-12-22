import { m } from "./kit/motion";
import {
  BarChart3,
  Binary,
  BookOpen,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Database,
  Download,
  Eraser,
  Gem,
  Globe,
  Image,
  Key,
  Activity,
  Package,
  Palette,
  Smartphone,
  Tag,
  TrendingUp,
  Video,
  Wrench,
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
  useDeck,
} from "./kit";

export function LearnBigData() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Big Data"
      subtitle={
        en ? "The fuel of modern AI" : "El combustible de la IA moderna"
      }
      hue={30}
      sat={90}
      slides={[
        WhatSlide,
        ExplosionSlide,
        SourcesSlide,
        ScalingSlide,
        PipelineSlide,
        ModelsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What is Big Data? The 5 V's ───────────── */

function WhatSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const vs = en
    ? [
        { x: 140, label: "Volume", sub: "Petabytes", icon: Package },
        { x: 270, label: "Velocity", sub: "Real-time", icon: Zap },
        { x: 400, label: "Variety", sub: "Text/img/video", icon: Palette },
        { x: 530, label: "Veracity", sub: "Trust", icon: CheckCircle2 },
        { x: 660, label: "Value", sub: "Insights", icon: Gem },
      ]
    : [
        { x: 140, label: "Volumen", sub: "Petabytes", icon: Package },
        { x: 270, label: "Velocidad", sub: "Tiempo real", icon: Zap },
        { x: 400, label: "Variedad", sub: "Texto/img/video", icon: Palette },
        { x: 530, label: "Veracidad", sub: "Confianza", icon: CheckCircle2 },
        { x: 660, label: "Valor", sub: "Insights", icon: Gem },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Data so massive that traditional tools can't handle it"
            : "Datos tan masivos que las herramientas tradicionales no pueden manejarlos"
        }
      >
        {en ? "What Is Big Data?" : "¿Qué es Big Data?"}
      </SlideTitle>

      {vs.map((v, i) => {
        const path = `M400,158 C400,180 ${v.x},170 ${v.x},200`;
        return (
          <g key={v.label}>
            <DrawPath
              d={path}
              stroke={tone(40)}
              strokeWidth="1.8"
              delay={0.5 + i * 0.1}
              duration={0.5}
            />
            <FlowDots
              path={path}
              count={2}
              dur={1.6}
              r={3}
              color={tone(70)}
              delay={1.2 + i * 0.1}
            />
          </g>
        );
      })}
      {/* Central database, humming */}
      <Reveal from="scale" spring delay={0.2}>
        <Pulse scale={1.06} duration={2}>
          <circle
            cx="400"
            cy="128"
            r="30"
            fill={INK.panel}
            stroke={tone(55)}
            strokeWidth="2.5"
            filter={`url(#${ids.glow})`}
          />
          <Database x={384} y={112} width={32} height={32} color={tone(65)} />
        </Pulse>
      </Reveal>
      {!reduced &&
        [0, 1].map((i) => (
          <m.circle
            key={i}
            cx="400"
            cy="128"
            r="30"
            fill="none"
            stroke={tone(60)}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.6, 0], scale: [1, 1.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 + i }}
          />
        ))}

      {vs.map((v, i) => {
        const d = 0.6 + i * 0.15;
        return (
          <g key={v.label}>
            <Card
              x={v.x - 58}
              y={200}
              w={116}
              h={104}
              r={14}
              delay={d}
              stroke={tone(45)}
            >
              <text
                x={v.x}
                y="268"
                textAnchor="middle"
                fill={tone(70)}
                fontSize="14"
                fontWeight="800"
              >
                {v.label}
              </text>
              <text
                x={v.x}
                y="288"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="11"
              >
                {v.sub}
              </text>
            </Card>
            <IconBadge
              icon={v.icon}
              x={v.x}
              y={234}
              size={34}
              delay={d + 0.2}
              ripple={false}
            />
          </g>
        );
      })}

      <Card
        x={150}
        y={330}
        w={500}
        h={50}
        r={12}
        delay={1.6}
        stroke={tone(50)}
        fill={tone(8)}
        glow
      >
        <text
          x="400"
          y="361"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="15"
          fontWeight="700"
        >
          {en
            ? "The 5 V's define what makes data 'Big'"
            : "Las 5 V's definen qué hace que los datos sean 'Big'"}
        </text>
      </Card>
      <FadeText
        x="400"
        y="426"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2}
      >
        {en
          ? "Every day, humanity generates "
          : "Cada día, la humanidad genera "}
        <CountUp
          inline
          to={2.5}
          decimals={1}
          delay={2.2}
          duration={1.6}
          fill={tone(70)}
          fontWeight="800"
        />
        {en ? " quintillion bytes of data" : " trillones de bytes de datos"}
      </FadeText>
      <FlowDots
        path="M60,460 L740,460"
        count={8}
        dur={4}
        r={2.5}
        color={tone(60)}
        delay={2.4}
      />
    </g>
  );
}

/* ───────────── 1. The data explosion ───────────── */

function ExplosionSlide() {
  const { en, tone, ids } = useDeck();
  const bars = [
    { x: 130, h: 30, year: "2000", amount: "2 EB" },
    { x: 220, h: 50, year: "2005", amount: "130 EB" },
    { x: 310, h: 90, year: "2010", amount: "2 ZB" },
    { x: 400, h: 150, year: "2015", amount: "15 ZB" },
    { x: 490, h: 220, year: "2020", amount: "64 ZB" },
    { x: 580, h: 270, year: "2025", amount: "181 ZB" },
    { x: 670, h: 300, year: "2030", amount: "612 ZB" },
  ];
  const base = 410;
  const curve = `M${bars.map((b) => `${b.x},${base - b.h - 44}`).join(" L")}`;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Growth of data generated per year"
            : "Crecimiento de datos generados por año"
        }
      >
        {en ? "The Data Explosion" : "La Explosión de Datos"}
      </SlideTitle>
      <defs>
        <linearGradient id={`${ids.grad}-bar`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={tone(30)} />
          <stop offset="100%" stopColor={tone(62)} />
        </linearGradient>
      </defs>
      <DrawLine
        x1={90}
        y1={base}
        x2={710}
        y2={base}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {bars.map((b, i) => {
        const d = 0.3 + i * 0.22;
        return (
          <g key={b.year}>
            <m.rect
              x={b.x - 30}
              width="60"
              rx="6"
              fill={`url(#${ids.grad}-bar)`}
              initial={{ height: 0, y: base }}
              animate={{ height: b.h, y: base - b.h }}
              transition={{ duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] }}
            />
            <FadeText
              x={b.x}
              y={base - b.h - 10}
              textAnchor="middle"
              fill={tone(75)}
              fontSize="12.5"
              fontWeight="800"
              delay={d + 0.5}
            >
              {b.amount}
            </FadeText>
            <FadeText
              x={b.x}
              y={base + 22}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12.5"
              delay={d}
            >
              {b.year}
            </FadeText>
          </g>
        );
      })}
      <DrawPath
        d={curve}
        stroke={tone(70)}
        strokeWidth="2"
        strokeDasharray="5 5"
        delay={2}
        duration={1.2}
      />
      <FlowDots
        path={curve}
        count={2}
        dur={2.6}
        r={4}
        color={INK.text}
        delay={3.2}
      />
      <Reveal from="scale" spring delay={3}>
        <TrendingUp x={680} y={42} width={30} height={30} color={tone(70)} />
      </Reveal>
      <FadeText
        x="400"
        y="472"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="600"
        delay={2.6}
      >
        {en
          ? "EB = Exabyte · ZB = Zettabyte (1 ZB = 1 billion TB)"
          : "EB = Exabyte · ZB = Zettabyte (1 ZB = mil millones de TB)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Where does the data come from? ───────────── */

function SourcesSlide() {
  const { en, tone, ids } = useDeck();
  const sources = en
    ? [
        {
          icon: Globe,
          label: "Web Pages",
          amount: "5.4 billion indexed pages",
        },
        {
          icon: Smartphone,
          label: "Social Media",
          amount: "500M tweets + 2B posts/day",
        },
        { icon: Video, label: "YouTube", amount: "500 hrs of video/minute" },
        {
          icon: Image,
          label: "Images",
          amount: "ImageNet: 14M labeled images",
        },
        {
          icon: BookOpen,
          label: "Text",
          amount: "Books, Wikipedia, Reddit, GitHub",
        },
        {
          icon: Activity,
          label: "Sensors/IoT",
          amount: "Medical, industrial, financial data",
        },
      ]
    : [
        {
          icon: Globe,
          label: "Páginas Web",
          amount: "5.4 mil millones indexadas",
        },
        {
          icon: Smartphone,
          label: "Redes Sociales",
          amount: "500M tweets + 2,000M posts/día",
        },
        { icon: Video, label: "YouTube", amount: "500 hrs de video/minuto" },
        {
          icon: Image,
          label: "Imágenes",
          amount: "ImageNet: 14M imágenes etiquetadas",
        },
        {
          icon: BookOpen,
          label: "Texto",
          amount: "Libros, Wikipedia, Reddit, GitHub",
        },
        {
          icon: Activity,
          label: "Sensores/IoT",
          amount: "Datos médicos, industriales, financieros",
        },
      ];
  const hub = { x: 672, y: 256 };
  return (
    <g>
      <SlideTitle>
        {en ? "Where Does the Data Come From?" : "¿De dónde vienen los datos?"}
      </SlideTitle>
      {sources.map((s, i) => {
        const y = 92 + i * 56;
        const d = 0.2 + i * 0.18;
        const path = `M570,${y + 20} C610,${y + 20} 610,${hub.y} ${hub.x - 50},${hub.y}`;
        return (
          <g key={s.label}>
            <Card
              x={50}
              y={y}
              w={520}
              h={42}
              r={10}
              delay={d}
              stroke={tone(35)}
            >
              <text
                x="120"
                y={y + 26}
                fill={tone(70)}
                fontSize="14"
                fontWeight="700"
              >
                {s.label}
              </text>
              <text
                x="556"
                y={y + 26}
                textAnchor="end"
                fill={INK.body}
                fontSize="12.5"
              >
                {s.amount}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={84}
              y={y + 21}
              size={28}
              delay={d + 0.15}
              ripple={false}
            />
            <DrawPath
              d={path}
              stroke={tone(40)}
              strokeWidth="1.5"
              delay={1.2 + i * 0.08}
              duration={0.5}
            />
            <FlowDots
              path={path}
              count={2}
              dur={1.4 + (i % 3) * 0.3}
              r={3}
              color={tone(70)}
              delay={1.7 + i * 0.1}
            />
          </g>
        );
      })}
      <Reveal from="scale" spring delay={1.6}>
        <Pulse scale={1.07} duration={1.6}>
          <circle
            cx={hub.x}
            cy={hub.y}
            r="50"
            fill={INK.panel}
            stroke={tone(60)}
            strokeWidth="3"
            filter={`url(#${ids.glowLg})`}
          />
          <BrainCircuit
            x={hub.x - 26}
            y={hub.y - 26}
            width={52}
            height={52}
            color={tone(70)}
          />
        </Pulse>
      </Reveal>
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="800"
        delay={2.4}
      >
        {en
          ? "All this feeds AI models"
          : "Todo esto alimenta los modelos de IA"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Big Data + AI: scaling laws ───────────── */

function ScalingSlide() {
  const { en, tone, ids } = useDeck();
  const curve =
    "M140,370 Q250,360 320,320 Q400,260 480,200 Q550,160 620,140 Q660,130 690,125";
  const pts = en
    ? [
        { x: 200, y: 360, label: "100 examples" },
        { x: 320, y: 320, label: "10K examples" },
        { x: 480, y: 200, label: "1M examples" },
        { x: 620, y: 140, label: "1B+ examples" },
      ]
    : [
        { x: 200, y: 360, label: "100 ejemplos" },
        { x: 320, y: 320, label: "10K ejemplos" },
        { x: 480, y: 200, label: "1M ejemplos" },
        { x: 620, y: 140, label: "1,000M+ ejemplos" },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "More data = better AI performance (Scaling Laws)"
            : "Más datos = mejor rendimiento de IA (Leyes de Escala)"
        }
      >
        {en
          ? "Big Data + AI: The Perfect Match"
          : "Big Data + IA: La Combinación Perfecta"}
      </SlideTitle>
      <DrawLine
        x1={120}
        y1={384}
        x2={710}
        y2={384}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      <DrawLine
        x1={120}
        y1={384}
        x2={120}
        y2={106}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {/* The rotation sits on a wrapper: motion overrides `transform` on animated text */}
      <g transform="rotate(-90,100,250)">
      <FadeText
        x="100"
        y="250"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.3}
      >
        {en ? "Performance" : "Rendimiento"}
      </FadeText>
      </g>
      <FadeText
        x="415"
        y="410"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.3}
      >
        {en ? "Amount of Training Data" : "Cantidad de Datos de Entrenamiento"}
      </FadeText>
      <m.path
        d={`${curve} L690,384 L140,384 Z`}
        fill={tone(50)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1, delay: 2.2 }}
      />
      <DrawPath
        d={curve}
        stroke={tone(58)}
        strokeWidth="3.5"
        delay={0.5}
        duration={1.8}
        filter={`url(#${ids.glow})`}
      />
      <FlowDots
        path={curve}
        count={1}
        dur={3.5}
        r={6}
        color={INK.text}
        delay={2.4}
      />
      {pts.map((p, i) => (
        <g key={p.label}>
          <Reveal from="scale" spring delay={0.8 + i * 0.35}>
            <circle
              cx={p.x}
              cy={p.y}
              r="7"
              fill={tone(60)}
              stroke={INK.bg}
              strokeWidth="2"
              filter={`url(#${ids.glow})`}
            />
          </Reveal>
          <FadeText
            x={i ? p.x - 10 : p.x}
            y={i ? p.y - 12 : p.y - 20}
            textAnchor={i ? "end" : "middle"}
            fill={INK.text}
            fontSize="12.5"
            fontWeight="600"
            delay={0.9 + i * 0.35}
          >
            {p.label}
          </FadeText>
        </g>
      ))}
      <Card
        x={160}
        y={428}
        w={480}
        h={42}
        r={10}
        delay={2.6}
        stroke={tone(50)}
        fill={tone(8)}
      >
        <text
          x="400"
          y="454"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "GPT-4: ~13 trillion tokens (leaked, unofficial)"
            : "GPT-4: ~13 billones de tokens (filtración, no oficial)"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. The data pipeline ───────────── */

function PipelineSlide() {
  const { en, tone } = useDeck();
  const stages = en
    ? [
        {
          x: 100,
          label: "Collect",
          sub: ["Scrape, APIs,", "sensors"],
          icon: Download,
        },
        {
          x: 250,
          label: "Clean",
          sub: ["Remove noise,", "duplicates"],
          icon: Eraser,
        },
        { x: 400, label: "Label", sub: ["Annotate,", "categorize"], icon: Tag },
        {
          x: 550,
          label: "Tokenize",
          sub: ["Convert to", "numbers"],
          icon: Binary,
        },
        { x: 700, label: "Train", sub: ["Feed to", "AI model"], icon: Bot },
      ]
    : [
        {
          x: 100,
          label: "Recolectar",
          sub: ["Scraping, APIs,", "sensores"],
          icon: Download,
        },
        {
          x: 250,
          label: "Limpiar",
          sub: ["Quitar ruido,", "duplicados"],
          icon: Eraser,
        },
        {
          x: 400,
          label: "Etiquetar",
          sub: ["Anotar,", "categorizar"],
          icon: Tag,
        },
        {
          x: 550,
          label: "Tokenizar",
          sub: ["Convertir a", "números"],
          icon: Binary,
        },
        {
          x: 700,
          label: "Entrenar",
          sub: ["Alimentar al", "modelo IA"],
          icon: Bot,
        },
      ];
  const stats = en
    ? [
        {
          x: 200,
          to: 80,
          prefix: "",
          suffix: "%",
          label: ["of time is", "cleaning data"],
        },
        {
          x: 400,
          to: 1,
          prefix: "$",
          suffix: "B+",
          label: ["spent yearly", "on labeling"],
        },
        {
          x: 600,
          to: 90,
          prefix: "",
          suffix: "%",
          label: ["of data is", "unstructured"],
        },
      ]
    : [
        {
          x: 200,
          to: 80,
          prefix: "",
          suffix: "%",
          label: ["del tiempo es", "limpiar datos"],
        },
        {
          x: 400,
          to: 1,
          prefix: "$",
          suffix: ",000M+",
          label: ["gastados al año", "en etiquetado"],
        },
        {
          x: 600,
          to: 90,
          prefix: "",
          suffix: "%",
          label: ["de los datos son", "no estructurados"],
        },
      ];
  const belt = "M44,282 L756,282";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Raw data must be processed before AI can use it"
            : "Los datos crudos deben procesarse antes de que la IA los use"
        }
      >
        {en ? "The Data Pipeline" : "El Pipeline de Datos"}
      </SlideTitle>
      {stages.map((s, i) => {
        const d = 0.2 + i * 0.25;
        return (
          <g key={s.label}>
            <Card
              x={s.x - 62}
              y={112}
              w={124}
              h={148}
              r={16}
              delay={d}
              stroke={tone(35 + i * 6)}
              fill={tone(10 + i * 2)}
            >
              <text
                x={s.x}
                y="200"
                textAnchor="middle"
                fill={tone(80)}
                fontSize="14"
                fontWeight="800"
              >
                {s.label}
              </text>
              {s.sub.map((line, li) => (
                <text
                  key={line}
                  x={s.x}
                  y={222 + li * 16}
                  textAnchor="middle"
                  fill={INK.body}
                  fontSize="12"
                >
                  {line}
                </text>
              ))}
            </Card>
            <IconBadge
              icon={s.icon}
              x={s.x}
              y={156}
              size={40}
              delay={d + 0.2}
            />
            {i < stages.length - 1 && (
              <Reveal from="left" delay={d + 0.3}>
                <text
                  x={s.x + 75}
                  y="192"
                  textAnchor="middle"
                  fill={tone(60)}
                  fontSize="18"
                  fontWeight="800"
                >
                  →
                </text>
              </Reveal>
            )}
          </g>
        );
      })}
      {/* Conveyor belt carrying data that gets cleaner (rounder, brighter) at each stage */}
      <DrawLine
        x1={44}
        y1={282}
        x2={756}
        y2={282}
        stroke={INK.stroke}
        strokeWidth="6"
        delay={1.4}
        duration={0.8}
      />
      <FlowDots
        path={belt}
        count={6}
        dur={5}
        r={4.5}
        color={tone(68)}
        delay={2.2}
      />

      {stats.map((s, i) => (
        <g key={s.x}>
          <CountUp
            x={s.x}
            y="352"
            textAnchor="middle"
            fill={tone(66)}
            fontSize="30"
            fontWeight="900"
            to={s.to}
            prefix={s.prefix}
            suffix={s.suffix}
            delay={2 + i * 0.3}
            duration={1.4}
          />
          <FadeText
            x={s.x}
            y="376"
            textAnchor="middle"
            fill={INK.body}
            fontSize="12.5"
            delay={2.1 + i * 0.3}
          >
            {s.label.map((line, k) => (
              <tspan key={k} x={s.x} dy={k === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </FadeText>
        </g>
      ))}
    </g>
  );
}

/* ───────────── 5. Training data: model comparison ───────────── */

function ModelsSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      model: "GPT-2 (2019)",
      data: "WebText (Reddit links)",
      tokens: en ? "~10B" : "~10,000M",
      barW: 30,
    },
    {
      model: "GPT-3 (2020)",
      data: "Common Crawl + books",
      tokens: en ? "~300B" : "~300,000M",
      barW: 90,
    },
    {
      model: "LLaMA (2023)",
      data: "Web + code + Wikipedia",
      tokens: en ? "~1.4T" : "~1.4 billones",
      barW: 190,
    },
    {
      model: "GPT-4 (2023)",
      data: en ? "Internet-scale (unknown)" : "Escala internet (desconocido)",
      tokens: en ? "~13T?" : "~13 billones?",
      barW: 350,
    },
    {
      model: "LLaMA 3 (2024)",
      data: en ? "15T tokens from web" : "Texto público de la web",
      tokens: en ? "~15T" : "~15 billones",
      barW: 400,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "Training Data: Model Comparison"
          : "Datos de Entrenamiento: Comparación de Modelos"}
      </SlideTitle>
      <Reveal from="down" delay={0.1}>
        <rect x="60" y="78" width="680" height="36" rx="8" fill={tone(16)} />
        <text
          x="160"
          y="101"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13.5"
          fontWeight="800"
        >
          {en ? "Model" : "Modelo"}
        </text>
        <text
          x="350"
          y="101"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13.5"
          fontWeight="800"
        >
          {en ? "Training Data" : "Datos de Entrenamiento"}
        </text>
        <text
          x="604"
          y="101"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13.5"
          fontWeight="800"
        >
          Tokens
        </text>
      </Reveal>
      {rows.map((r, i) => {
        const y = 124 + i * 56;
        const d = 0.3 + i * 0.25;
        return (
          <m.g
            key={r.model}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: d }}
          >
            <rect
              x="60"
              y={y}
              width="680"
              height="46"
              rx="8"
              fill={i % 2 ? INK.panelHi : INK.panel}
              stroke={INK.stroke}
              strokeOpacity="0.5"
            />
            <text
              x="160"
              y={y + 28}
              textAnchor="middle"
              fill={INK.text}
              fontSize="14"
              fontWeight="700"
            >
              {r.model}
            </text>
            <text
              x="350"
              y={y + 28}
              textAnchor="middle"
              fill={INK.body}
              fontSize="12.5"
            >
              {r.data}
            </text>
            <text
              x={en ? 530 : 516}
              y={y + 28}
              textAnchor="middle"
              fill={tone(68)}
              fontSize={en ? 14 : 12.5}
              fontWeight="800"
            >
              {r.tokens}
            </text>
            <rect
              x="574"
              y={y + 15}
              width="150"
              height="16"
              rx="4"
              fill={INK.bg}
            />
          </m.g>
        );
      })}
      {rows.map((r, i) => (
        <GrowBar
          key={r.model}
          x={574}
          y={124 + i * 56 + 15}
          w={(r.barW / 400) * 150}
          h={16}
          r={4}
          fill={tone(58)}
          delay={0.8 + i * 0.25}
          duration={0.9}
        />
      ))}
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "Each generation needs exponentially more data"
          : "Cada generación necesita exponencialmente más datos"}
      </FadeText>
      <Reveal from="scale" spring delay={2.4}>
        <BarChart3 x={386} y={446} width={28} height={28} color={tone(55)} />
      </Reveal>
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
        x={80}
        y={80}
        w={640}
        h={330}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={136}
        y={124}
        dy={50}
        delay={0.4}
        fontSize={15}
        items={
          en
            ? [
                {
                  icon: BarChart3,
                  text: "Big Data = massive data defined by 5 V's",
                },
                {
                  icon: TrendingUp,
                  text: "Data has grown exponentially since 2000",
                },
                {
                  icon: Globe,
                  text: "Sources: web, social media, images, sensors",
                },
                { icon: Zap, text: "More data → better AI (Scaling Laws)" },
                {
                  icon: Wrench,
                  text: "80% of AI work is cleaning and preparing data",
                },
                {
                  icon: Key,
                  text: "Without Big Data, Deep Learning couldn't have taken off",
                },
              ]
            : [
                {
                  icon: BarChart3,
                  text: "Big Data = datos masivos definidos por 5 V's",
                },
                {
                  icon: TrendingUp,
                  text: "Los datos crecieron exponencialmente desde 2000",
                },
                {
                  icon: Globe,
                  text: "Fuentes: web, redes sociales, imágenes, sensores",
                },
                { icon: Zap, text: "Más datos → mejor IA (Leyes de Escala)" },
                {
                  icon: Wrench,
                  text: "80% del trabajo en IA es limpiar y preparar datos",
                },
                {
                  icon: Key,
                  text: "Sin Big Data, el Deep Learning no habría despegado",
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
