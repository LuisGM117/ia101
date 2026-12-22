import { m } from "./kit/motion";
import {
  Brain,
  Camera,
  Flame,
  Gamepad2,
  Image,
  Lightbulb,
  RefreshCw,
  Ruler,
  Trophy,
  VenetianMask,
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
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  useDeck,
} from "./kit";

const GREEN = "hsl(150,60%,52%)";
const GRAY = "hsl(0,0%,55%)";
const GOLD = "hsl(48,85%,58%)";
const BLUE = "hsl(200,75%,58%)";
const PURPLE = "hsl(280,60%,64%)";
const ORANGE = "hsl(30,85%,58%)";
const RED = "hsl(0,60%,60%)";

export function LearnAlexNet() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="AlexNet (2012)"
      subtitle={
        en
          ? "The model that ignited the Deep Learning revolution"
          : "El modelo que encendió la revolución del Deep Learning"
      }
      hue={150}
      sat={60}
      slides={[
        ImageNetSlide,
        ArchitectureSlide,
        InnovationsSlide,
        SecretSlide,
        DominoSlide,
        BeforeAfterSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. ImageNet 2012: the error rate collapses ───────────── */

function ImageNetSlide() {
  const { en, tone, ids } = useDeck();
  const bars = en
    ? [
        { x: 160, pct: 26.2, l: ["Traditional", "Methods"], ours: false },
        { x: 300, pct: 25.8, l: ["Best 2011", "(XRCE)"], ours: false },
        { x: 440, pct: 15.3, l: ["AlexNet", "2012"], ours: true },
        { x: 570, pct: 6.7, l: ["GoogLeNet", "2014"], ours: false },
        { x: 680, pct: 3.6, l: ["ResNet", "2015"], ours: false },
      ]
    : [
        { x: 160, pct: 26.2, l: ["Métodos", "Tradicionales"], ours: false },
        { x: 300, pct: 25.8, l: ["Mejor 2011", "(XRCE)"], ours: false },
        { x: 440, pct: 15.3, l: ["AlexNet", "2012"], ours: true },
        { x: 570, pct: 6.7, l: ["GoogLeNet", "2014"], ours: false },
        { x: 680, pct: 3.6, l: ["ResNet", "2015"], ours: false },
      ];
  const base = 380;
  const scale = 7.6; // px per % point
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Annual competition: classify 1.2M images into 1,000 categories"
            : "Competencia anual: clasificar 1.2M imágenes en 1,000 categorías"
        }
      >
        {en
          ? "ImageNet 2012: The Turning Point"
          : "ImageNet 2012: El Punto de Inflexión"}
      </SlideTitle>
      <FadeText
        x="400"
        y="110"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.2}
      >
        {en
          ? "Top-5 Error Rate % (lower = better)"
          : "Tasa de error Top-5 % (menor = mejor)"}
      </FadeText>
      <DrawLine
        x1={100}
        y1={base}
        x2={730}
        y2={base}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {bars.map((b, i) => {
        const h = b.pct * scale;
        const old = i < 2;
        const d = 0.4 + i * 0.35;
        const fill = old ? "hsl(0,0%,32%)" : tone(b.ours ? 50 : 38);
        // AlexNet starts at last year's level, then plunges
        const startH = b.ours ? 25.8 * scale : 0;
        return (
          <g key={b.x}>
            <m.rect
              x={b.x - 38}
              width="76"
              rx="8"
              fill={fill}
              filter={b.ours ? `url(#${ids.glow})` : undefined}
              initial={{ height: 0, y: base }}
              animate={
                b.ours
                  ? {
                      height: [0, startH, startH, h],
                      y: [base, base - startH, base - startH, base - h],
                    }
                  : { height: h, y: base - h }
              }
              transition={
                b.ours
                  ? {
                      duration: 2,
                      delay: d,
                      times: [0, 0.3, 0.55, 1],
                      ease: "easeInOut",
                    }
                  : { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] }
              }
            />
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: b.ours ? d + 1.1 : d + 0.2 }}
            >
              <CountUp
                x={b.x}
                y={base - h - 12}
                textAnchor="middle"
                fill={old ? GRAY : tone(70)}
                fontSize={b.ours ? 18 : 15}
                fontWeight="900"
                from={b.ours ? 25.8 : 0}
                to={b.pct}
                decimals={1}
                suffix="%"
                delay={b.ours ? d + 1.1 : d}
                duration={b.ours ? 0.9 : 0.7}
              />
            </m.g>
            {b.l.map((line, li) => (
              <FadeText
                key={line}
                x={b.x}
                y={base + 22 + li * 16}
                textAnchor="middle"
                fill={b.ours ? tone(70) : INK.muted}
                fontSize="12.5"
                fontWeight={b.ours ? 800 : 400}
                delay={d}
              >
                {line}
              </FadeText>
            ))}
          </g>
        );
      })}
      <Reveal from="scale" spring delay={2.6}>
        <Pulse scale={1.15} duration={1.4}>
          <Trophy
            x={427}
            y={base - 15.3 * scale - 62}
            width={26}
            height={26}
            color={GOLD}
          />
        </Pulse>
      </Reveal>
      <FadeText
        x="400"
        y="466"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "AlexNet reduced error by 41% — a massive shock"
          : "AlexNet redujo el error un 41% — un shock masivo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Architecture: a signal flows through 8 layers ───────────── */

