import { useEffect } from "react";
import { useMotionValue, useTransform } from "motion/react";
import { animate, m } from "./kit/motion";
import {
  BatteryLow,
  Brain,
  Calculator,
  CircleDot,
  Cpu,
  Crosshair,
  Layers,
  Radio,
  Scale,
  Send,
  Sigma,
  SlidersHorizontal,
  Zap,
  BarChart3,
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
  IconBadge,
  INK,
  Neuron,
  Reveal,
  SlideTitle,
  LessonDeck,
  useDeck,
} from "./kit";

export function LearnNodosPesos() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Nodes, Weights & Biases" : "Nodos, Pesos y Sesgos"}
      subtitle={
        en
          ? "The three fundamental pieces of a neural network"
          : "Las tres piezas fundamentales de una red neuronal"
      }
      hue={262}
      sat={72}
      slides={[
        NodeSlide,
        WeightsSlide,
        BiasSlide,
        ActivationSlide,
        NeuronInActionSlide,
        NetworkSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What is a node? Biological → artificial neuron ───────────── */

const DENDRITES = [
  "M172,218 C150,200 132,182 104,170",
  "M132,184 C126,170 118,158 108,148",
  "M168,234 C140,234 118,236 92,232",
  "M118,236 C110,248 100,254 90,262",
  "M174,252 C156,272 138,288 110,298",
  "M140,284 C140,298 136,310 128,318",
  "M196,197 C190,178 182,166 170,152",
];
// Signals: from a dendrite tip, through the soma, out along the axon.
const BIO_SIGNALS = [
  "M104,170 C132,182 150,200 172,218 L244,232 L368,232",
  "M92,232 C118,236 140,234 168,234 L244,232 L368,232",
  "M110,298 C138,288 156,272 174,252 L244,232 L368,232",
];
const AI_INPUTS = [
  { y: 178, label: "x₁", edge: "M497,178 Q540,190 572,215" },
  { y: 232, label: "x₂", edge: "M491,232 L568,232" },
  { y: 286, label: "x₃", edge: "M497,286 Q540,274 572,249" },
];

function NodeSlide() {
  const { en, tone, ids } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Inspired by biological neurons in the brain"
            : "Inspirado en neuronas biológicas del cerebro"
        }
      >
        {en ? "What is a Node (Neuron)?" : "¿Qué es un Nodo (Neurona)?"}
      </SlideTitle>

      {/* Biological neuron */}
      <FadeText
        x="215"
        y="122"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14"
        fontWeight="700"
        delay={0.2}
      >
        {en ? "Biological" : "Biológica"}
      </FadeText>
      {DENDRITES.map((d, i) => (
        <DrawPath
          key={i}
          d={d}
          stroke={tone(45)}
          strokeWidth={i % 2 ? 1.6 : 2.4}
          delay={0.3 + i * 0.08}
          duration={0.9}
        />
      ))}
      <DrawPath
        d="M244,232 L340,232"
        stroke={tone(55)}
        strokeWidth="3"
        delay={0.6}
      />
      {[
        "M340,232 C350,232 356,222 366,216",
        "M340,232 C350,232 356,242 366,248",
        "M340,232 L368,232",
      ].map((d, i) => (
        <DrawPath
          key={i}
          d={d}
          stroke={tone(55)}
          strokeWidth="2"
          delay={1 + i * 0.08}
          duration={0.5}
        />
      ))}
      {[258, 284, 310].map((x, i) => (
        <Reveal key={x} from="scale" spring delay={0.9 + i * 0.1}>
          <rect
            x={x}
            y="226"
            width="18"
            height="12"
            rx="6"
            fill={tone(32, 0.9)}
            stroke={tone(55)}
            strokeWidth="1"
          />
        </Reveal>
      ))}
      <Reveal from="scale" spring delay={0.35}>
        <path
          d="M205,196 C228,196 244,212 244,232 C244,254 226,268 205,268 C182,268 166,252 167,232 C168,210 184,196 205,196 Z"
          fill={tone(14)}
          stroke={tone(55)}
          strokeWidth="2"
          filter={`url(#${ids.glow})`}
        />
        <circle cx="205" cy="232" r="11" fill={tone(45, 0.7)} />
      </Reveal>
      {BIO_SIGNALS.map((p, i) => (
        <FlowDots
          key={i}
          path={p}
          count={1}
          dur={2.6}
          r={3.5}
          color={tone(78)}
          delay={1.4 + i * 0.85}
        />
      ))}
      <FadeText
        x="96"
        y="134"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={1}
      >
        {en ? "Dendrites" : "Dendritas"}
      </FadeText>
      <FadeText
        x="205"
        y="292"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={1}
      >
        Soma
      </FadeText>
      <FadeText
        x="300"
        y="214"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={1.1}
      >
        {en ? "Axon" : "Axón"}
      </FadeText>

      {/* Bridge arrow */}
      <DrawLine
        x1={384}
        y1={232}
        x2={424}
        y2={232}
        stroke={tone(60)}
        strokeWidth="2.5"
        strokeDasharray="4 5"
        delay={1.3}
      />
      <DrawPath
        d="M418,224 L428,232 L418,240"
        stroke={tone(65)}
        strokeWidth="2.5"
        delay={1.5}
        duration={0.4}
      />
      <FlowDots
        path="M380,232 L428,232"
        count={2}
        dur={1.2}
        r={3}
        color={tone(80)}
        delay={1.6}
      />

      {/* Artificial neuron */}
      <FadeText
        x="610"
        y="122"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14"
        fontWeight="700"
        delay={1.5}
      >
        {en ? "Artificial" : "Artificial"}
      </FadeText>
      {AI_INPUTS.map((inp, i) => (
        <g key={inp.label}>
          <DrawPath
            d={inp.edge}
            stroke={tone(42)}
            strokeWidth="2"
            delay={1.9 + i * 0.12}
            duration={0.6}
          />
          <Reveal from="scale" spring delay={1.7 + i * 0.12}>
            <circle
              cx="482"
              cy={inp.y}
              r="15"
              fill={tone(18)}
              stroke={tone(50)}
              strokeWidth="1.5"
            />
            <text
              x="482"
              y={inp.y + 5}
              textAnchor="middle"
              fill={INK.text}
              fontSize="13"
            >
              {inp.label}
            </text>
          </Reveal>
          <FlowDots
            path={inp.edge}
            count={2}
            dur={1.6}
            r={3}
            color={tone(80)}
            delay={2.5 + i * 0.3}
          />
        </g>
      ))}
      <Neuron x={610} y={232} r={42} delay={2.1}>
        <text
          x="610"
          y="238"
          textAnchor="middle"
          fill={INK.text}
          fontSize="18"
          fontWeight="700"
        >
          Σ + f
        </text>
      </Neuron>
      <FadeText
        x="610"
        y="296"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={2.4}
      >
        {en ? "sum + activate" : "suma + activa"}
      </FadeText>
      <DrawPath
        d="M652,232 L718,232"
        stroke={tone(55)}
        strokeWidth="2.5"
        delay={2.5}
        duration={0.5}
      />
      <FlowDots
        path="M652,232 L720,232"
        count={2}
        dur={1.2}
        r={3.5}
        color={INK.good}
        delay={3}
      />
      <Reveal from="scale" spring delay={2.8}>
        <circle
          cx="733"
          cy="232"
          r="14"
          fill={tone(18)}
          stroke={INK.good}
          strokeWidth="2"
        />
        <text
          x="733"
          y="237"
          textAnchor="middle"
          fill={INK.text}
          fontSize="13"
          fontWeight="700"
        >
          y
        </text>
      </Reveal>

      {/* What each part does */}
      {[
        {
          x: 205,
          icon: Radio,
          text: en ? "Receives signals" : "Recibe señales",
        },
        { x: 405, icon: Cpu, text: en ? "Processes info" : "Procesa info" },
        { x: 610, icon: Send, text: en ? "Sends output" : "Envía resultado" },
      ].map((b, i) => (
        <g key={b.x}>
          <IconBadge
            icon={b.icon}
            x={b.x}
            y={352}
            size={40}
            delay={3 + i * 0.2}
          />
          <FadeText
            x={b.x}
            y="395"
            textAnchor="middle"
            fill={INK.body}
            fontSize="13"
            delay={3.1 + i * 0.2}
          >
            {b.text}
          </FadeText>
        </g>
      ))}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="15"
        fontWeight="700"
        delay={3.8}
      >
        {en
          ? "A node = digital version of a neuron"
          : "Un nodo = versión digital de una neurona"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Weights: thicker connection = more important ───────────── */

const WEIGHTED_INPUTS = [
  { y: 150, es: "Precio", en: "Price", w: 0.9, color: "hsl(140,65%,52%)" },
  { y: 250, es: "Color", en: "Color", w: 0.1, color: "hsl(0,70%,58%)" },
  { y: 350, es: "Marca", en: "Brand", w: 0.7, color: "hsl(45,90%,58%)" },
];

function WeightsSlide() {
  const { en, tone, ids } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "They decide how much each input matters"
            : "Deciden cuánto importa cada entrada"
        }
      >
        {en
          ? "Weights: The Importance Filter"
          : "Pesos: El Filtro de Importancia"}
      </SlideTitle>

      {WEIGHTED_INPUTS.map((inp, i) => {
        const edge = `M230,${inp.y} Q340,${inp.y} 450,250`;
        const d = 0.3 + i * 0.25;
        return (
          <g key={inp.es}>
            <DrawPath
              d={edge}
              stroke={inp.color}
              strokeWidth={1 + inp.w * 6}
              strokeOpacity={0.35 + inp.w * 0.5}
              filter={inp.w > 0.5 ? `url(#${ids.glow})` : undefined}
              delay={d + 0.3}
              duration={0.9}
            />
            <FlowDots
              path={edge}
              count={1 + Math.round(inp.w * 3)}
              dur={2.4 - inp.w}
              r={2 + inp.w * 3.5}
              color={inp.color}
              delay={d + 1.2}
            />
            <Card
              x={90}
              y={inp.y - 22}
              w={140}
              h={44}
              r={10}
              delay={d}
              stroke={INK.stroke}
            >
              <text
                x="160"
                y={inp.y + 5}
                textAnchor="middle"
                fill={INK.text}
                fontSize="15"
                fontWeight="600"
              >
                {en ? inp.en : inp.es}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.8}>
              <rect
                x="306"
                y={inp.y - 36}
                width="68"
                height="26"
                rx="8"
                fill={tone(15)}
                stroke={inp.color}
                strokeWidth="1.2"
              />
              <CountUp
                x="340"
                y={inp.y - 18}
                textAnchor="middle"
                fill={INK.text}
                fontSize="13"
                fontWeight="700"
                prefix="w="
                to={inp.w}
                decimals={1}
                delay={d + 0.9}
              />
            </Reveal>
          </g>
        );
      })}

      <Neuron x={500} y={250} r={52} delay={0.5}>
        <text
          x="500"
          y="259"
          textAnchor="middle"
          fill={tone(80)}
          fontSize="26"
          fontWeight="800"
        >
          Σ
        </text>
      </Neuron>
      <DrawPath
        d="M552,250 L690,250"
        stroke={tone(55)}
        strokeWidth="3"
        delay={1.6}
        duration={0.6}
      />
      <FlowDots
        path="M552,250 L692,250"
        count={3}
        dur={1.4}
        r={4}
        color={tone(80)}
        delay={2.2}
      />
      <Reveal from="scale" spring delay={2}>
        <circle
          cx="708"
          cy="250"
          r="16"
          fill={tone(18)}
          stroke={tone(70)}
          strokeWidth="2"
        />
        <text
          x="708"
          y="255"
          textAnchor="middle"
          fill={INK.text}
          fontSize="14"
          fontWeight="700"
        >
          y
        </text>
      </Reveal>

      {/* Legend */}
      <Card
        x={568}
        y={322}
        w={200}
        h={92}
        r={12}
        delay={2.2}
        stroke={INK.stroke}
      >
        <text
          x="668"
          y="345"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13"
          fontWeight="600"
        >
          {en ? "Line thickness" : "Grosor de línea"}
        </text>
        <line
          x1="586"
          y1="368"
          x2="630"
          y2="368"
          stroke="hsl(140,65%,52%)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <text x="642" y="372" fill={INK.muted} fontSize="12">
          {en ? "= High weight" : "= Peso alto"}
        </text>
        <line
          x1="586"
          y1="394"
          x2="630"
          y2="394"
          stroke="hsl(0,70%,58%)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <text x="642" y="398" fill={INK.muted} fontSize="12">
          {en ? "= Low weight" : "= Peso bajo"}
        </text>
      </Card>

      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="15"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "Weights are adjusted during training"
          : "Los pesos se ajustan durante el entrenamiento"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Bias: a slider that moves the activation threshold ───────────── */

// Slider maps bias −2…+3 onto x 200…600. With Σ = 1.0 the neuron fires when b > −1.
const biasToX = (b: number) => 200 + ((b + 2) / 5) * 400;
const PLOT_POINTS = [
  [600, 330],
  [618, 372],
  [640, 345],
  [655, 400],
  [672, 318],
  [690, 368],
  [705, 420],
  [718, 338],
  [732, 392],
  [745, 352],
  [628, 418],
  [684, 432],
];

function BiasSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const bias = useMotionValue(1);
  useEffect(() => {
    if (reduced) return;
    const controls = animate(bias, [-2, 3, -2], {
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1.2,
    });
    return () => controls.stop();
  }, [bias, reduced]);

  const thumbX = useTransform(bias, biasToX);
  const fillW = useTransform(thumbX, (x) => x - 200);
  const label = useTransform(
    bias,
    (b) => `b = ${b >= 0 ? "+" : "−"}${Math.abs(b).toFixed(1)}`,
  );
  const fire = useTransform(bias, [-1.15, -0.85], [0, 1]);
  // Decision boundary moves left as bias grows, so more points fall in the "active" zone.
  const boundaryX = useTransform(bias, [-2, 3], [745, 605]);
  const zoneW = useTransform(boundaryX, (x) => 765 - x);

  return (
    <g>
      <SlideTitle>
        {en ? "Bias: The Fine Tuner" : "Sesgo (Bias): El Ajuste Fino"}
      </SlideTitle>

      <Card x={100} y={76} w={600} h={56} r={12} delay={0.2} fill={tone(8)}>
        <text
          x="400"
          y="111"
          textAnchor="middle"
          fill={INK.text}
          fontSize="19"
          fontFamily="monospace"
        >
          y = f( x₁·w₁ + x₂·w₂ + x₃·w₃ +{" "}
          <tspan fill={tone(72)} fontWeight="800">
            b
          </tspan>{" "}
          )
        </text>
      </Card>

      <FadeText
        x="400"
        y="170"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="14"
        delay={0.5}
      >
        {en
          ? "Think of bias as a threshold slider"
          : "Piensa en el sesgo como un control de umbral"}
      </FadeText>

      {/* Slider */}
      <Reveal delay={0.7}>
        <rect
          x="200"
          y="216"
          width="400"
          height="10"
          rx="5"
          fill={INK.panelHi}
        />
        <m.rect
          x="200"
          y="216"
          height="10"
          rx="5"
          fill={`url(#${ids.grad})`}
          width={fillW}
        />
        <line
          x1={biasToX(-1)}
          y1="208"
          x2={biasToX(-1)}
          y2="234"
          stroke={INK.dim}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <m.circle
          cy="221"
          r="14"
          fill={tone(55)}
          stroke={tone(80)}
          strokeWidth="2"
          filter={`url(#${ids.glow})`}
          cx={thumbX}
        />
        <m.text
          y="198"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13"
          fontWeight="700"
          fontFamily="monospace"
          style={{ x: thumbX }}
        >
          {label}
        </m.text>
        <text x="200" y="254" fill={INK.muted} fontSize="12">
          {en ? "Hard to activate" : "Difícil de activar"}
        </text>
        <text x="600" y="254" textAnchor="end" fill={INK.muted} fontSize="12">
          {en ? "Easy to activate" : "Fácil de activar"}
        </text>
      </Reveal>

      {/* Neuron that lights up past the threshold */}
      <Reveal from="scale" spring delay={0.9}>
        <circle
          cx="690"
          cy="221"
          r="24"
          fill={tone(10)}
          stroke={tone(40)}
          strokeWidth="2"
        />
        <m.circle
          cx="690"
          cy="221"
          r="24"
          fill={tone(60)}
          filter={`url(#${ids.glowLg})`}
          style={{ opacity: fire }}
        />
        <text
          x="690"
          y="226"
          textAnchor="middle"
          fill={INK.text}
          fontSize="14"
          fontWeight="700"
        >
          Σ=1
        </text>
      </Reveal>

      {/* Examples */}
      {[
        {
          icon: BatteryLow,
          text: en
            ? "bias = -2 → neuron needs strong inputs"
            : "bias = -2 → neurona necesita entradas fuertes",
          color: INK.bad,
        },
        {
          icon: Zap,
          text: en
            ? "bias = +3 → neuron activates easily"
            : "bias = +3 → neurona se activa fácilmente",
          color: INK.good,
        },
        {
          icon: Crosshair,
          text: en
            ? "Bias shifts the decision boundary"
            : "bias desplaza la frontera de decisión",
          color: tone(65),
        },
      ].map((item, i) => (
        <g key={i}>
          <IconBadge
            icon={item.icon}
            x={120}
            y={322 + i * 52}
            size={34}
            color={item.color}
            delay={1.1 + i * 0.2}
            ripple={false}
          />
          <FadeText
            x="150"
            y={327 + i * 52}
            fill={INK.body}
            fontSize="14"
            delay={1.2 + i * 0.2}
          >
            {item.text}
          </FadeText>
        </g>
      ))}

      {/* Mini decision-boundary plot */}
      <Card
        x={585}
        y={300}
        w={180}
        h={150}
        r={12}
        delay={1.3}
        stroke={INK.stroke}
      >
        <m.rect
          y="301"
          height="148"
          fill={INK.good}
          fillOpacity="0.14"
          x={boundaryX}
          width={zoneW}
        />
        {PLOT_POINTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={INK.body} />
        ))}
        <m.line
          y1="304"
          y2="446"
          stroke={tone(70)}
          strokeWidth="2.5"
          strokeDasharray="5 4"
          style={{ x: boundaryX }}
          x1="0"
          x2="0"
        />
      </Card>
    </g>
  );
}

