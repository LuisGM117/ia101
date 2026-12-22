import { m } from "./kit/motion";
import {
  Car,
  Cat,
  Check,
  Eye,
  Factory,
  Glasses,
  Grid3x3,
  Hexagon,
  Hospital,
  Lightbulb,
  Palette,
  RefreshCw,
  Satellite,
  ScanEye,
  Shapes,
  Shield,
  Smartphone,
  Tag,
  TrendingDown,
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
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  useDeck,
} from "./kit";

const GREEN = "hsl(150,55%,55%)";
const GOLD = "hsl(42,85%,60%)";
const PURPLE = "hsl(280,55%,68%)";

/** Brightness of each pixel in the 8×8 "image" (a bright blob in the middle). */
const PIXELS = [
  45, 30, 25, 20, 20, 25, 30, 45, 30, 60, 70, 75, 75, 70, 60, 30, 25, 70, 85,
  90, 90, 85, 70, 25, 20, 75, 90, 95, 95, 90, 75, 20, 20, 75, 90, 95, 95, 90,
  75, 20, 25, 70, 85, 90, 90, 85, 70, 25, 30, 60, 70, 75, 75, 70, 60, 30, 45,
  30, 25, 20, 20, 25, 30, 45,
];

export function LearnVisionComputadora() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Computer Vision (CV)" : "Visión por Computadora (CV)"}
      subtitle={
        en
          ? "Giving eyes to AI — understanding the visual world"
          : "Darle ojos a la IA — entender el mundo visual"
      }
      hue={195}
      sat={70}
      slides={[
        SeeSlide,
        CnnSlide,
        TasksSlide,
        EvolutionSlide,
        AppsSlide,
        VersusSlide,
        SummarySlide,
      ]}
    />
  );
}

function Arrow({
  x1,
  x2,
  y,
  color,
  delay,
}: {
  x1: number;
  x2: number;
  y: number;
  color: string;
  delay: number;
}) {
  return (
    <g>
      <DrawLine
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke={color}
        strokeWidth="2.2"
        delay={delay}
        duration={0.4}
      />
      <m.path
        d={`M${x2 - 9},${y - 6} L${x2},${y} L${x2 - 9},${y + 6}`}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.35 }}
      />
      <FlowDots
        path={`M${x1},${y} L${x2 - 6},${y}`}
        count={2}
        dur={1.1}
        r={3}
        color={color}
        delay={delay + 0.4}
      />
    </g>
  );
}

/* ───────────── 0. How does AI see? Pixels → CNN → label ───────────── */