function ArchitectureSlide() {
  const { en, tone } = useDeck();
  const layers = [
    { x: 80, w: 70, h: 180, l: ["Input", "224×224"], color: BLUE },
    {
      x: 165,
      w: 55,
      h: 160,
      l: ["Conv1", en ? "96 filters" : "96 filtros"],
      color: tone(40),
    },
    { x: 235, w: 45, h: 140, l: ["Conv2", "256"], color: tone(44) },
    { x: 295, w: 40, h: 120, l: ["Conv3", "384"], color: tone(48) },
    { x: 350, w: 38, h: 110, l: ["Conv4", "384"], color: tone(52) },
    { x: 403, w: 35, h: 100, l: ["Conv5", "256"], color: tone(56) },
    { x: 460, w: 60, h: 80, l: ["FC", "4096"], color: ORANGE },
    { x: 535, w: 60, h: 70, l: ["FC", "4096"], color: ORANGE },
    { x: 615, w: 70, h: 55, l: ["Output", "1000"], color: RED },
  ];
  const cy = 236;
  const depth = 12;
  const signal = `M60,${cy} ${layers.map((l) => `L${l.x + l.w / 2},${cy}`).join(" ")} L720,${cy}`;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "8-layer deep convolutional neural network"
            : "Red neuronal convolucional profunda de 8 capas"
        }
      >
        {en ? "AlexNet Architecture" : "Arquitectura de AlexNet"}
      </SlideTitle>
      {layers.map((ly, i) => {
        const d = 0.2 + i * 0.15;
        const top = cy - ly.h / 2;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, scaleY: 0.2 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 18,
                delay: d,
              }}
            >
              {/* 3D slab: top and side faces, then the front */}
              <path
                d={`M${ly.x},${top} l${depth},${-depth} h${ly.w} l${-depth},${depth} z`}
                fill={ly.color}
                fillOpacity="0.55"
              />
              <path
                d={`M${ly.x + ly.w},${top} l${depth},${-depth} v${ly.h} l${-depth},${depth} z`}
                fill={ly.color}
                fillOpacity="0.35"
              />
              <rect
                x={ly.x}
                y={top}
                width={ly.w}
                height={ly.h}
                rx="3"
                fill={ly.color}
                fillOpacity="0.8"
                stroke={INK.text}
                strokeOpacity="0.15"
              />
            </m.g>
            <FadeText
              x={ly.x + ly.w / 2}
              y="350"
              textAnchor="middle"
              fill={INK.text}
              fontSize="12"
              fontWeight="700"
              delay={d + 0.2}
            >
              {ly.l[0]}
            </FadeText>
            <FadeText
              x={ly.x + ly.w / 2}
              y="366"
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.25}
            >
              {ly.l[1]}
            </FadeText>
          </g>
        );
      })}
      <Reveal from="left" delay={0.2}>
        <Image x={30} y={cy - 14} width={28} height={28} color={BLUE} />
      </Reveal>
      <FlowDots
        path={signal}
        count={3}
        dur={3}
        r={5}
        color={INK.text}
        delay={1.8}
      />
      <FlowDots
        path={signal}
        count={2}
        dur={3}
        r={9}
        color={tone(60, 0.35)}
        delay={1.8}
      />

      {/* Group braces */}
      <DrawPath
        d="M165,388 v8 h273 v-8"
        stroke={GREEN}
        strokeWidth="2"
        delay={1.8}
        duration={0.6}
      />
      <FadeText
        x="301"
        y="418"
        textAnchor="middle"
        fill={GREEN}
        fontSize="13"
        fontWeight="700"
        delay={2.1}
      >
        {en ? "5 Convolutional layers" : "5 Capas convolucionales"}
      </FadeText>
      <DrawPath
        d="M460,388 v8 h225 v-8"
        stroke={ORANGE}
        strokeWidth="2"
        delay={2}
        duration={0.6}
      />
      <FadeText
        x="572"
        y="418"
        textAnchor="middle"
        fill={ORANGE}
        fontSize="13"
        fontWeight="700"
        delay={2.3}
      >
        {en ? "3 Fully connected" : "3 Completamente conectadas"}
      </FadeText>
      <FadeText
        x="400"
        y="460"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2.6}
      >
        <CountUp
          inline
          to={60}
          delay={2.7}
          duration={1.4}
          fill={tone(70)}
          fontWeight="900"
        />
        {en
          ? " million trainable parameters"
          : " millones de parámetros entrenables"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Key innovations, each with a tiny live demo ───────────── */

function ReluDemo({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g>
      <line x1={x} y1={y + 14} x2={x + 70} y2={y + 14} stroke={INK.stroke} />
      <DrawPath
        d={`M${x},${y + 14} L${x + 35},${y + 14} L${x + 70},${y - 16}`}
        stroke={GOLD}
        strokeWidth="2.5"
        delay={delay}
        duration={0.7}
      />
      <FlowDots
        path={`M${x},${y + 14} L${x + 35},${y + 14} L${x + 70},${y - 16}`}
        count={1}
        dur={1.6}
        r={3}
        color={INK.text}
        delay={delay + 0.7}
      />
    </g>
  );
}

function GpuDemo({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g>
      {[0, 1].map((i) => (
        <Reveal key={i} from="scale" delay={delay + i * 0.1}>
          <rect
            x={x + i * 42}
            y={y - 12}
            width="30"
            height="24"
            rx="4"
            fill={INK.panelHi}
            stroke={GREEN}
            strokeWidth="1.5"
          />
        </Reveal>
      ))}
      <FlowDots
        path={`M${x + 30},${y - 4} L${x + 42},${y - 4}`}
        count={1}
        dur={0.6}
        r={2.5}
        color={GREEN}
        delay={delay + 0.4}
      />
      <FlowDots
        path={`M${x + 42},${y + 4} L${x + 30},${y + 4}`}
        count={1}
        dur={0.6}
        r={2.5}
        color={GREEN}
        delay={delay + 0.7}
      />
    </g>
  );
}

function DropoutDemo({ x, y, delay }: { x: number; y: number; delay: number }) {
  const { reduced } = useDeck();
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <m.circle
          key={i}
          cx={x + 8 + i * 18}
          cy={y}
          r="6"
          fill={BLUE}
          initial={{ opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { opacity: [1, 1, 0.15, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: delay + ((i * 0.7) % 1.6),
            times: [0, 0.4, 0.6, 1],
          }}
        />
      ))}
    </g>
  );
}

