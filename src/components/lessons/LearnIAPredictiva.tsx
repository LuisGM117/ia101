import { m } from "./kit/motion";
import {
  AlertTriangle,
  BarChart3,
  Brain,
  Car,
  Clock,
  CloudSun,
  CreditCard,
  Factory,
  Handshake,
  Hospital,
  LineChart,
  Megaphone,
  Ruler,
  Siren,
  Sparkles,
  Tag,
  Telescope,
  TreeDeciduous,
  Trees,
  TrendingUp,
  UserMinus,
  XCircle,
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

const BLUE = "hsl(200,65%,62%)";
const GREEN = "hsl(150,55%,55%)";
const ORANGE = "hsl(30,75%,60%)";
const RED = "hsl(0,68%,60%)";
const PURPLE = "hsl(280,55%,68%)";

export function LearnIAPredictiva() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Predictive AI" : "IA Predictiva"}
      subtitle={
        en
          ? "Analyzing the past to predict the future"
          : "Analizar el pasado para predecir el futuro"
      }
      hue={180}
      sat={60}
      slides={[
        WhatSlide,
        TypesSlide,
        IndustrySlide,
        FraudSlide,
        VersusSlide,
        AlgorithmsSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What is predictive AI? Past → pattern → future ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const steps: {
    icon: LucideIcon;
    label: string;
    sub: string;
    color: string;
  }[] = en
    ? [
        {
          icon: BarChart3,
          label: "Past Data",
          sub: "Sales, clicks, weather...",
          color: BLUE,
        },
        {
          icon: Brain,
          label: "ML Model",
          sub: "Finds patterns",
          color: tone(60),
        },
        {
          icon: Telescope,
          label: "Prediction",
          sub: "What happens next?",
          color: GREEN,
        },
      ]
    : [
        {
          icon: BarChart3,
          label: "Datos Pasados",
          sub: "Ventas, clics, clima...",
          color: BLUE,
        },
        {
          icon: Brain,
          label: "Modelo ML",
          sub: "Encuentra patrones",
          color: tone(60),
        },
        {
          icon: Telescope,
          label: "Predicción",
          sub: "¿Qué pasa después?",
          color: GREEN,
        },
      ];
  const history =
    "M80,310 C120,306.4 140,295.8 180,299.3 S240,287.8 280,290.4 S340,279.8 380,282.4 S430,271.8 460,273.6";
  const forecast = "M460,273.6 C500,270.9 540,263.8 580,262.9 S660,254.9 720,252.2";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Learning from historical data to forecast what comes next"
            : "Aprender de datos históricos para anticipar lo que viene"
        }
      >
        {en ? "What Is Predictive AI?" : "¿Qué es la IA Predictiva?"}
      </SlideTitle>
      {steps.map((s, i) => {
        const x = 60 + i * 250;
        const d = 0.2 + i * 0.35;
        return (
          <g key={s.label}>
            <Card
              x={x}
              y={94}
              w={200}
              h={112}
              r={16}
              delay={d}
              stroke={s.color}
            >
              <text
                x={x + 100}
                y={168}
                textAnchor="middle"
                fill={INK.text}
                fontSize="14.5"
                fontWeight="800"
              >
                {s.label}
              </text>
              <text
                x={x + 100}
                y={190}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12.5"
              >
                {s.sub}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={x + 100}
              y={126}
              size={40}
              color={s.color}
              delay={d + 0.15}
            />
            {i < 2 && (
              <g>
                <DrawLine
                  x1={x + 206}
                  y1={150}
                  x2={x + 244}
                  y2={150}
                  stroke={tone(50)}
                  strokeWidth="2.2"
                  delay={d + 0.3}
                  duration={0.3}
                />
                <FlowDots
                  path={`M${x + 206},150 L${x + 244},150`}
                  count={1}
                  dur={0.8}
                  r={3}
                  color={tone(65)}
                  delay={d + 0.5}
                />
              </g>
            )}
          </g>
        );
      })}

      {/* History, then the forecast with its uncertainty (kept inside the panel, y 226–322) */}
      <rect x="60" y="226" width="680" height="96" rx="12" fill={INK.panel} />
      <DrawPath
        d={history}
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeLinecap="round"
        delay={1.2}
        duration={1.2}
      />
      <m.path
        d="M460,273.6 C500,264.7 540,254.9 580,252.2 S660,242.4 720,238 L720,266.4 C660,267.3 600,271.8 580,273.6 S500,277.1 460,273.6 Z"
        fill={GREEN}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 2.6, duration: 0.8 }}
      />
      <DrawPath
        d={forecast}
        fill="none"
        stroke={GREEN}
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
        delay={2.4}
        duration={1}
      />
      <DrawLine
        x1={460}
        y1={232}
        x2={460}
        y2={314}
        stroke={INK.muted}
        strokeDasharray="3 3"
        delay={2.3}
        duration={0.3}
      />
      <m.circle
        cx="460"
        cy="273.6"
        r="6"
        fill={tone(70)}
        stroke={INK.bg}
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={reduced ? { scale: 1 } : { scale: [1, 1.4, 1] }}
        transition={
          reduced
            ? { delay: 2.3 }
            : { duration: 1.4, repeat: Infinity, delay: 2.3 }
        }
      />

      <Card
        x={200}
        y={340}
        w={400}
        h={52}
        r={14}
        delay={3}
        stroke={tone(40)}
        fill={tone(8)}
        glow
      >
        <text
          x="400"
          y="372"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="18"
          fontWeight="900"
        >
          {en ? "Past → Pattern → Future" : "Pasado → Patrón → Futuro"}
        </text>
      </Card>
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={3.3}
      >
        {en
          ? "It doesn't create anything new — it only guesses what will happen"
          : "No crea nada nuevo — solo adivina qué pasará"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Two types: categories vs numbers ───────────── */

function TypesSlide() {
  const { en, tone } = useDeck();
  const cls = en
    ? [
        { q: "Is this email spam?", a: "YES / NO" },
        { q: "Is this transaction fraud?", a: "FRAUD / LEGIT" },
        { q: "What disease does this X-ray show?", a: "PNEUMONIA / NORMAL" },
        { q: "Will this customer leave?", a: "CHURN / STAY" },
      ]
    : [
        { q: "¿Este email es spam?", a: "SÍ / NO" },
        { q: "¿Esta transacción es fraude?", a: "FRAUDE / LEGÍTIMA" },
        { q: "¿Qué enfermedad muestra esta X-ray?", a: "NEUMONÍA / NORMAL" },
        { q: "¿Se irá este cliente?", a: "CHURN / QUEDARSE" },
      ];
  const reg = en
    ? [
        { q: "How much will we sell in December?", a: "$2.4M" },
        { q: "What will the stock price be tomorrow?", a: "$185.50" },
        { q: "What temperature will it be at 3PM?", a: "28.5°C" },
        { q: "How many users will sign up next week?", a: "12,340" },
      ]
    : [
        { q: "¿Cuánto venderemos en diciembre?", a: "$2.4M" },
        { q: "¿Cuál será el precio de la acción mañana?", a: "$185.50" },
        { q: "¿Qué temperatura hará a las 3PM?", a: "28.5°C" },
        { q: "¿Cuántos usuarios se registrarán?", a: "12,340" },
      ];
  const teal = tone(62);
  const qa = (
    items: { q: string; a: string }[],
    x: number,
    color: string,
    d0: number,
  ) =>
    items.map((it, i) => {
      const y = 186 + i * 52;
      const d = d0 + i * 0.45;
      return (
        <g key={it.q}>
          <FadeText x={x} y={y} fill={INK.body} fontSize="12.5" delay={d}>
            {it.q}
          </FadeText>
          <Typewriter
            x={x}
            y={y + 20}
            fill={color}
            fontSize="13"
            fontWeight="800"
            delay={d + 0.25}
            speed={30}
            text={"→ " + it.a}
          />
        </g>
      );
    });
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Classification (categories) vs Regression (numbers)"
            : "Clasificación (categorías) vs Regresión (números)"
        }
      >
        {en ? "Two Types of Prediction" : "Dos Tipos de Predicción"}
      </SlideTitle>
      <Card
        x={36}
        y={92}
        w={354}
        h={320}
        r={16}
        delay={0.1}
        stroke={teal}
        fill={tone(7)}
      />
      <Tag x={118} y={106} width={18} height={18} color={teal} />
      <text
        x="222"
        y="121"
        textAnchor="middle"
        fill={teal}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Classification" : "Clasificación"}
      </text>
      <FadeText
        x="213"
        y="148"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.3}
      >
        {en ? "Output: a category" : "Output: una categoría"}
      </FadeText>
      {qa(cls, 62, teal, 0.6)}

      <Card
        x={410}
        y={92}
        w={354}
        h={320}
        r={16}
        delay={0.2}
        stroke={ORANGE}
        fill="hsl(30,30%,8%)"
      />
      <TrendingUp x={510} y={106} width={18} height={18} color={ORANGE} />
      <text
        x="597"
        y="121"
        textAnchor="middle"
        fill={ORANGE}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Regression" : "Regresión"}
      </text>
      <FadeText
        x="587"
        y="148"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.4}
      >
        {en ? "Output: a number" : "Output: un número"}
      </FadeText>
      {qa(reg, 436, ORANGE, 0.8)}

      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={teal}
        fontSize="14"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "Both answer: 'What will happen?' — just in different formats"
          : "Ambas responden: '¿Qué pasará?' — solo en formatos diferentes"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Industry applications ───────────── */