function SeeSlide() {
  const { en, tone, reduced } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Images are just grids of numbers — AI finds patterns in them"
            : "Las imágenes son solo cuadrículas de números — la IA encuentra patrones en ellas"
        }
      >
        {en ? "How Does AI See?" : "¿Cómo ve una IA?"}
      </SlideTitle>
      <Card
        x={70}
        y={104}
        w={208}
        h={208}
        r={10}
        delay={0.1}
        stroke={tone(30)}
      />
      {PIXELS.map((v, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        return (
          <m.rect
            key={i}
            x={78 + col * 24}
            y={112 + row * 24}
            width="20"
            height="20"
            rx="2"
            fill={`hsl(195,45%,${v}%)`}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 + (row + col) * 0.05 }}
          />
        );
      })}
      {/* A 3×3 filter sliding over the image, like a convolution */}
      <m.rect
        x={76}
        y={110}
        width="72"
        height="72"
        rx="4"
        fill={tone(60, 0.12)}
        stroke={tone(72)}
        strokeWidth="2.5"
        initial={{ opacity: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                x: [0, 60, 120, 120, 60, 0, 0, 60, 120],
                y: [0, 0, 0, 60, 60, 60, 120, 120, 120],
              }
        }
        transition={
          reduced
            ? { delay: 1.2 }
            : {
                opacity: { delay: 1.2 },
                x: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                },
              }
        }
      />
      <FadeText
        x="174"
        y="336"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13"
        fontWeight="800"
        delay={0.8}
      >
        {en ? "Image = Pixel Matrix" : "Imagen = Matriz de Píxeles"}
      </FadeText>

      <Arrow x1={290} x2={384} y={208} color={tone(55)} delay={1} />

      <Card
        x={392}
        y={136}
        w={170}
        h={144}
        r={16}
        delay={1.2}
        stroke={tone(45)}
        fill={tone(10)}
        glow
      >
        <text
          x="477"
          y="238"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="14"
          fontWeight="900"
        >
          CNN
        </text>
        <text
          x="477"
          y="260"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "Convolutional Net" : "Red Convolucional"}
        </text>
      </Card>
      {/* Stacked feature maps inside the network */}
      {[0, 1, 2, 3].map((k) => (
        <m.rect
          key={k}
          x={434 + k * 14}
          y={152 + k * 6}
          width={44 - k * 6}
          height={52 - k * 8}
          rx="4"
          fill={tone(20 + k * 8)}
          stroke={tone(50 + k * 6)}
          initial={{ opacity: 0, x: -10 }}
          animate={
            reduced ? { opacity: 1, x: 0 } : { opacity: [0.5, 1, 0.5], x: 0 }
          }
          transition={
            reduced
              ? { delay: 1.4 }
              : {
                  opacity: {
                    duration: 1.6,
                    repeat: Infinity,
                    delay: 1.4 + k * 0.2,
                  },
                  x: { delay: 1.4 + k * 0.1 },
                }
          }
        />
      ))}

      <Arrow x1={570} x2={636} y={208} color={GREEN} delay={1.8} />

      <Card
        x={644}
        y={150}
        w={120}
        h={116}
        r={14}
        delay={2}
        stroke={GREEN}
        fill="hsl(150,30%,8%)"
      >
        <text
          x="704"
          y="226"
          textAnchor="middle"
          fill={INK.text}
          fontSize="15"
          fontWeight="900"
        >
          {en ? "Cat" : "Gato"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={2.2}>
        <Cat x={688} y={164} width={32} height={32} color={INK.text} />
      </Reveal>
      <CountUp
        x="704"
        y="250"
        textAnchor="middle"
        fill={GREEN}
        fontSize="13.5"
        fontWeight="800"
        to={98.5}
        decimals={1}
        suffix="%"
        delay={2.3}
        duration={1.2}
      />

      <Card x={110} y={380} w={580} h={52} r={12} delay={2.6} stroke={tone(28)}>
        <text
          x="400"
          y="411"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "AI converts pixels into numbers and detects visual patterns"
            : "La IA convierte píxeles en números y detecta patrones visuales"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. CNN layers: edges → textures → parts → shapes → object ───────────── */

function CnnSlide() {
  const { en, tone } = useDeck();
  const layers = en
    ? [
        { label: "Layer 1", sub: "Edges", desc: "Lines, corners" },
        { label: "Layer 2", sub: "Textures", desc: "Fur, patterns" },
        { label: "Layer 3", sub: "Parts", desc: "Eyes, ears, nose" },
        { label: "Layer 4", sub: "Shapes", desc: "Face, body" },
        { label: "Output", sub: "Object", desc: "It's a cat!" },
      ]
    : [
        { label: "Capa 1", sub: "Bordes", desc: "Líneas, esquinas" },
        { label: "Capa 2", sub: "Texturas", desc: "Pelo, patrones" },
        { label: "Capa 3", sub: "Partes", desc: "Ojos, nariz, boca" },
        { label: "Capa 4", sub: "Formas", desc: "Cara, cuerpo" },
        { label: "Salida", sub: "Objeto", desc: "¡Un gato!" },
      ];
  const colors = [
    tone(52),
    tone(56, 1, -10),
    tone(58, 1, -20),
    tone(58, 1, -30),
    GREEN,
  ];
  const visual = (i: number, x: number, d: number) => {
    const cy = 208;
    if (i === 0)
      return [
        [-24, -18, -4, 2],
        [4, -20, 24, -2],
        [-22, 8, 2, 22],
        [6, 22, 26, 8],
      ].map(([a, b, c2, e], k) => (
        <DrawLine
          key={k}
          x1={x + a}
          y1={cy + b}
          x2={x + c2}
          y2={cy + e}
          stroke={colors[0]}
          strokeWidth="3"
          delay={d + k * 0.12}
          duration={0.3}
        />
      ));
    if (i === 1)
      return [0, 1, 2, 3, 4, 5].map((k) => (
        <DrawLine
          key={k}
          x1={x - 26 + k * 9}
          y1={cy + 22}
          x2={x - 14 + k * 9}
          y2={cy - 22}
          stroke={colors[1]}
          strokeWidth="2"
          delay={d + k * 0.06}
          duration={0.25}
        />
      ));
    if (i === 2)
      return (
        <Reveal from="scale" spring delay={d}>
          <Eye
            x={x - 26}
            y={cy - 22}
            width={24}
            height={24}
            color={colors[2]}
          />
          <Eye x={x + 2} y={cy - 22} width={24} height={24} color={colors[2]} />
          <path
            d={`M${x - 6},${cy + 10} L${x},${cy + 16} L${x + 6},${cy + 10}`}
            fill="none"
            stroke={colors[2]}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </Reveal>
      );
    if (i === 3)
      return (
        <Reveal from="scale" spring delay={d}>
          <Hexagon
            x={x - 26}
            y={cy - 26}
            width={52}
            height={52}
            color={colors[3]}
          />
        </Reveal>
      );
    return (
      <Reveal from="scale" spring delay={d}>
        <Pulse scale={1.12} duration={1.6}>
          <Cat x={x - 24} y={cy - 24} width={48} height={48} color={GREEN} />
        </Pulse>
      </Reveal>
    );
  };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Each layer detects increasingly complex features"
            : "Cada capa detecta características cada vez más complejas"
        }
      >
        {en ? "CNN: How a Network Sees" : "CNN: Cómo ve una Red Neuronal"}
      </SlideTitle>
      {layers.map((l, i) => {
        const x = 92 + i * 154;
        const d = 0.2 + i * 0.3;
        return (
          <g key={l.label}>
            <Card
              x={x - 73}
              y={112}
              w={146}
              h={230}
              r={12}
              delay={d}
              stroke={colors[i]}
              fill={i === 4 ? "hsl(150,30%,8%)" : undefined}
              glow={i === 4}
            />
            <FadeText
              x={x}
              y={142}
              textAnchor="middle"
              fill={colors[i]}
              fontSize="13.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {l.label}
            </FadeText>
            {visual(i, x, d + 0.3)}
            <FadeText
              x={x}
              y={272}
              textAnchor="middle"
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.2}
            >
              {l.sub}
            </FadeText>
            <FadeText
              x={x}
              y={296}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.25}
            >
              {l.desc}
            </FadeText>
            {i < 4 && (
              <m.path
                d={`M${x + 75},${203} L${x + 80},${208} L${x + 75},${213}`}
                fill="none"
                stroke={colors[i + 1]}
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: d + 0.4 }}
              />
            )}
          </g>
        );
      })}
      <FlowDots
        path="M24,326 L776,326"
        count={4}
        dur={3.2}
        r={3.5}
        color={tone(65)}
        delay={1.8}
      />
      <Card
        x={110}
        y={378}
        w={580}
        h={52}
        r={12}
        delay={1.8}
        stroke={tone(35)}
        fill={tone(7)}
      >
        <text
          x="400"
          y="409"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "Simple → Complex: the hierarchy of visual understanding"
            : "Simple → Complejo: la jerarquía de comprensión visual"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. Core tasks, each shown live ───────────── */