function AugmentDemo({ x, y, delay }: { x: number; y: number; delay: number }) {
  const { reduced } = useDeck();
  return (
    <Reveal from="scale" delay={delay}>
      <m.g
        animate={
          reduced
            ? undefined
            : { scaleX: [1, -1, -1, 1], rotate: [0, 0, 12, 0] }
        }
        transition={{ duration: 3, repeat: Infinity, delay: delay + 0.4 }}
      >
        <rect
          x={x + 20}
          y={y - 14}
          width="30"
          height="28"
          rx="4"
          fill={INK.panelHi}
          stroke={PURPLE}
          strokeWidth="1.5"
        />
        <path
          d={`M${x + 24},${y + 10} L${x + 32},${y} L${x + 38},${y + 6} L${x + 42},${y + 2} L${x + 47},${y + 10} Z`}
          fill={PURPLE}
        />
        <circle cx={x + 42} cy={y - 7} r="3" fill={GOLD} />
      </m.g>
    </Reveal>
  );
}

function LrnDemo({ x, y, delay }: { x: number; y: number; delay: number }) {
  const { reduced } = useDeck();
  const hs = [26, 10, 20, 6];
  return (
    <g>
      {hs.map((h, i) => (
        <m.rect
          key={i}
          x={x + 6 + i * 16}
          width="10"
          rx="2"
          fill={ORANGE}
          initial={{ height: 0, y: y + 14 }}
          animate={
            reduced
              ? { height: 16, y: y - 2 }
              : {
                  height: [h, 16, 16, h],
                  y: [y + 14 - h, y - 2, y - 2, y + 14 - h],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: delay + 0.2,
            times: [0, 0.35, 0.7, 1],
          }}
        />
      ))}
    </g>
  );
}