function IndustrySlide() {
  const { en, tone } = useDeck();
  const icons: LucideIcon[] = [
    CreditCard,
    TrendingUp,
    Hospital,
    UserMinus,
    Factory,
    CloudSun,
    Megaphone,
    Car,
  ];
  const items = (
    en
      ? [
          {
            label: "Fraud Detection",
            sub: "Banks, PayPal",
            stat: "99.5%",
            statLabel: "accuracy",
          },
          {
            label: "Sales Forecast",
            sub: "Amazon, Walmart",
            stat: "$2T+",
            statLabel: "optimized",
          },
          {
            label: "Disease Risk",
            sub: "Hospitals, pharma",
            stat: "30%",
            statLabel: "earlier detection",
          },
          {
            label: "Churn",
            sub: "Netflix, Spotify",
            stat: "15%",
            statLabel: "retention boost",
          },
          {
            label: "Maintenance",
            sub: "GE, Siemens",
            stat: "25%",
            statLabel: "less downtime",
          },
          {
            label: "Weather",
            sub: "NOAA, Google",
            stat: "10-day",
            statLabel: "forecast",
          },
          {
            label: "Ad Targeting",
            sub: "Google, Meta",
            stat: "$500B",
            statLabel: "market",
          },
          {
            label: "Insurance",
            sub: "Risk pricing",
            stat: "20%",
            statLabel: "loss reduction",
          },
        ]
      : [
          {
            label: "Detección Fraude",
            sub: "Bancos, PayPal",
            stat: "99.5%",
            statLabel: "precisión",
          },
          {
            label: "Pronóstico Ventas",
            sub: "Amazon, Walmart",
            stat: "$2 billones+",
            statLabel: "optimizado",
          },
          {
            label: "Riesgo Enfermedad",
            sub: "Hospitales, farma",
            stat: "30%",
            statLabel: "detección temprana",
          },
          {
            label: "Churn",
            sub: "Netflix, Spotify",
            stat: "15%",
            statLabel: "más retención",
          },
          {
            label: "Mantenimiento",
            sub: "GE, Siemens",
            stat: "25%",
            statLabel: "menos downtime",
          },
          {
            label: "Clima",
            sub: "NOAA, Google",
            stat: "10 días",
            statLabel: "pronóstico",
          },
          {
            label: "Ads Targeting",
            sub: "Google, Meta",
            stat: "$500,000M",
            statLabel: "mercado",
          },
          {
            label: "Seguros",
            sub: "Precios de riesgo",
            stat: "20%",
            statLabel: "menos pérdidas",
          },
        ]
  ).map((it, i) => ({
    ...it,
    icon: icons[i],
    x: 112 + (i % 4) * 192,
    y: i < 4 ? 92 : 262,
  }));
  const c = tone(66);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Predictive AI drives decisions in every major industry"
            : "La IA Predictiva impulsa decisiones en cada industria"
        }
      >
        {en ? "Industry Applications" : "Aplicaciones en la Industria"}
      </SlideTitle>
      {items.map((it, i) => {
        const d = 0.2 + i * 0.12;
        return (
          <g key={it.label}>
            <Card
              x={it.x - 90}
              y={it.y}
              w={180}
              h={158}
              r={14}
              delay={d}
              stroke={tone(28)}
              fill={tone(7)}
            >
              <text
                x={it.x}
                y={it.y + 74}
                textAnchor="middle"
                fill={c}
                fontSize="14"
                fontWeight="800"
              >
                {it.label}
              </text>
              <text
                x={it.x}
                y={it.y + 93}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {it.sub}
              </text>
              <text
                x={it.x}
                y={it.y + 143}
                textAnchor="middle"
                fill={INK.body}
                fontSize="12"
              >
                {it.statLabel}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={it.x}
              y={it.y + 32}
              size={38}
              color={c}
              delay={d + 0.15}
              ripple={false}
            />
            <m.text
              x={it.x}
              y={it.y + 123}
              textAnchor="middle"
              fill={GREEN}
              fontSize="18"
              fontWeight="900"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 12,
                delay: d + 0.5,
              }}
            >
              {it.stat}
            </m.text>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 3. Fraud example: every feature raises a flag ───────────── */

function FraudSlide() {
  const { en, tone, reduced } = useDeck();
  const head = en
    ? ["Feature", "Normal", "This Transaction"]
    : ["Característica", "Normal", "Esta Transacción"];
  const rows = en
    ? [
        { feature: "Amount", normal: "$50-200", current: "$4,999" },
        { feature: "Time", normal: "9AM-10PM", current: "3:47 AM" },
        { feature: "Location", normal: "New York", current: "Lagos, Nigeria" },
        {
          feature: "Merchant",
          normal: "Amazon, grocery",
          current: "Unknown crypto exchange",
        },
        { feature: "Frequency", normal: "2-3/day", current: "15th today" },
      ]
    : [
        { feature: "Monto", normal: "$50-200", current: "$4,999" },
        { feature: "Hora", normal: "9AM-10PM", current: "3:47 AM" },
        { feature: "Ubicación", normal: "CDMX", current: "Lagos, Nigeria" },
        {
          feature: "Comercio",
          normal: "Amazon, super",
          current: "Exchange crypto desconocido",
        },
        { feature: "Frecuencia", normal: "2-3/día", current: "15ª hoy" },
      ];
  const cols = [170, 370, 580];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Fraud detection in credit card transactions"
            : "Detección de fraude en transacciones de tarjeta"
        }
      >
        {en
          ? "How Prediction Works: Example"
          : "Cómo Funciona la Predicción: Ejemplo"}
      </SlideTitle>
      <Reveal from="fade" delay={0.1}>
        <rect x="60" y="94" width="680" height="34" rx="8" fill={tone(14)} />
        {head.map((h, i) => (
          <text
            key={h}
            x={cols[i]}
            y="116"
            textAnchor="middle"
            fill={tone(72)}
            fontSize="13"
            fontWeight="800"
          >
            {h}
          </text>
        ))}
      </Reveal>
      {rows.map((r, i) => {
        const y = 134 + i * 42;
        const d = 0.4 + i * 0.35;
        return (
          <g key={r.feature}>
            <Card
              x={60}
              y={y}
              w={680}
              h={36}
              r={6}
              delay={d}
              stroke={INK.stroke}
              fill={i % 2 === 0 ? INK.panel : INK.panelHi}
            />
            <FadeText
              x={cols[0]}
              y={y + 23}
              textAnchor="middle"
              fill={INK.text}
              fontSize="13"
              delay={d + 0.05}
            >
              {r.feature}
            </FadeText>
            <FadeText
              x={cols[1]}
              y={y + 23}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.1}
            >
              {r.normal}
            </FadeText>
            <FadeText
              x={cols[2]}
              y={y + 23}
              textAnchor="middle"
              fill={RED}
              fontSize="12.5"
              fontWeight="800"
              delay={d + 0.25}
            >
              {r.current}
            </FadeText>
            <m.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 10,
                delay: d + 0.35,
              }}
            >
              <AlertTriangle
                x={704}
                y={y + 9}
                width={18}
                height={18}
                color={RED}
              />
            </m.g>
          </g>
        );
      })}
      {/* Scanner sweeping the rows */}
      {!reduced && (
        <m.rect
          x="60"
          width="680"
          height="3"
          fill={tone(70)}
          initial={{ y: 134, opacity: 0 }}
          animate={{ y: [134, 340], opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: 1.8, delay: 0.4, ease: "linear" }}
        />
      )}

      {/* Risk meter */}
      <rect x="200" y="352" width="400" height="10" rx="5" fill={INK.panelHi} />
      <GrowBar
        x={200}
        y={352}
        w={399}
        h={10}
        r={5}
        fill={RED}
        delay={2.4}
        duration={1.2}
      />
      <CountUp
        x="616"
        y="362"
        fill={RED}
        fontSize="13"
        fontWeight="900"
        to={99.7}
        decimals={1}
        suffix="%"
        delay={2.4}
        duration={1.2}
      />

      <m.g
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          reduced
            ? { opacity: 1, scale: 1 }
            : { opacity: 1, scale: 1, x: [0, -4, 4, -3, 3, 0] }
        }
        transition={{
          opacity: { delay: 3.4 },
          scale: { delay: 3.4, type: "spring" },
          x: { delay: 3.7, duration: 0.5 },
        }}
      >
        <rect
          x="200"
          y="378"
          width="400"
          height="60"
          rx="14"
          fill="hsl(0,35%,11%)"
          stroke={RED}
          strokeWidth="2"
        />
        <Siren x={236} y={389} width={20} height={20} color={RED} />
        <text
          x="412"
          y="405"
          textAnchor="middle"
          fill={RED}
          fontSize="16"
          fontWeight="900"
        >
          {en ? "FRAUD: 99.7% confidence" : "FRAUDE: 99.7% confianza"}
        </text>
        <text
          x="400"
          y="427"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Transaction blocked automatically"
            : "Transacción bloqueada automáticamente"}
        </text>
      </m.g>
    </g>
  );
}