function TasksSlide() {
  const { en, tone, reduced } = useDeck();
  const tasks = en
    ? [
        {
          title: "Classification",
          desc: "What is in the image?",
          example: '"This is a cat"',
        },
        {
          title: "Object Detection",
          desc: "Where are the objects?",
          example: "Bounding boxes + labels",
        },
        {
          title: "Segmentation",
          desc: "Pixel-level understanding",
          example: "Every pixel classified",
        },
        {
          title: "Pose Estimation",
          desc: "Where are body joints?",
          example: "Skeleton tracking",
        },
      ]
    : [
        {
          title: "Clasificación",
          desc: "¿Qué hay en la imagen?",
          example: '"Esto es un gato"',
        },
        {
          title: "Detección de Objetos",
          desc: "¿Dónde están los objetos?",
          example: "Cajas + etiquetas",
        },
        {
          title: "Segmentación",
          desc: "Comprensión a nivel píxel",
          example: "Cada píxel clasificado",
        },
        {
          title: "Estimación de Pose",
          desc: "¿Dónde están las articulaciones?",
          example: "Seguimiento del esqueleto",
        },
      ];
  const c = tone(62);
  const scene = (i: number, cx: number, cy: number, d: number) => {
    if (i === 0)
      return (
        <g>
          <rect
            x={cx - 34}
            y={cy - 28}
            width="68"
            height="56"
            rx="6"
            fill={INK.panelHi}
            stroke={INK.stroke}
          />
          <Cat
            x={cx - 16}
            y={cy - 18}
            width={32}
            height={32}
            color={INK.text}
          />
          <m.g
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 13,
              delay: d + 0.3,
            }}
          >
            <rect
              x={cx + 44}
              y={cy - 12}
              width="44"
              height="24"
              rx="12"
              fill={tone(15)}
              stroke={c}
            />
            <Tag x={cx + 50} y={cy - 6} width={12} height={12} color={c} />
            <Check
              x={cx + 68}
              y={cy - 6}
              width={12}
              height={12}
              color={GREEN}
              strokeWidth={3}
            />
          </m.g>
        </g>
      );
    if (i === 1)
      return (
        <g>
          <Cat
            x={cx - 58}
            y={cy - 14}
            width={30}
            height={30}
            color={INK.text}
          />
          <Car
            x={cx + 16}
            y={cy - 18}
            width={38}
            height={38}
            color={INK.text}
          />
          <DrawPath
            d={`M${cx - 64},${cy - 20} h42 v42 h-42 Z`}
            fill="none"
            stroke={GREEN}
            strokeWidth="2"
            delay={d + 0.2}
            duration={0.6}
          />
          <DrawPath
            d={`M${cx + 10},${cy - 24} h50 v50 h-50 Z`}
            fill="none"
            stroke={GOLD}
            strokeWidth="2"
            delay={d + 0.5}
            duration={0.6}
          />
          <FadeText
            x={cx - 64}
            y={cy - 25}
            fill={GREEN}
            fontSize="12"
            fontWeight="800"
            delay={d + 0.8}
          >
            0.97
          </FadeText>
          <FadeText
            x={cx + 10}
            y={cy - 29}
            fill={GOLD}
            fontSize="12"
            fontWeight="800"
            delay={d + 1}
          >
            0.93
          </FadeText>
        </g>
      );
    if (i === 2) {
      const cells = [];
      for (let r = 0; r < 6; r++)
        for (let k = 0; k < 10; k++) {
          const dx = (k - 4.5) / 4.5;
          const dy = (r - 2.5) / 2.6;
          const inside = dx * dx + dy * dy < 0.85;
          cells.push(
            <m.rect
              key={`${r}-${k}`}
              x={cx - 50 + k * 10}
              y={cy - 30 + r * 10}
              width="9"
              height="9"
              rx="1.5"
              initial={{ fill: INK.panelHi }}
              animate={
                reduced
                  ? { fill: inside ? c : INK.panelHi }
                  : {
                      fill: inside
                        ? [INK.panelHi, c, c, INK.panelHi]
                        : INK.panelHi,
                    }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 3.4,
                      times: [0, 0.2, 0.85, 1],
                      repeat: Infinity,
                      delay: d + k * 0.06,
                    }
              }
            />,
          );
        }
      return <g>{cells}</g>;
    }
    // Pose: a stick figure waving
    const j = { head: [cx, cy - 26], neck: [cx, cy - 16], hip: [cx, cy + 10] };
    const loop = {
      duration: 1.4,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut" as const,
    };
    return (
      <g stroke={c} strokeWidth="2.5" strokeLinecap="round">
        <circle cx={j.head[0]} cy={j.head[1]} r="7" fill="none" />
        <line x1={j.neck[0]} y1={j.neck[1]} x2={j.hip[0]} y2={j.hip[1]} />
        <line x1={cx} y1={cy - 12} x2={cx - 20} y2={cy + 2} />
        <m.line
          x1={cx}
          y1={cy - 12}
          initial={{ x2: cx + 20, y2: cy - 30 }}
          animate={
            reduced
              ? undefined
              : { x2: [cx + 20, cx + 24], y2: [cy - 30, cy - 16] }
          }
          transition={loop}
        />
        <line x1={cx} y1={cy + 10} x2={cx - 12} y2={cy + 32} />
        <line x1={cx} y1={cy + 10} x2={cx + 12} y2={cy + 32} />
        {[
          [cx, cy - 12],
          [cx, cy + 10],
          [cx - 20, cy + 2],
          [cx - 12, cy + 32],
          [cx + 12, cy + 32],
        ].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="3.5" fill={GOLD} stroke="none" />
        ))}
        <m.circle
          r="3.5"
          fill={GOLD}
          stroke="none"
          initial={{ cx: cx + 20, cy: cy - 30 }}
          animate={
            reduced
              ? undefined
              : { cx: [cx + 20, cx + 24], cy: [cy - 30, cy - 16] }
          }
          transition={loop}
        />
      </g>
    );
  };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Different ways AI interprets visual information"
            : "Diferentes formas en que la IA interpreta información visual"
        }
      >
        {en ? "Core CV Tasks" : "Tareas Fundamentales de CV"}
      </SlideTitle>
      {tasks.map((t, i) => {
        const x = i % 2 ? 420 : 40;
        const y = i < 2 ? 94 : 264;
        const cx = x + 170;
        const d = 0.2 + i * 0.25;
        return (
          <g key={t.title}>
            <Card
              x={x}
              y={y}
              w={340}
              h={158}
              r={14}
              delay={d}
              stroke={tone(30)}
              fill={tone(7)}
            />
            {scene(i, cx, y + 44, d + 0.3)}
            <FadeText
              x={cx}
              y={y + 104}
              textAnchor="middle"
              fill={tone(70)}
              fontSize="15"
              fontWeight="800"
              delay={d + 0.15}
            >
              {t.title}
            </FadeText>
            <FadeText
              x={cx}
              y={y + 126}
              textAnchor="middle"
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {t.desc}
            </FadeText>
            <FadeText
              x={cx}
              y={y + 146}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              fontStyle="italic"
              delay={d + 0.25}
            >
              {t.example}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Each task requires different architectures and training"
          : "Cada tarea requiere diferentes arquitecturas y entrenamiento"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Evolution: the picture gets sharper with every milestone ───────────── */

function EvolutionSlide() {
  const { en, tone } = useDeck();
  const items = en
    ? [
        {
          year: "1966",
          title: "Summer Vision (MIT)",
          desc: "Thought: 1 summer",
          color: INK.muted,
        },
        {
          year: "1999",
          title: "SIFT Features",
          desc: "Hand-crafted features",
          color: "hsl(0,0%,62%)",
        },
        {
          year: "2009",
          title: "ImageNet",
          desc: "14M images, 1000 cls",
          color: tone(55, 1, 5),
        },
        {
          year: "2012",
          title: "AlexNet",
          desc: "CNN wins (15.3%)",
          color: tone(62),
        },
        {
          year: "2015",
          title: "ResNet",
          desc: "Beats humans",
          color: "hsl(160,55%,55%)",
        },
        {
          year: "2020+",
          title: "Vision Transf.",
          desc: "ViT, CLIP, SAM",
          color: GREEN,
        },
      ]
    : [
        {
          year: "1966",
          title: "Summer Vision MIT",
          desc: "Pensaron: 1 verano",
          color: INK.muted,
        },
        {
          year: "1999",
          title: "SIFT Features",
          desc: "Detección manual",
          color: "hsl(0,0%,62%)",
        },
        {
          year: "2009",
          title: "ImageNet",
          desc: "14M imágenes",
          color: tone(55, 1, 5),
        },
        {
          year: "2012",
          title: "AlexNet",
          desc: "CNN gana (15.3%)",
          color: tone(62),
        },
        {
          year: "2015",
          title: "ResNet",
          desc: "Supera humanos",
          color: "hsl(160,55%,55%)",
        },
        {
          year: "2020+",
          title: "Vision Transf.",
          desc: "ViT, CLIP, SAM",
          color: GREEN,
        },
      ];
  // Coarse pixel blocks that disappear in stages, revealing a crisp cat
  const box = { x: 520, y: 110, s: 220 };
  const levels = [
    { n: 4, delay: 1.4 },
    { n: 8, delay: 2.6 },
  ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "Evolution of Computer Vision"
          : "Evolución de la Visión por Computadora"}
      </SlideTitle>
      <Timeline
        x={90}
        y={98}
        dy={52}
        delay={0.2}
        stagger={0.35}
        titleSize={14}
        items={items.map((it) => ({
          year: it.year,
          title: it.title,
          desc: it.desc,
          color: it.color,
        }))}
      />

      <Card
        x={box.x - 10}
        y={box.y - 10}
        w={box.s + 20}
        h={box.s + 20}
        r={14}
        delay={0.3}
        stroke={tone(35)}
      />
      <Cat
        x={box.x + 40}
        y={box.y + 40}
        width={140}
        height={140}
        color={INK.text}
        strokeWidth={1.5}
      />
      {levels.map((lv) =>
        Array.from({ length: lv.n * lv.n }).map((_, k) => {
          const r = Math.floor(k / lv.n);
          const col = k % lv.n;
          const size = box.s / lv.n;
          const shade = 14 + ((r * 7 + col * 13) % 18);
          return (
            <m.rect
              key={`${lv.n}-${k}`}
              x={box.x + col * size}
              y={box.y + r * size}
              width={size}
              height={size}
              fill={`hsl(195,25%,${shade}%)`}
              initial={{ opacity: 0.92 }}
              animate={{ opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: lv.delay + ((r + col) % 4) * 0.08,
              }}
            />
          );
        }),
      )}
      <m.rect
        x={box.x}
        y={box.y}
        width={box.s}
        height="3"
        fill={tone(70)}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0], y: [0, 0, box.s, box.s] }}
        transition={{ duration: 2.4, delay: 3.4 }}
      />

      <Card
        x={110}
        y={420}
        w={580}
        h={46}
        r={12}
        delay={2.4}
        stroke={tone(35)}
        fill={tone(7)}
      >
        <text
          x="400"
          y="448"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "From 'it'll take one summer' to surpassing human vision"
            : "De 'tomará un verano' a superar la visión humana"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. Applications: every card gets a viewfinder ───────────── */

function AppsSlide() {
  const { en, tone, reduced } = useDeck();
  const icons: LucideIcon[] = [
    Smartphone,
    Car,
    Hospital,
    Satellite,
    Factory,
    Shield,
    Glasses,
    Palette,
  ];
  const items = (
    en
      ? [
          { label: "Face ID", sub: "30,000 IR dots", desc: "Unlocks in 0.1s" },
          { label: "Self-Driving", sub: "8 cameras", desc: "360° perception" },
          { label: "Medical AI", sub: "X-rays, MRIs", desc: "Detects tumors" },
          {
            label: "Satellites",
            sub: "Earth observation",
            desc: "Climate tracking",
          },
          {
            label: "Quality Control",
            sub: "Defect detection",
            desc: "99.9% accuracy",
          },
          { label: "Security", sub: "Surveillance", desc: "Anomaly detection" },
          { label: "AR/VR", sub: "Spatial tracking", desc: "Hand tracking" },
          {
            label: "Generative",
            sub: "DALL-E, Midjourney",
            desc: "Create from text",
          },
        ]
      : [
          {
            label: "Face ID",
            sub: "30,000 puntos IR",
            desc: "Desbloquea en 0.1s",
          },
          {
            label: "Autos Autónomos",
            sub: "8 cámaras",
            desc: "Percepción 360°",
          },
          { label: "IA Médica", sub: "Rayos X, MRIs", desc: "Detecta tumores" },
          {
            label: "Satélites",
            sub: "Observación terrestre",
            desc: "Monitoreo climático",
          },
          {
            label: "Control Calidad",
            sub: "Detección defectos",
            desc: "99.9% precisión",
          },
          {
            label: "Seguridad",
            sub: "Vigilancia",
            desc: "Detección anomalías",
          },
          {
            label: "AR/VR",
            sub: "Tracking espacial",
            desc: "Seguimiento manos",
          },
          {
            label: "Generativa",
            sub: "DALL-E, Midjourney",
            desc: "Crear desde texto",
          },
        ]
  ).map((it, i) => ({
    ...it,
    icon: icons[i],
    x: 112 + (i % 4) * 192,
    y: i < 4 ? 98 : 270,
  }));
  const c = tone(66);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Computer Vision is everywhere — you use it daily"
            : "La Visión por Computadora está en todas partes — la usas a diario"
        }
      >
        {en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}
      </SlideTitle>
      {items.map((it, i) => {
        const d = 0.2 + i * 0.12;
        const ix = it.x;
        const iy = it.y + 40;
        return (
          <g key={it.label}>
            <Card
              x={ix - 90}
              y={it.y}
              w={180}
              h={156}
              r={14}
              delay={d}
              stroke={tone(28)}
              fill={tone(7)}
            >
              <text
                x={ix}
                y={it.y + 96}
                textAnchor="middle"
                fill={c}
                fontSize="14"
                fontWeight="800"
              >
                {it.label}
              </text>
              <text
                x={ix}
                y={it.y + 118}
                textAnchor="middle"
                fill={INK.body}
                fontSize="12.5"
              >
                {it.sub}
              </text>
              <text
                x={ix}
                y={it.y + 138}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {it.desc}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <it.icon
                x={ix - 15}
                y={iy - 15}
                width={30}
                height={30}
                color={INK.text}
              />
            </Reveal>
            {/* Viewfinder corners that lock onto the icon */}
            <m.g
              initial={{ opacity: 0, scale: 1.6 }}
              animate={
                reduced
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: [1.6, 1, 1.08, 1] }
              }
              transition={{ duration: 0.8, delay: d + 0.4 }}
              style={{ transformOrigin: "50% 50%" }}
              stroke={c}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            >
              <path
                d={`M${ix - 26},${iy - 16} v-10 h10 M${ix + 16},${iy - 26} h10 v10 M${ix + 26},${iy + 16} v10 h-10 M${ix - 16},${iy + 26} h-10 v-10`}
              />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. CNN vs ViT: local window vs global attention ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = en
    ? [
        {
          cnn: "Local patterns (convolutions)",
          vit: "Global attention (self-attention)",
        },
        { cnn: "Fixed receptive field", vit: "Sees entire image at once" },
        { cnn: "Translation invariant", vit: "Position-aware with embeddings" },
        { cnn: "Efficient with less data", vit: "Needs massive datasets" },
        { cnn: "AlexNet, ResNet, EfficientNet", vit: "ViT, DeiT, Swin, CLIP" },
        {
          cnn: "Still great for edge devices",
          vit: "State-of-the-art on benchmarks",
        },
        { cnn: "Inductive bias: locality", vit: "Learns bias from data" },
      ]
    : [
        {
          cnn: "Patrones locales (convoluciones)",
          vit: "Atención global (self-attention)",
        },
        { cnn: "Campo receptivo fijo", vit: "Ve toda la imagen a la vez" },
        { cnn: "Invariante a traslación", vit: "Consciente de posición" },
        { cnn: "Eficiente con menos datos", vit: "Necesita datasets masivos" },
        { cnn: "AlexNet, ResNet, EfficientNet", vit: "ViT, DeiT, Swin, CLIP" },
        {
          cnn: "Excelente para dispositivos edge",
          vit: "Estado del arte en benchmarks",
        },
        {
          cnn: "Sesgo inductivo: localidad",
          vit: "Aprende sesgo de los datos",
        },
      ];
  const blue = tone(62);
  const grid = (x0: number, y0: number, color: string) =>
    Array.from({ length: 16 }).map((_, k) => (
      <rect
        key={k}
        x={x0 + (k % 4) * 20}
        y={y0 + Math.floor(k / 4) * 20}
        width="17"
        height="17"
        rx="3"
        fill={INK.panelHi}
        stroke={color}
        strokeOpacity="0.35"
      />
    ));
  // The highlighted patch (row 1, column 1) of the ViT grid
  const center = { x: 450 + 20 + 8.5, y: 118 + 20 + 8.5 };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The new paradigm shift in Computer Vision"
            : "El nuevo cambio de paradigma en Visión por Computadora"
        }
      >
        CNNs vs Vision Transformers
      </SlideTitle>
      <Card
        x={36}
        y={92}
        w={348}
        h={340}
        r={16}
        delay={0.1}
        stroke={blue}
        fill={tone(7)}
      />
      <Card
        x={416}
        y={92}
        w={348}
        h={340}
        r={16}
        delay={0.2}
        stroke={GREEN}
        fill="hsl(150,25%,7%)"
      />

      {/* CNN: a small window slides around */}
      {grid(70, 118, blue)}
      <m.rect
        x={68}
        y={116}
        width="41"
        height="41"
        rx="4"
        fill={tone(55, 0.25)}
        stroke={blue}
        strokeWidth="2"
        animate={
          reduced
            ? undefined
            : { x: [0, 20, 40, 40, 20, 0, 0], y: [0, 0, 0, 20, 20, 20, 40] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <text
        x="262"
        y="150"
        textAnchor="middle"
        fill={blue}
        fontSize="16"
        fontWeight="900"
      >
        CNN (2012+)
      </text>

      {/* ViT: one patch attends to every other patch */}
      {grid(450, 118, GREEN)}
      {Array.from({ length: 16 }).map((_, k) => {
        if (k === 5) return null;
        const tx = 450 + (k % 4) * 20 + 8.5;
        const ty = 118 + Math.floor(k / 4) * 20 + 8.5;
        return (
          <m.line
            key={k}
            x1={center.x}
            y1={center.y}
            x2={tx}
            y2={ty}
            stroke={GREEN}
            strokeWidth="1.2"
            initial={{ opacity: 0 }}
            animate={reduced ? { opacity: 0.5 } : { opacity: [0, 0.8, 0.2] }}
            transition={
              reduced
                ? { delay: 0.8 }
                : {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: 0.6 + (k % 5) * 0.15,
                  }
            }
          />
        );
      })}
      <Pulse scale={1.2} duration={1.4}>
        <rect
          x={center.x - 8.5}
          y={center.y - 8.5}
          width="17"
          height="17"
          rx="3"
          fill={GREEN}
        />
      </Pulse>
      <text
        x="642"
        y="150"
        textAnchor="middle"
        fill={GREEN}
        fontSize="16"
        fontWeight="900"
      >
        ViT (2020+)
      </text>

      {rows.map((r, i) => {
        const y = 222 + i * 29;
        const d = 0.6 + i * 0.18;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d }}
            >
              <circle cx="58" cy={y - 4} r="3" fill={blue} />
              <text x="70" y={y} fill={INK.body} fontSize="12">
                {r.cnn}
              </text>
            </m.g>
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d + 0.1 }}
            >
              <circle cx="438" cy={y - 4} r="3" fill={GREEN} />
              <text x="450" y={y} fill={INK.text} fontSize="12">
                {r.vit}
              </text>
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="464"
        textAnchor="middle"
        fill={GREEN}
        fontSize="14"
        fontWeight="700"
        delay={2}
      >
        {en
          ? "Modern models often combine both approaches"
          : "Los modelos modernos a menudo combinan ambos enfoques"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(65);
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
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: ScanEye,
                  text: "CV gives AI the ability to 'see' and understand images",
                  color: c,
                },
                {
                  icon: Grid3x3,
                  text: "Images = grids of numbers (pixel matrices)",
                  color: c,
                },
                {
                  icon: Shapes,
                  text: "CNNs detect: edges → textures → parts → objects",
                  color: PURPLE,
                },
                {
                  icon: TrendingDown,
                  text: "From 26% error (2011) to 3.6% (2015) — surpassed humans",
                  color: GREEN,
                },
                {
                  icon: RefreshCw,
                  text: "Vision Transformers (ViT) are the new frontier",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Used in: Face ID, self-driving, medicine, DALL-E",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: ScanEye,
                  text: "CV le da a la IA la capacidad de 'ver' y entender imágenes",
                  color: c,
                },
                {
                  icon: Grid3x3,
                  text: "Imágenes = cuadrículas de números (matrices de píxeles)",
                  color: c,
                },
                {
                  icon: Shapes,
                  text: "CNNs detectan: bordes → texturas → partes → objetos",
                  color: PURPLE,
                },
                {
                  icon: TrendingDown,
                  text: "De 26% error (2011) a 3.6% (2015) — superó humanos",
                  color: GREEN,
                },
                {
                  icon: RefreshCw,
                  text: "Vision Transformers (ViT) son la nueva frontera",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Usado en: Face ID, autos autónomos, medicina, DALL-E",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