/* ───────────── 3. Activation functions with a live point on each curve ───────────── */

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
const SIGMOID_PATH = Array.from({ length: 61 }, (_, i) => {
  const x = -6 + (12 * i) / 60;
  return `${i ? "L" : "M"}${(570 + x * 20).toFixed(1)},${(255 - sigmoid(x) * 110).toFixed(1)}`;
}).join(" ");

function ActivationSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const t = useMotionValue(0.5); // −1…1, mapped to each function's input range
  useEffect(() => {
    if (reduced) return;
    const controls = animate(t, [-1, 1], {
      duration: 4,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
      delay: 1.4,
    });
    return () => controls.stop();
  }, [t, reduced]);

  const reluX = useTransform(t, (v) => v * 3);
  const reluCx = useTransform(reluX, (x) => 230 + x * 40);
  const reluCy = useTransform(reluX, (x) => 255 - Math.max(0, x) * 40);
  const reluLabel = useTransform(
    reluX,
    (x) => `x=${x.toFixed(1)} → ${Math.max(0, x).toFixed(1)}`,
  );

  const sigX = useTransform(t, (v) => v * 6);
  const sigCx = useTransform(sigX, (x) => 570 + x * 20);
  const sigCy = useTransform(sigX, (x) => 255 - sigmoid(x) * 110);
  const sigLabel = useTransform(
    sigX,
    (x) => `x=${x.toFixed(1)} → ${sigmoid(x).toFixed(2)}`,
  );

  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "They decide if the neuron 'fires' or not"
            : "Deciden si la neurona se 'enciende' o no"
        }
      >
        {en ? "Activation Functions" : "Funciones de Activación"}
      </SlideTitle>

      {/* ReLU */}
      <Card
        x={80}
        y={104}
        w={300}
        h={196}
        r={12}
        delay={0.2}
        stroke={INK.stroke}
      >
        <text
          x="230"
          y="128"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="15"
          fontWeight="700"
        >
          ReLU
        </text>
        <line x1="110" y1="255" x2="350" y2="255" stroke={INK.stroke} />
        <line x1="230" y1="140" x2="230" y2="272" stroke={INK.stroke} />
        <text x="170" y="248" fill={INK.muted} fontSize="12">
          0
        </text>
        {/* Above-left of the rising line (y = 485 - x), clear of it and of the card edge */}
        <text x="290" y="182" textAnchor="end" fill={INK.good} fontSize="12">
          {en ? "Active" : "Activa"}
        </text>
      </Card>
      <DrawPath
        d="M110,255 L230,255"
        stroke={INK.bad}
        strokeWidth="3"
        delay={0.6}
        duration={0.6}
      />
      <DrawPath
        d="M230,255 L350,135"
        stroke={INK.good}
        strokeWidth="3"
        delay={1.1}
        duration={0.6}
        filter={`url(#${ids.glow})`}
      />
      <m.circle
        r="7"
        fill={INK.text}
        stroke={tone(60)}
        strokeWidth="3"
        cx={reluCx}
        cy={reluCy}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      />
      <m.text
        x="230"
        y="290"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13"
        fontFamily="monospace"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        {reluLabel}
      </m.text>

      {/* Sigmoid */}
      <Card
        x={420}
        y={104}
        w={300}
        h={196}
        r={12}
        delay={0.4}
        stroke={INK.stroke}
      >
        <text
          x="570"
          y="128"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="15"
          fontWeight="700"
        >
          Sigmoid
        </text>
        <line x1="450" y1="255" x2="690" y2="255" stroke={INK.stroke} />
        <line x1="570" y1="140" x2="570" y2="272" stroke={INK.stroke} />
        <line
          x1="450"
          y1="145"
          x2="690"
          y2="145"
          stroke={INK.dim}
          strokeDasharray="3 4"
        />
        <text x="456" y="248" fill={INK.muted} fontSize="12">
          0
        </text>
        <text x="696" y="149" fill={tone(70)} fontSize="12">
          1
        </text>
      </Card>
      <DrawPath
        d={SIGMOID_PATH}
        stroke={tone(65)}
        strokeWidth="3"
        delay={0.9}
        duration={1.1}
        filter={`url(#${ids.glow})`}
      />
      <m.circle
        r="7"
        fill={INK.text}
        stroke={tone(60)}
        strokeWidth="3"
        cx={sigCx}
        cy={sigCy}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      />
      <m.text
        x="570"
        y="290"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13"
        fontFamily="monospace"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        {sigLabel}
      </m.text>

      <ConceptList
        x={130}
        y={338}
        dy={42}
        fontSize={14}
        badge={30}
        delay={1.6}
        items={[
          {
            icon: Zap,
            text: en
              ? "ReLU: most popular, fast (if x>0 → x, else 0)"
              : "ReLU: la más popular, rápida (si x>0 → x, sino 0)",
          },
          {
            icon: BarChart3,
            text: en
              ? "Sigmoid: outputs 0-1, good for probabilities"
              : "Sigmoid: salida 0-1, buena para probabilidades",
          },
          {
            icon: Crosshair,
            text: en
              ? "Without activation, network = just linear math"
              : "Sin activación, la red = solo matemática lineal",
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. A complete neuron computing a decision ───────────── */

const PURCHASE_INPUTS = [
  {
    y: 140,
    es: "Precio: 8/10",
    en: "Price: 8/10",
    w: 0.5,
    edge: "M210,140 Q300,140 366,208",
  },
  {
    y: 220,
    es: "Reseñas: 9/10",
    en: "Reviews: 9/10",
    w: 0.8,
    edge: "M210,220 L364,220",
  },
  {
    y: 300,
    es: "Envío: 3/10",
    en: "Shipping: 3/10",
    w: 0.2,
    edge: "M210,300 Q300,300 366,232",
  },
];

function NeuronInActionSlide() {
  const { en, tone, ids } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Example: Should I buy this product?"
            : "Ejemplo: ¿Debo comprar este producto?"
        }
      >
        {en ? "A Complete Neuron in Action" : "Una Neurona Completa en Acción"}
      </SlideTitle>

      {PURCHASE_INPUTS.map((inp, i) => (
        <g key={inp.es}>
          <DrawPath
            d={inp.edge}
            stroke={tone(50)}
            strokeWidth={inp.w * 7}
            strokeOpacity={0.55}
            delay={0.5 + i * 0.2}
            duration={0.7}
          />
          <FlowDots
            path={inp.edge}
            count={2}
            dur={1.6}
            r={2 + inp.w * 3}
            color={tone(80)}
            delay={1.2 + i * 0.25}
          />
          <Card
            x={40}
            y={inp.y - 18}
            w={170}
            h={36}
            r={9}
            delay={0.2 + i * 0.2}
            stroke={INK.stroke}
          >
            <text
              x="125"
              y={inp.y + 5}
              textAnchor="middle"
              fill={INK.text}
              fontSize="13"
            >
              {en ? inp.en : inp.es}
            </text>
          </Card>
          <FadeText
            x="290"
            y={inp.y - (i === 1 ? 10 : 14)}
            textAnchor="middle"
            fill={tone(75)}
            fontSize="13"
            fontWeight="700"
            delay={0.8 + i * 0.2}
          >
            ×{inp.w}
          </FadeText>
        </g>
      ))}

      <Neuron x={400} y={220} r={36} delay={0.9}>
        <text
          x="400"
          y="226"
          textAnchor="middle"
          fill={tone(80)}
          fontSize="15"
          fontWeight="800"
        >
          Σ+b
        </text>
      </Neuron>

      {/* Calculation, line by line */}
      <Card x={480} y={124} w={290} h={196} r={12} delay={1} fill={tone(7)}>
        <text
          x="625"
          y="150"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="13"
          fontWeight="700"
        >
          {en ? "Calculation" : "Cálculo"}
        </text>
      </Card>
      {["0.8×0.5 = 0.40", "0.9×0.8 = 0.72", "0.3×0.2 = 0.06"].map((line, i) => (
        <FadeText
          key={line}
          x="625"
          y={180 + i * 24}
          textAnchor="middle"
          fill={INK.body}
          fontSize="13"
          fontFamily="monospace"
          delay={1.5 + i * 0.4}
        >
          {line}
        </FadeText>
      ))}
      <DrawLine
        x1={510}
        y1={254}
        x2={740}
        y2={254}
        stroke={INK.stroke}
        delay={2.7}
        duration={0.4}
      />
      <CountUp
        x="625"
        y="278"
        textAnchor="middle"
        fill={INK.good}
        fontSize="15"
        fontFamily="monospace"
        fontWeight="700"
        prefix="Σ = "
        to={1.18}
        decimals={2}
        delay={2.8}
        duration={0.9}
      />
      <FadeText
        x="625"
        y="304"
        textAnchor="middle"
        fill={INK.good}
        fontSize="15"
        fontFamily="monospace"
        fontWeight="700"
        delay={3.4}
      >
        +b(0.1) = 1.28
      </FadeText>

      {/* Output decision */}
      <DrawPath
        d="M400,256 L400,368"
        stroke={INK.good}
        strokeWidth="3"
        delay={3.6}
        duration={0.5}
      />
      <FlowDots
        path="M400,256 L400,368"
        count={2}
        dur={1}
        r={4}
        color={INK.good}
        delay={3.9}
      />
      <Reveal from="scale" spring delay={4}>
        <rect
          x="235"
          y="370"
          width="330"
          height="54"
          rx="14"
          fill="hsl(140,60%,9%)"
          stroke={INK.good}
          strokeWidth="2"
          filter={`url(#${ids.glow})`}
        />
        <text
          x="400"
          y="403"
          textAnchor="middle"
          fill="hsl(140,70%,68%)"
          fontSize="16"
          fontWeight="800"
        >
          {en
            ? "ReLU(1.28) = 1.28 → BUY! ✓"
            : "ReLU(1.28) = 1.28 → ¡COMPRAR! ✓"}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 5. Layers of neurons with signal waves ───────────── */

const LAYERS = [
  { x: 150, es: "Entrada", en: "Input", nodes: 3, color: "hsl(200,70%,55%)" },
  {
    x: 320,
    es: "Oculta 1",
    en: "Hidden 1",
    nodes: 5,
    color: "hsl(262,72%,62%)",
  },
  {
    x: 490,
    es: "Oculta 2",
    en: "Hidden 2",
    nodes: 4,
    color: "hsl(285,65%,62%)",
  },
  { x: 650, es: "Salida", en: "Output", nodes: 2, color: "hsl(140,65%,52%)" },
];
const nodeY = (n: number, i: number) => 252 + (i - (n - 1) / 2) * 50;
const WAVE = 2.4; // seconds for a signal to cross one layer
const WAVE_START = 1.6;

function NetworkSlide() {
  const { en, reduced } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Real neural networks have layers of neurons"
            : "Las redes neuronales reales tienen capas de neuronas"
        }
      >
        {en ? "From One Neuron to Millions" : "De Una Neurona a Millones"}
      </SlideTitle>

      {/* Zoom out as the network appears */}
      <m.g
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {LAYERS.slice(0, -1).map((layer, li) => {
          const next = LAYERS[li + 1];
          return Array.from({ length: layer.nodes }).flatMap((_, a) =>
            Array.from({ length: next.nodes }).map((__, b) => {
              const path = `M${layer.x + 15},${nodeY(layer.nodes, a)} L${next.x - 15},${nodeY(next.nodes, b)}`;
              return (
                <g key={`${li}-${a}-${b}`}>
                  <DrawPath
                    d={path}
                    stroke={layer.color}
                    strokeOpacity={0.22}
                    strokeWidth="1"
                    delay={0.4 + li * 0.25}
                    duration={0.6}
                  />
                  <FlowDots
                    path={path}
                    count={1}
                    dur={WAVE}
                    r={2.4}
                    color={layer.color}
                    glow={false}
                    delay={WAVE_START + li * (WAVE / 3)}
                  />
                </g>
              );
            }),
          );
        })}
        {LAYERS.map((layer, li) => (
          <g key={layer.es}>
            <FadeText
              x={layer.x}
              y="124"
              textAnchor="middle"
              fill={layer.color}
              fontSize="13"
              fontWeight="700"
              delay={0.3 + li * 0.2}
            >
              {en ? layer.en : layer.es}
            </FadeText>
            {Array.from({ length: layer.nodes }).map((_, ni) => (
              <Reveal
                key={ni}
                from="scale"
                spring
                delay={0.3 + li * 0.2 + ni * 0.05}
              >
                <circle
                  cx={layer.x}
                  cy={nodeY(layer.nodes, ni)}
                  r="15"
                  fill={INK.panel}
                  stroke={layer.color}
                  strokeWidth="2"
                />
                {/* Lights up as the signal wave reaches this layer */}
                <m.circle
                  cx={layer.x}
                  cy={nodeY(layer.nodes, ni)}
                  r="8"
                  fill={layer.color}
                  initial={{ opacity: 0.2 }}
                  animate={
                    reduced ? { opacity: 0.6 } : { opacity: [0.2, 0.95, 0.2] }
                  }
                  transition={{
                    duration: WAVE,
                    delay: WAVE_START + li * (WAVE / 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </Reveal>
            ))}
          </g>
        ))}
      </m.g>

      {/* Scale */}
      <IconBadge
        icon={Calculator}
        x={130}
        y={416}
        size={32}
        delay={2}
        ripple={false}
      />
      <FadeText x="158" y="421" fill={INK.body} fontSize="14" delay={2.1}>
        GPT-3:{" "}
        <CountUp
          inline
          to={175}
          delay={2.2}
          duration={1.4}
          fontWeight="800"
          fill={INK.text}
        />
        {en
          ? " billion parameters (weights+biases)"
          : " mil millones de parámetros (pesos+sesgos)"}
      </FadeText>
      <IconBadge
        icon={Brain}
        x={130}
        y={458}
        size={32}
        delay={2.4}
        ripple={false}
      />
      <FadeText x="158" y="463" fill={INK.body} fontSize="14" delay={2.5}>
        {en ? "Human brain: ~" : "Cerebro humano: ~"}
        <CountUp
          inline
          to={86}
          delay={2.6}
          duration={1.4}
          fontWeight="800"
          fill={INK.text}
        />
        {en
          ? " billion neurons, 100T synapses"
          : " mil millones de neuronas, ~100 billones de sinapsis"}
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
        x={90}
        y={78}
        w={620}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={150}
        y={114}
        dy={46}
        delay={0.4}
        items={[
          {
            icon: CircleDot,
            text: en
              ? "Node: receives data, processes it, sends result"
              : "Nodo: recibe datos, los procesa y envía resultado",
          },
          {
            icon: Scale,
            text: en
              ? "Weight: how important each input is (learned)"
              : "Peso: qué tan importante es cada entrada (se aprende)",
          },
          {
            icon: SlidersHorizontal,
            text: en
              ? "Bias: fine-tuning that controls activation threshold"
              : "Sesgo: ajuste fino que controla el umbral de activación",
          },
          {
            icon: Zap,
            text: en
              ? "Activation: non-linear function (ReLU, Sigmoid...)"
              : "Activación: función no lineal (ReLU, Sigmoid...)",
          },
          {
            icon: Sigma,
            text: en
              ? "Formula: y = f(Σ(xᵢ·wᵢ) + b)"
              : "Fórmula: y = f(Σ(xᵢ·wᵢ) + b)",
          },
          {
            icon: Layers,
            text: en
              ? "Layers of neurons = deep neural network"
              : "Capas de neuronas = red neuronal profunda",
          },
          {
            icon: Brain,
            text: en
              ? "Billions of these = GPT, DALL-E, AlphaFold..."
              : "Miles de millones = GPT, DALL-E, AlphaFold...",
          },
        ]}
      />
      <CompleteCTA />
    </g>
  );
}