function InnovationsSlide() {
  const { en, tone } = useDeck();
  const items = en
    ? [
        {
          icon: Zap,
          title: "ReLU Activation",
          desc: "6x faster training than tanh — eased vanishing gradients",
          color: GOLD,
          demo: ReluDemo,
        },
        {
          icon: Gamepad2,
          title: "GPU Training (2× GTX 580)",
          desc: "Parallelized across 2 GPUs — trained in 5-6 days",
          color: GREEN,
          demo: GpuDemo,
        },
        {
          icon: VenetianMask,
          title: "Dropout (50%)",
          desc: "Randomly disables neurons — prevents overfitting",
          color: BLUE,
          demo: DropoutDemo,
        },
        {
          icon: RefreshCw,
          title: "Data Augmentation",
          desc: "Flip, crop, color-shift images — 2048x more training data",
          color: PURPLE,
          demo: AugmentDemo,
        },
        {
          icon: Ruler,
          title: "Local Response Normalization",
          desc: "Normalizes neuron outputs — improves generalization",
          color: ORANGE,
          demo: LrnDemo,
        },
      ]
    : [
        {
          icon: Zap,
          title: "Activación ReLU",
          desc: "6x más rápido que tanh — mitigó el gradiente desvanecido",
          color: GOLD,
          demo: ReluDemo,
        },
        {
          icon: Gamepad2,
          title: "Entrenamiento GPU (2× GTX 580)",
          desc: "Paralelizado en 2 GPUs — entrenó en 5-6 días",
          color: GREEN,
          demo: GpuDemo,
        },
        {
          icon: VenetianMask,
          title: "Dropout (50%)",
          desc: "Desactiva neuronas aleatoriamente — previene sobreajuste",
          color: BLUE,
          demo: DropoutDemo,
        },
        {
          icon: RefreshCw,
          title: "Data Augmentation",
          desc: "Voltear, recortar, cambiar color — 2048x más datos",
          color: PURPLE,
          demo: AugmentDemo,
        },
        {
          icon: Ruler,
          title: "Local Response Normalization",
          desc: "Normaliza salidas neuronales — mejora generalización",
          color: ORANGE,
          demo: LrnDemo,
        },
      ];
  return (
    <g>
      <SlideTitle>{en ? "Key Innovations" : "Innovaciones Clave"}</SlideTitle>
      {items.map((it, i) => {
        const y = 80 + i * 68;
        const d = 0.2 + i * 0.25;
        const Demo = it.demo;
        return (
          <g key={it.title}>
            <Card
              x={60}
              y={y}
              w={680}
              h={58}
              r={12}
              delay={d}
              stroke={it.color}
            >
              <text
                x="140"
                y={y + 25}
                fill={it.color}
                fontSize="15"
                fontWeight="800"
              >
                {it.title}
              </text>
              <text x="140" y={y + 45} fill={INK.body} fontSize="12.5">
                {it.desc}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={100}
              y={y + 29}
              size={36}
              color={it.color}
              delay={d + 0.2}
              ripple={false}
            />
            <Demo x={634} y={y + 29} delay={d + 0.5} />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="438"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.8}
      >
        {en
          ? "These techniques are still used in modern AI"
          : "Estas técnicas aún se usan en la IA moderna"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. The secret: GPUs + data + depth ───────────── */

function SecretSlide() {
  const { en, ids, reduced } = useDeck();
  const pillars = en
    ? [
        {
          x: 160,
          icon: Gamepad2,
          title: "GPUs",
          items: [
            "NVIDIA GTX 580",
            "3GB VRAM each",
            "Far faster than CPU",
            "Parallel matrix",
          ],
          color: GREEN,
        },
        {
          x: 400,
          icon: Camera,
          title: "Big Data",
          items: [
            "ImageNet: 1.2M images",
            "1,000 categories",
            "Hand-labeled",
            "Data augmentation 2048x",
          ],
          color: BLUE,
        },
        {
          x: 640,
          icon: Brain,
          title: "Deep Network",
          items: [
            "8 layers (5 conv + 3 FC)",
            "60M parameters",
            "650K neurons",
            "ReLU + Dropout",
          ],
          color: PURPLE,
        },
      ]
    : [
        {
          x: 160,
          icon: Gamepad2,
          title: "GPUs",
          items: [
            "NVIDIA GTX 580",
            "3GB VRAM c/u",
            "Mucho más rápido (vs CPU)",
            "Ops. matriciales",
          ],
          color: GREEN,
        },
        {
          x: 400,
          icon: Camera,
          title: "Big Data",
          items: [
            "ImageNet: 1.2M imágenes",
            "1,000 categorías",
            "Etiquetadas a mano",
            "Data augmentation 2048x",
          ],
          color: BLUE,
        },
        {
          x: 640,
          icon: Brain,
          title: "Red Profunda",
          items: [
            "8 capas (5 conv + 3 FC)",
            "60M parámetros",
            "650K neuronas",
            "ReLU + Dropout",
          ],
          color: PURPLE,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "The Secret: GPUs + Data + Depth"
          : "El Secreto: GPUs + Datos + Profundidad"}
      </SlideTitle>
      {pillars.map((p, i) => {
        const d = 0.2 + i * 0.35;
        const path = `M${p.x},338 C${p.x},372 400,360 400,384`;
        return (
          <g key={p.title}>
            <Card
              x={p.x - 104}
              y={82}
              w={208}
              h={256}
              r={16}
              delay={d}
              stroke={p.color}
            >
              <text
                x={p.x}
                y="172"
                textAnchor="middle"
                fill={p.color}
                fontSize="17"
                fontWeight="800"
              >
                {p.title}
              </text>
            </Card>
            <IconBadge
              icon={p.icon}
              x={p.x}
              y={128}
              size={46}
              color={p.color}
              delay={d + 0.2}
            />
            {p.items.map((t, j) => (
              <FadeText
                key={t}
                x={p.x}
                y={206 + j * 30}
                textAnchor="middle"
                fill={INK.body}
                fontSize="12.5"
                delay={d + 0.4 + j * 0.12}
              >
                {t}
              </FadeText>
            ))}
            <DrawPath
              d={path}
              stroke={p.color}
              strokeOpacity="0.7"
              strokeWidth="2"
              delay={1.8}
              duration={0.5}
            />
            <FlowDots
              path={path}
              count={2}
              dur={1.2}
              r={3}
              color={p.color}
              delay={2.3}
            />
          </g>
        );
      })}
      <Reveal from="scale" spring delay={2.3}>
        <m.g
          animate={
            reduced
              ? undefined
              : {
                  scaleY: [1, 1.15, 0.95, 1.1, 1],
                  opacity: [1, 0.85, 1, 0.9, 1],
                }
          }
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <Flame
            x={382}
            y={378}
            width={36}
            height={36}
            color={ORANGE}
            filter={`url(#${ids.glowLg})`}
          />
        </m.g>
      </Reveal>
      <FadeText
        x="400"
        y="446"
        textAnchor="middle"
        fill={GREEN}
        fontSize="16"
        fontWeight="800"
        delay={2.6}
      >
        {en
          ? "The perfect storm that launched modern AI"
          : "La tormenta perfecta que lanzó la IA moderna"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The domino effect ───────────── */

function DominoSlide() {
  const { en } = useDeck();
  const items = en
    ? [
        {
          year: "2012",
          title: "AlexNet wins ImageNet → Deep Learning era begins",
          hi: true,
        },
        {
          year: "2014",
          title: "GoogLeNet (6.7%) & VGGNet push deeper architectures",
          hi: false,
        },
        {
          year: "2015",
          title: "ResNet (3.6%) surpasses human performance (5.1%)",
          hi: true,
        },
        {
          year: "2017",
          title: "Transformers: 'Attention Is All You Need'",
          hi: true,
        },
        {
          year: "2018",
          title: "BERT revolutionizes NLP with pre-training",
          hi: false,
        },
        {
          year: "2020",
          title: "GPT-3 proves scaling works (175B params)",
          hi: true,
        },
        {
          year: "2022",
          title: "ChatGPT: AI reaches the general public",
          hi: true,
        },
        {
          year: "2024",
          title: "Multimodal AI: GPT-4o, Gemini 1.5, Sora",
          hi: false,
        },
      ]
    : [
        {
          year: "2012",
          title: "AlexNet gana ImageNet → comienza la era del Deep Learning",
          hi: true,
        },
        {
          year: "2014",
          title:
            "GoogLeNet (6.7%) y VGGNet empujan arquitecturas más profundas",
          hi: false,
        },
        {
          year: "2015",
          title: "ResNet (3.6%) supera el rendimiento humano (5.1%)",
          hi: true,
        },
        {
          year: "2017",
          title: "Transformers: 'Attention Is All You Need'",
          hi: true,
        },
        {
          year: "2018",
          title: "BERT revoluciona el NLP con pre-entrenamiento",
          hi: false,
        },
        {
          year: "2020",
          title: "GPT-3 demuestra que escalar funciona (175B params)",
          hi: true,
        },
        {
          year: "2022",
          title: "ChatGPT: la IA llega al público general",
          hi: true,
        },
        {
          year: "2024",
          title: "IA multimodal: GPT-4o, Gemini 1.5, Sora",
          hi: false,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "After AlexNet, the entire field shifted to Deep Learning"
            : "Después de AlexNet, todo el campo giró hacia el Deep Learning"
        }
      >
        {en ? "The Domino Effect" : "El Efecto Dominó"}
      </SlideTitle>
      <Timeline
        x={110}
        y={112}
        dy={47}
        stagger={0.22}
        titleSize={13.5}
        items={items.map((it) => ({
          year: it.year,
          title: it.title,
          color: it.hi ? GREEN : GRAY,
        }))}
      />
      <FlowDots
        path="M110,102 L110,451"
        count={2}
        dur={3.5}
        r={4}
        color={GREEN}
        delay={2.4}
      />
    </g>
  );
}

/* ───────────── 5. Before vs after AlexNet ───────────── */

function BeforeAfterSlide() {
  const { en, tone, ids } = useDeck();
  const rows = en
    ? [
        {
          before: "Hand-crafted features (SIFT, HOG)",
          after: "Features learned automatically",
        },
        { before: "SVMs, Random Forests", after: "Deep Neural Networks" },
        {
          before: "Small datasets (thousands)",
          after: "Millions/billions of examples",
        },
        { before: "CPU training (weeks)", after: "GPU training (days/hours)" },
        {
          before: "Marginal improvements yearly",
          after: "Exponential breakthroughs",
        },
        { before: "AI winter skepticism", after: "Billions in AI investment" },
      ]
    : [
        {
          before: "Features hechas a mano (SIFT, HOG)",
          after: "Features aprendidas automáticamente",
        },
        { before: "SVMs, Random Forests", after: "Redes Neuronales Profundas" },
        { before: "Datasets pequeños (miles)", after: "Millones de ejemplos" },
        {
          before: "Entrenamiento CPU (semanas)",
          after: "Entrenamiento GPU (días/horas)",
        },
        {
          before: "Mejoras marginales cada año",
          after: "Avances exponenciales",
        },
        {
          before: "Escepticismo (invierno IA)",
          after: "Billones invertidos en IA",
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "Before vs. After AlexNet" : "Antes vs. Después de AlexNet"}
      </SlideTitle>
      <Card
        x={50}
        y={80}
        w={330}
        h={340}
        r={16}
        delay={0.1}
        stroke={RED}
        fill="hsl(0,25%,7%)"
      >
        <text
          x="215"
          y="110"
          textAnchor="middle"
          fill={RED}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "Before (pre-2012)" : "Antes (pre-2012)"}
        </text>
      </Card>
      <Card
        x={420}
        y={80}
        w={330}
        h={340}
        r={16}
        delay={0.3}
        stroke={GREEN}
        fill="hsl(150,25%,7%)"
      >
        <text
          x="585"
          y="110"
          textAnchor="middle"
          fill={GREEN}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "After (post-2012)" : "Después (post-2012)"}
        </text>
      </Card>
      {/* The dividing line */}
      <DrawLine
        x1={400}
        y1={84}
        x2={400}
        y2={416}
        stroke={tone(60)}
        strokeWidth="3"
        delay={0.6}
        duration={0.8}
      />
      <Pulse scale={1.1} duration={2}>
        <circle
          cx="400"
          cy="250"
          r="6"
          fill={tone(70)}
          filter={`url(#${ids.glow})`}
        />
      </Pulse>
      {rows.map((r, i) => {
        const y = 150 + i * 44;
        const d = 0.8 + i * 0.3;
        return (
          <g key={r.before}>
            <FadeText x="72" y={y} fill={INK.muted} fontSize="12.5" delay={d}>
              {r.before}
            </FadeText>
            <FlowDots
              path={`M384,${y - 4} L416,${y - 4}`}
              count={1}
              dur={0.9}
              r={3}
              color={tone(70)}
              delay={d + 0.2}
            />
            <FadeText
              x="442"
              y={y}
              fill={INK.text}
              fontSize="12.5"
              fontWeight="600"
              delay={d + 0.35}
              from={0}
            >
              {r.after}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="456"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14.5"
        fontWeight="800"
        delay={2.8}
      >
        {en
          ? "AlexNet was the dividing line"
          : "AlexNet fue la línea divisoria"}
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
                  icon: Trophy,
                  text: "AlexNet crushed ImageNet 2012 (15.3% vs 26.2%)",
                  color: GOLD,
                },
                {
                  icon: Brain,
                  text: "8-layer CNN with 60M parameters",
                  color: PURPLE,
                },
                {
                  icon: Zap,
                  text: "Popularized ReLU, Dropout, Data Augmentation",
                  color: GOLD,
                },
                {
                  icon: Gamepad2,
                  text: "Proved GPUs were the key to deep learning",
                  color: GREEN,
                },
                {
                  icon: Flame,
                  text: "Launched the modern AI era (2012–today)",
                  color: ORANGE,
                },
                {
                  icon: Lightbulb,
                  text: "Without AlexNet, no ChatGPT, no DALL-E, no Sora",
                  color: BLUE,
                },
              ]
            : [
                {
                  icon: Trophy,
                  text: "AlexNet aplastó ImageNet 2012 (15.3% vs 26.2%)",
                  color: GOLD,
                },
                {
                  icon: Brain,
                  text: "CNN de 8 capas con 60M de parámetros",
                  color: PURPLE,
                },
                {
                  icon: Zap,
                  text: "Popularizó ReLU, Dropout, Data Augmentation",
                  color: GOLD,
                },
                {
                  icon: Gamepad2,
                  text: "Demostró que las GPUs eran clave para deep learning",
                  color: GREEN,
                },
                {
                  icon: Flame,
                  text: "Lanzó la era moderna de la IA (2012-hoy)",
                  color: ORANGE,
                },
                {
                  icon: Lightbulb,
                  text: "Sin AlexNet, no existirían ChatGPT, DALL-E ni Sora",
                  color: BLUE,
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