/* ───────────── 4. Predictive vs Generative ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = en
    ? [
        { pred: "Analyzes → Predicts", gen: "Analyzes → Creates" },
        { pred: "Output: number or category", gen: "Output: new content" },
        { pred: '"Sales will rise 15%"', gen: '"Write me an essay..."' },
        {
          pred: "Doesn't create — classifies",
          gen: "Creates what didn't exist",
        },
        {
          pred: "Regression, classification",
          gen: "Text, images, audio, video",
        },
        { pred: "Used since 1990s", gen: "Mainstream since 2022" },
        { pred: "Drives business decisions", gen: "Drives creative tasks" },
      ]
    : [
        { pred: "Analiza → Predice", gen: "Analiza → Crea" },
        { pred: "Output: número o categoría", gen: "Output: contenido nuevo" },
        { pred: '"Ventas subirán 15%"', gen: '"Escríbeme un ensayo..."' },
        { pred: "No crea — clasifica", gen: "Crea lo que no existía" },
        {
          pred: "Regresión, clasificación",
          gen: "Texto, imágenes, audio, video",
        },
        { pred: "Usada desde los 1990s", gen: "Mainstream desde 2022" },
        {
          pred: "Impulsa decisiones de negocio",
          gen: "Impulsa tareas creativas",
        },
      ];
  const teal = tone(62);
  return (
    <g>
      <SlideTitle>
        {en ? "Predictive vs Generative AI" : "IA Predictiva vs IA Generativa"}
      </SlideTitle>
      <Card
        x={36}
        y={74}
        w={354}
        h={340}
        r={16}
        delay={0.1}
        stroke={teal}
        fill={tone(7)}
      />
      <Card
        x={410}
        y={74}
        w={354}
        h={340}
        r={16}
        delay={0.2}
        stroke={PURPLE}
        fill="hsl(280,25%,8%)"
      />

      <Telescope x={120} y={88} width={18} height={18} color={teal} />
      <text
        x="222"
        y="103"
        textAnchor="middle"
        fill={teal}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Predictive" : "Predictiva"}
      </text>
      {/* A little chart with a forecast point */}
      <DrawPath
        d="M110,170 L150,158 L190,162 L230,146 L270,140"
        fill="none"
        stroke={teal}
        strokeWidth="2.5"
        delay={0.4}
        duration={0.8}
      />
      <DrawPath
        d="M270,140 L310,128"
        fill="none"
        stroke={teal}
        strokeWidth="2.5"
        strokeDasharray="4 4"
        delay={1.2}
        duration={0.4}
      />
      <Pulse scale={1.4} duration={1.2} delay={1.5}>
        <circle cx="310" cy="128" r="5" fill={teal} />
      </Pulse>

      <Sparkles x={492} y={88} width={18} height={18} color={PURPLE} />
      <text
        x="597"
        y="103"
        textAnchor="middle"
        fill={PURPLE}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Generative" : "Generativa"}
      </text>
      {/* New shapes keep appearing out of nothing */}
      {[
        { x: 520, y: 150, d: "M0,-12 L11,8 L-11,8 Z" },
        { x: 580, y: 140, d: "M-10,-10 h20 v20 h-20 Z" },
        { x: 640, y: 152, d: "M0,-11 A11,11 0 1,1 0,11 A11,11 0 1,1 0,-11" },
      ].map((sh, k) => (
        <m.path
          key={k}
          d={sh.d}
          transform={`translate(${sh.x} ${sh.y})`}
          fill={PURPLE}
          fillOpacity="0.3"
          stroke={PURPLE}
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          animate={
            reduced
              ? { opacity: 1, scale: 1 }
              : { opacity: [0, 1, 1, 0], scale: [0, 1.1, 1, 0.6] }
          }
          transition={
            reduced
              ? { delay: 0.6 }
              : {
                  duration: 2.6,
                  times: [0, 0.2, 0.8, 1],
                  repeat: Infinity,
                  delay: 0.6 + k * 0.5,
                }
          }
        />
      ))}

      {rows.map((r, i) => {
        const y = 210 + i * 29;
        const d = 0.6 + i * 0.18;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d }}
            >
              <circle cx="60" cy={y - 4} r="3" fill={teal} />
              <text x="72" y={y} fill={INK.body} fontSize="12.5">
                {r.pred}
              </text>
            </m.g>
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d + 0.1 }}
            >
              <circle cx="434" cy={y - 4} r="3" fill={PURPLE} />
              <text x="446" y={y} fill={INK.text} fontSize="12.5">
                {r.gen}
              </text>
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2}
      >
        {en
          ? "Both are complementary — modern AI uses both"
          : "Ambas son complementarias — la IA moderna usa ambas"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Common algorithms, with a complexity meter ───────────── */

function AlgorithmsSlide() {
  const { en, tone } = useDeck();
  const algos: {
    icon: LucideIcon;
    name: string;
    use: string;
    complexity: number;
  }[] = en
    ? [
        {
          icon: Ruler,
          name: "Linear Regression",
          use: "Predict continuous values (price, temp)",
          complexity: 1,
        },
        {
          icon: TreeDeciduous,
          name: "Decision Trees",
          use: "Classification with interpretable rules",
          complexity: 2,
        },
        {
          icon: Trees,
          name: "Random Forest",
          use: "Many trees voting together (ensemble)",
          complexity: 3,
        },
        {
          icon: BarChart3,
          name: "XGBoost",
          use: "State-of-the-art for tabular data",
          complexity: 3,
        },
        {
          icon: Brain,
          name: "Neural Networks",
          use: "Complex patterns in large datasets",
          complexity: 4,
        },
        {
          icon: Clock,
          name: "Time Series (LSTM)",
          use: "Predict sequences over time",
          complexity: 4,
        },
      ]
    : [
        {
          icon: Ruler,
          name: "Regresión Lineal",
          use: "Predecir valores continuos (precio, temp)",
          complexity: 1,
        },
        {
          icon: TreeDeciduous,
          name: "Árboles de Decisión",
          use: "Clasificación con reglas interpretables",
          complexity: 2,
        },
        {
          icon: Trees,
          name: "Random Forest",
          use: "Muchos árboles votando juntos (ensemble)",
          complexity: 3,
        },
        {
          icon: BarChart3,
          name: "XGBoost",
          use: "Estado del arte para datos tabulares",
          complexity: 3,
        },
        {
          icon: Brain,
          name: "Redes Neuronales",
          use: "Patrones complejos en grandes datasets",
          complexity: 4,
        },
        {
          icon: Clock,
          name: "Series de Tiempo (LSTM)",
          use: "Predecir secuencias en el tiempo",
          complexity: 4,
        },
      ];
  const c = tone(64);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The tools in the Predictive AI toolbox"
            : "Las herramientas en la caja de la IA Predictiva"
        }
      >
        {en ? "Common Algorithms" : "Algoritmos Comunes"}
      </SlideTitle>
      <FadeText
        x="740"
        y="102"
        textAnchor="end"
        fill={INK.muted}
        fontSize="12"
        delay={0.2}
      >
        {en ? "Complexity" : "Complejidad"}
      </FadeText>
      {algos.map((a, i) => {
        const y = 112 + i * 56;
        const d = 0.2 + i * 0.18;
        return (
          <g key={a.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={46}
              r={10}
              delay={d}
              stroke={INK.stroke}
              fill={i % 2 === 0 ? tone(7) : INK.panel}
            />
            <IconBadge
              icon={a.icon}
              x={70}
              y={y + 23}
              size={32}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="98"
              y={y + 28}
              fill={c}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.15}
            >
              {a.name}
            </FadeText>
            <FadeText
              x="320"
              y={y + 28}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {a.use}
            </FadeText>
            {Array.from({ length: 4 }).map((_, j) => (
              <m.circle
                key={j}
                cx={686 + j * 17}
                cy={y + 23}
                r="5"
                fill={j < a.complexity ? c : INK.panelHi}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 14,
                  delay: d + 0.35 + j * 0.08,
                }}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(64);
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={50}
        y={74}
        w={700}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={98}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: LineChart,
                  text: "Predictive AI analyzes past data to forecast the future",
                  color: c,
                },
                {
                  icon: Tag,
                  text: "Two types: Classification (categories) & Regression (numbers)",
                  color: ORANGE,
                },
                {
                  icon: CreditCard,
                  text: "Powers fraud detection, sales forecasting, diagnostics",
                  color: RED,
                },
                {
                  icon: TreeDeciduous,
                  text: "Algorithms: Linear Reg, Decision Trees, XGBoost, NNs",
                  color: GREEN,
                },
                {
                  icon: XCircle,
                  text: "Doesn't create content — only classifies and predicts",
                  color: INK.muted,
                },
                {
                  icon: Handshake,
                  text: "Complementary to Generative AI in modern systems",
                  color: PURPLE,
                },
              ]
            : [
                {
                  icon: LineChart,
                  text: "Analiza datos pasados para anticipar el futuro",
                  color: c,
                },
                {
                  icon: Tag,
                  text: "Dos tipos: Clasificación (categorías) y Regresión (números)",
                  color: ORANGE,
                },
                {
                  icon: CreditCard,
                  text: "Potencia detección de fraude, pronósticos, diagnósticos",
                  color: RED,
                },
                {
                  icon: TreeDeciduous,
                  text: "Algoritmos: Reg. Lineal, Árboles, XGBoost, Redes Neuronales",
                  color: GREEN,
                },
                {
                  icon: XCircle,
                  text: "No crea contenido — solo clasifica y predice",
                  color: INK.muted,
                },
                {
                  icon: Handshake,
                  text: "Complementaria a la IA Generativa en sistemas modernos",
                  color: PURPLE,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
