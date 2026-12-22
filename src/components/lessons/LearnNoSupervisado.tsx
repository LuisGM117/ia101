import { m } from "./kit/motion";
import {
  AlertCircle,
  BarChart3,
  Brain,
  Check,
  CreditCard,
  Dna,
  HelpCircle,
  ImageDown,
  Lightbulb,
  Minimize2,
  Newspaper,
  Puzzle,
  ScatterChart,
  Search,
  ShoppingCart,
  Tag,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  DrawLine,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const RED = "hsl(0,70%,60%)";
const BLUE = "hsl(200,70%,60%)";
const GREEN = "hsl(130,50%,55%)";
const ORANGE = "hsl(28,90%,60%)";
const PURPLE = "hsl(280,55%,68%)";
const GOLD = "hsl(42,80%,60%)";

export function LearnNoSupervisado() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Unsupervised Learning" : "Aprendizaje No Supervisado"}
      subtitle={
        en
          ? "The machine finds hidden patterns on its own"
          : "La máquina encuentra patrones ocultos por sí sola"
      }
      hue={200}
      sat={70}
      slides={[
        CoreSlide,
        VersusSlide,
        TypesSlide,
        AppsSlide,
        WhenSlide,
        HybridSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Small icon → icon → icon pipeline with flowing dots between steps. */
function IconFlow({
  icons,
  cx,
  y,
  color,
  delay,
}: {
  icons: LucideIcon[];
  cx: number;
  y: number;
  color: string;
  delay: number;
}) {
  const gap = 78;
  const x0 = cx - gap;
  return (
    <g>
      {icons.map((Icon, i) => (
        <g key={i}>
          <IconBadge
            icon={Icon}
            x={x0 + i * gap}
            y={y}
            size={40}
            color={color}
            delay={delay + i * 0.25}
            ripple={false}
          />
          {i < icons.length - 1 && (
            <FlowDots
              path={`M${x0 + i * gap + 22},${y} L${x0 + (i + 1) * gap - 22},${y}`}
              count={2}
              dur={1}
              r={3}
              color={color}
              delay={delay + 0.4}
            />
          )}
          {i < icons.length - 1 && (
            <DrawLine
              x1={x0 + i * gap + 22}
              y1={y}
              x2={x0 + (i + 1) * gap - 22}
              y2={y}
              stroke={color}
              strokeOpacity="0.4"
              delay={delay + i * 0.25 + 0.1}
              duration={0.3}
            />
          )}
        </g>
      ))}
    </g>
  );
}

/* ───────────── 0. The core idea: scattered grey dots organise themselves ───────────── */

function CoreSlide() {
  const { en } = useDeck();
  const clusters = [
    {
      cx: 195,
      cy: 205,
      r: 60,
      color: RED,
      label: en ? "Cluster A" : "Grupo A",
      pts: [
        [180, 200],
        [210, 170],
        [195, 235],
        [225, 205],
        [165, 215],
      ],
    },
    {
      cx: 400,
      cy: 305,
      r: 60,
      color: BLUE,
      label: en ? "Cluster B" : "Grupo B",
      pts: [
        [400, 300],
        [430, 275],
        [375, 325],
        [415, 340],
        [385, 280],
      ],
    },
    {
      cx: 610,
      cy: 200,
      r: 55,
      color: GREEN,
      label: en ? "Cluster C" : "Grupo C",
      pts: [
        [610, 195],
        [585, 225],
        [635, 175],
        [625, 220],
        [595, 185],
      ],
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "No labels, no teacher — the machine discovers structure alone"
            : "Sin etiquetas, sin profesor — la máquina descubre estructura sola"
        }
      >
        {en ? "The Core Idea" : "La Idea Central"}
      </SlideTitle>
      {clusters.map((c, ci) =>
        c.pts.map(([x, y], i) => {
          const k = ci * 5 + i;
          // Deterministic "random" starting spot
          const sx = 130 + ((k * 137) % 540);
          const sy = 120 + ((k * 89) % 250);
          return (
            <m.circle
              key={k}
              r="10"
              initial={{ cx: sx, cy: sy, fill: "hsl(0,0%,35%)", opacity: 0 }}
              animate={{ cx: x, cy: y, fill: c.color, opacity: 1 }}
              transition={{
                opacity: { duration: 0.3, delay: k * 0.04 },
                cx: {
                  type: "spring",
                  stiffness: 60,
                  damping: 12,
                  delay: 1 + k * 0.05,
                },
                cy: {
                  type: "spring",
                  stiffness: 60,
                  damping: 12,
                  delay: 1 + k * 0.05,
                },
                fill: { duration: 0.6, delay: 2 + ci * 0.2 },
              }}
            />
          );
        }),
      )}
      {clusters.map((c, ci) => (
        <g key={c.label}>
          <m.circle
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="none"
            stroke={c.color}
            strokeWidth="1.8"
            strokeDasharray="6 4"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 12,
              delay: 2.4 + ci * 0.2,
            }}
          />
          <FadeText
            x={c.cx}
            y={c.cy + c.r + 22}
            textAnchor="middle"
            fill={c.color}
            fontSize="13"
            fontWeight="800"
            delay={2.6 + ci * 0.2}
          >
            {c.label}
          </FadeText>
        </g>
      ))}
      <Card
        x={120}
        y={410}
        w={560}
        h={62}
        r={14}
        delay={3}
        stroke={BLUE}
        fill="hsl(200,40%,8%)"
      >
        <HelpCircle x={318} y={421} width={16} height={16} color={BLUE} />
        <text
          x="410"
          y="434"
          textAnchor="middle"
          fill={BLUE}
          fontSize="13.5"
          fontWeight="800"
        >
          {en ? "No labels!" : "¡Sin etiquetas!"}
        </text>
        <text
          x="400"
          y="458"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "The AI doesn't know what the groups ARE — just that they exist"
            : "La IA no sabe QUÉ son los grupos — solo que existen"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. Supervised vs Unsupervised ───────────── */

function VersusSlide() {
  const { en } = useDeck();
  const sup = en
    ? [
        "Has labeled data",
        '"This is a cat, this is a dog"',
        "Predicts known categories",
        "Needs human annotation",
      ]
    : [
        "Tiene datos etiquetados",
        '"Esto es un gato, esto es un perro"',
        "Predice categorías conocidas",
        "Necesita anotación humana",
      ];
  const uns = en
    ? [
        "No labels at all",
        '"Find structure in this data"',
        "Discovers unknown groups",
        "No human annotation needed",
      ]
    : [
        "Sin etiquetas de ningún tipo",
        '"Encuentra estructura en estos datos"',
        "Descubre grupos desconocidos",
        "No necesita anotación humana",
      ];
  const column = (x: number, items: string[], color: string, d: number) =>
    items.map((t, i) => (
      <g key={t}>
        <m.rect
          x={x}
          y={194 + i * 30}
          width="7"
          height="7"
          fill={color}
          transform={`rotate(45 ${x + 3.5} ${197.5 + i * 30})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d + i * 0.15 }}
        />
        <FadeText
          x={x + 16}
          y={202 + i * 30}
          fill={INK.body}
          fontSize="12"
          delay={d + i * 0.15}
        >
          {t}
        </FadeText>
      </g>
    ));
  return (
    <g>
      <SlideTitle>
        {en ? "Supervised vs. Unsupervised" : "Supervisado vs. No Supervisado"}
      </SlideTitle>
      <Card
        x={40}
        y={76}
        w={345}
        h={334}
        r={16}
        delay={0.1}
        stroke={ORANGE}
        fill="hsl(28,30%,7%)"
      />
      <Tag x={110} y={93} width={18} height={18} color={ORANGE} />
      <text
        x="222"
        y="108"
        textAnchor="middle"
        fill={ORANGE}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Supervised" : "Supervisado"}
      </text>
      <IconFlow
        icons={[Tag, Brain, Check]}
        cx={212}
        y={150}
        color={ORANGE}
        delay={0.4}
      />
      {column(66, sup, ORANGE, 1)}
      <Card
        x={70}
        y={334}
        w={285}
        h={36}
        r={10}
        delay={1.6}
        stroke="hsl(28,60%,30%)"
        fill="hsl(28,40%,10%)"
      >
        <Target x={136} y={343} width={16} height={16} color={ORANGE} />
        <text
          x="222"
          y="357"
          textAnchor="middle"
          fill={ORANGE}
          fontSize="12.5"
          fontWeight="700"
        >
          {en ? '"What is this?"' : '"¿Qué es esto?"'}
        </text>
      </Card>

      <Card
        x={415}
        y={76}
        w={345}
        h={334}
        r={16}
        delay={0.2}
        stroke={BLUE}
        fill="hsl(200,30%,7%)"
      />
      <Search x={484} y={93} width={18} height={18} color={BLUE} />
      <text
        x="597"
        y="108"
        textAnchor="middle"
        fill={BLUE}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Unsupervised" : "No Supervisado"}
      </text>
      <IconFlow
        icons={[HelpCircle, Brain, Search]}
        cx={587}
        y={150}
        color={BLUE}
        delay={0.6}
      />
      {column(441, uns, BLUE, 1.2)}
      <Card
        x={445}
        y={334}
        w={285}
        h={36}
        r={10}
        delay={1.8}
        stroke="hsl(200,50%,28%)"
        fill="hsl(200,30%,10%)"
      >
        <Search x={482} y={343} width={16} height={16} color={BLUE} />
        <text
          x="597"
          y="357"
          textAnchor="middle"
          fill={BLUE}
          fontSize="12.5"
          fontWeight="700"
        >
          {en ? '"What groups exist here?"' : '"¿Qué grupos hay aquí?"'}
        </text>
      </Card>

      <Card
        x={150}
        y={428}
        w={500}
        h={38}
        r={19}
        delay={2.2}
        stroke={INK.stroke}
      >
        <text x="400" y="452" textAnchor="middle" fill={INK.body} fontSize="13">
          {en
            ? "One learns WITH answers, the other discovers WITHOUT them"
            : "Uno aprende CON respuestas, el otro descubre SIN ellas"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. Types: each with its own live mini-plot ───────────── */

function TypesSlide() {
  const { en, reduced } = useDeck();
  const types = en
    ? [
        {
          icon: ScatterChart,
          title: "Clustering",
          desc: "Group similar data points together",
          example: "K-Means, DBSCAN, Hierarchical",
          color: BLUE,
        },
        {
          icon: Minimize2,
          title: "Dimensionality Reduction",
          desc: "Compress data while preserving meaning",
          example: "PCA, t-SNE, UMAP",
          color: GREEN,
        },
        {
          icon: AlertCircle,
          title: "Anomaly Detection",
          desc: "Find data points that don't fit",
          example: "Isolation Forest, Autoencoders",
          color: RED,
        },
      ]
    : [
        {
          icon: ScatterChart,
          title: "Agrupamiento (Clustering)",
          desc: "Agrupar puntos de datos similares",
          example: "K-Means, DBSCAN, Jerárquico",
          color: BLUE,
        },
        {
          icon: Minimize2,
          title: "Reducción de Dimensionalidad",
          desc: "Comprimir datos preservando significado",
          example: "PCA, t-SNE, UMAP",
          color: GREEN,
        },
        {
          icon: AlertCircle,
          title: "Detección de Anomalías",
          desc: "Encontrar datos que no encajan",
          example: "Isolation Forest, Autoencoders",
          color: RED,
        },
      ];
  const loop = {
    duration: 2.2,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const,
    repeatDelay: 0.8,
  };
  const plot = (i: number, cx: number, cy: number, d: number) => {
    const pts = [0, 1, 2, 3, 4, 5, 6, 7];
    if (i === 0)
      return pts.map((k) => {
        const g = k % 2;
        const sx = cx - 34 + ((k * 23) % 68);
        const sy = cy - 26 + ((k * 31) % 52);
        const tx = cx + (g ? 22 : -22) + ((k % 3) - 1) * 6;
        const ty = cy + ((k >> 1) - 1.5) * 8;
        return (
          <m.circle
            key={k}
            r="4.5"
            fill={g ? BLUE : "hsl(200,40%,42%)"}
            initial={{ cx: sx, cy: sy }}
            animate={
              reduced ? { cx: tx, cy: ty } : { cx: [sx, tx], cy: [sy, ty] }
            }
            transition={reduced ? undefined : { ...loop, delay: d }}
          />
        );
      });
    if (i === 1)
      return (
        <g>
          <line
            x1={cx - 40}
            y1={cy}
            x2={cx + 40}
            y2={cy}
            stroke={GREEN}
            strokeOpacity="0.35"
            strokeDasharray="3 3"
          />
          {pts.map((k) => {
            const x = cx - 35 + k * 10;
            const sy = cy - 24 + ((k * 37) % 48);
            return (
              <m.circle
                key={k}
                cx={x}
                r="4"
                fill={GREEN}
                initial={{ cy: sy }}
                animate={reduced ? { cy } : { cy: [sy, cy] }}
                transition={reduced ? undefined : { ...loop, delay: d }}
              />
            );
          })}
        </g>
      );
    return (
      <g>
        {pts.slice(0, 7).map((k) => (
          <circle
            key={k}
            cx={cx - 22 + ((k * 13) % 26)}
            cy={cy - 8 + ((k * 7) % 22)}
            r="4"
            fill={INK.muted}
          />
        ))}
        <Pulse scale={1.5} duration={1.2}>
          <circle cx={cx + 30} cy={cy - 20} r="5" fill={RED} />
        </Pulse>
        {!reduced && (
          <m.circle
            cx={cx + 30}
            cy={cy - 20}
            r="5"
            fill="none"
            stroke={RED}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 3 }}
            transition={{ duration: 1.4, repeat: Infinity, delay: d }}
          />
        )}
      </g>
    );
  };
  return (
    <g>
      <SlideTitle>
        {en
          ? "Types of Unsupervised Learning"
          : "Tipos de Aprendizaje No Supervisado"}
      </SlideTitle>
      {types.map((t, i) => {
        const y = 80 + i * 112;
        const d = 0.2 + i * 0.35;
        return (
          <g key={t.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={98}
              r={16}
              delay={d}
              stroke={t.color}
            />
            <rect
              x="60"
              y={y + 12}
              width="104"
              height="74"
              rx="12"
              fill={INK.panelHi}
            />
            {plot(i, 112, y + 49, d + 0.4)}
            <Reveal from="scale" delay={d + 0.1}>
              <t.icon
                x={186}
                y={y + 16}
                width={20}
                height={20}
                color={t.color}
              />
            </Reveal>
            <FadeText
              x="214"
              y={y + 32}
              fill={INK.text}
              fontSize="15.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {t.title}
            </FadeText>
            <FadeText
              x="186"
              y={y + 56}
              fill={INK.body}
              fontSize="13"
              delay={d + 0.2}
            >
              {t.desc}
            </FadeText>
            <FadeText
              x="186"
              y={y + 79}
              fill={t.color}
              fontSize="12.5"
              fontWeight="600"
              delay={d + 0.25}
            >
              {(en ? "Algorithms: " : "Algoritmos: ") + t.example}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="448"
        textAnchor="middle"
        fill={BLUE}
        fontSize="14.5"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Each type reveals different hidden structure in your data"
          : "Cada tipo revela diferente estructura oculta en tus datos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Real-world applications ───────────── */

function AppsSlide() {
  const { en } = useDeck();
  const apps: {
    icon: LucideIcon;
    title: string;
    desc: string;
    stat: string;
    color: string;
  }[] = en
    ? [
        {
          icon: ShoppingCart,
          title: "Customer Segmentation",
          desc: "Group buyers by behavior without pre-defined categories",
          stat: "Amazon, Netflix",
          color: BLUE,
        },
        {
          icon: CreditCard,
          title: "Fraud Detection",
          desc: "Spot unusual transactions that don't fit normal patterns",
          stat: "Banks, PayPal",
          color: RED,
        },
        {
          icon: Dna,
          title: "Genomics",
          desc: "Discover groups of similar genes across species",
          stat: "Cancer research",
          color: GREEN,
        },
        {
          icon: Newspaper,
          title: "Topic Discovery",
          desc: "Google News automatically groups related articles",
          stat: "Millions of articles",
          color: GOLD,
        },
        {
          icon: ImageDown,
          title: "Image Compression",
          desc: "Reduce image size by finding redundant patterns",
          stat: "JPEG, autoencoders",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: ShoppingCart,
          title: "Segmentación de Clientes",
          desc: "Agrupar compradores por comportamiento sin categorías previas",
          stat: "Amazon, Netflix",
          color: BLUE,
        },
        {
          icon: CreditCard,
          title: "Detección de Fraude",
          desc: "Detectar transacciones inusuales que no encajan en patrones normales",
          stat: "Bancos, PayPal",
          color: RED,
        },
        {
          icon: Dna,
          title: "Genómica",
          desc: "Descubrir grupos de genes similares entre especies",
          stat: "Investigación de cáncer",
          color: GREEN,
        },
        {
          icon: Newspaper,
          title: "Descubrimiento de Temas",
          desc: "Google News agrupa automáticamente artículos relacionados",
          stat: "Millones de artículos",
          color: GOLD,
        },
        {
          icon: ImageDown,
          title: "Compresión de Imágenes",
          desc: "Reducir tamaño encontrando patrones redundantes",
          stat: "JPEG, autoencoders",
          color: PURPLE,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}
      </SlideTitle>
      {apps.map((a, i) => {
        const y = 76 + i * 76;
        const d = 0.2 + i * 0.2;
        const pillW = a.stat.length * 7.4 + 26;
        return (
          <g key={a.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={64}
              r={14}
              delay={d}
              stroke={a.color}
            />
            <IconBadge
              icon={a.icon}
              x={78}
              y={y + 32}
              size={38}
              color={a.color}
              delay={d + 0.1}
            />
            <FadeText
              x="112"
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {a.title}
            </FadeText>
            <FadeText
              x="112"
              y={y + 48}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {a.desc}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.45,
              }}
            >
              <rect
                x={746 - pillW}
                y={y + 9}
                width={pillW}
                height="24"
                rx="12"
                fill={INK.panelHi}
                stroke={a.color}
              />
              <text
                x={746 - pillW / 2}
                y={y + 26}
                textAnchor="middle"
                fill={a.color}
                fontSize="12.5"
                fontWeight="800"
              >
                {a.stat}
              </text>
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 4. When to use it: a decision tree ───────────── */

function WhenSlide() {
  const { en } = useDeck();
  const uses: { icon: LucideIcon; text: string; color: string }[] = en
    ? [
        {
          icon: Search,
          text: "Exploring new, unlabeled datasets",
          color: BLUE,
        },
        {
          icon: Puzzle,
          text: "Finding hidden customer segments",
          color: GREEN,
        },
        {
          icon: AlertCircle,
          text: "Detecting anomalies without examples of fraud",
          color: RED,
        },
        {
          icon: BarChart3,
          text: "Preprocessing data before supervised learning",
          color: GOLD,
        },
      ]
    : [
        {
          icon: Search,
          text: "Explorar datasets nuevos sin etiquetar",
          color: BLUE,
        },
        {
          icon: Puzzle,
          text: "Encontrar segmentos ocultos de clientes",
          color: GREEN,
        },
        {
          icon: AlertCircle,
          text: "Detectar anomalías sin ejemplos de fraude",
          color: RED,
        },
        {
          icon: BarChart3,
          text: "Preprocesar datos antes de aprendizaje supervisado",
          color: GOLD,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "It's ideal when you don't know what you're looking for"
            : "Es ideal cuando no sabes lo que estás buscando"
        }
      >
        {en ? "When to Use Unsupervised?" : "¿Cuándo Usar No Supervisado?"}
      </SlideTitle>
      <Reveal from="scale" spring delay={0.2}>
        <rect
          x="280"
          y="96"
          width="240"
          height="46"
          rx="14"
          fill="hsl(200,40%,10%)"
          stroke={BLUE}
          strokeWidth="2"
        />
        <text
          x="400"
          y="124"
          textAnchor="middle"
          fill={BLUE}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "Do you have labels?" : "¿Tienes etiquetas?"}
        </text>
      </Reveal>
      <DrawLine
        x1={330}
        y1={142}
        x2={200}
        y2={186}
        stroke={GREEN}
        strokeWidth="2"
        delay={0.6}
        duration={0.4}
      />
      <DrawLine
        x1={470}
        y1={142}
        x2={600}
        y2={186}
        stroke={RED}
        strokeWidth="2"
        delay={0.6}
        duration={0.4}
      />
      <FadeText
        x="246"
        y="166"
        fill={GREEN}
        fontSize="13"
        fontWeight="800"
        delay={0.8}
      >
        {en ? "Yes" : "Sí"}
      </FadeText>
      <FadeText
        x="540"
        y="166"
        fill={RED}
        fontSize="13"
        fontWeight="800"
        delay={0.8}
      >
        No
      </FadeText>
      <FlowDots
        path="M400,142 L600,214"
        count={1}
        dur={1.6}
        r={6}
        color={BLUE}
        delay={1.6}
      />
      <FlowDots
        path="M400,142 L200,214"
        count={1}
        dur={1.6}
        r={6}
        color={ORANGE}
        delay={2.4}
      />

      <Card
        x={80}
        y={188}
        w={240}
        h={66}
        r={14}
        delay={0.9}
        stroke={ORANGE}
        fill="hsl(28,30%,7%)"
      >
        <text
          x="200"
          y="215"
          textAnchor="middle"
          fill={ORANGE}
          fontSize="14.5"
          fontWeight="800"
        >
          {"→ " + (en ? "Supervised" : "Supervisado")}
        </text>
        <text
          x="200"
          y="238"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "Classification / Regression" : "Clasificación / Regresión"}
        </text>
      </Card>
      <Card
        x={480}
        y={188}
        w={240}
        h={66}
        r={14}
        delay={1}
        stroke={BLUE}
        fill="hsl(200,30%,7%)"
        glow
      >
        <text
          x="600"
          y="215"
          textAnchor="middle"
          fill={BLUE}
          fontSize="14.5"
          fontWeight="800"
        >
          {"→ " + (en ? "Unsupervised" : "No Supervisado")}
        </text>
        <text
          x="600"
          y="238"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "Clustering / Discovery" : "Agrupamiento / Descubrimiento"}
        </text>
      </Card>

      <FadeText
        x="400"
        y="296"
        textAnchor="middle"
        fill={BLUE}
        fontSize="15"
        fontWeight="800"
        delay={1.4}
      >
        {en
          ? "Best scenarios for Unsupervised:"
          : "Mejores escenarios para No Supervisado:"}
      </FadeText>
      <ConceptList
        x={200}
        y={330}
        dy={34}
        delay={1.6}
        fontSize={13.5}
        badge={28}
        items={uses}
      />
    </g>
  );
}

/* ───────────── 5. Hybrid approaches: labels spread, data labels itself ───────────── */

function HybridSlide() {
  const { en, reduced } = useDeck();
  const semi = en
    ? [
        "Label 1% of data manually",
        "Use unsupervised to propagate",
        "90%+ accuracy with 10x less labels",
      ]
    : [
        "Etiquetar 1% de datos manualmente",
        "Usar no supervisado para propagar",
        "90%+ precisión con 10x menos etiquetas",
      ];
  const self = en
    ? [
        '"Predict the next word" (GPT)',
        '"Fill in the blank" (BERT)',
        "Foundation of modern LLMs",
      ]
    : [
        '"Predice la siguiente palabra" (GPT)',
        '"Rellena el espacio" (BERT)',
        "Base de los LLMs modernos",
      ];
  const words = en ? ["The", "cat", "sat"] : ["El", "gato", "duerme"];
  const bullets = (items: string[], x: number, color: string, d: number) =>
    items.map((t, i) => (
      <g key={t}>
        <m.circle
          cx={x}
          cy={276 + i * 30}
          r="3"
          fill={color}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: d + i * 0.15 }}
        />
        <FadeText
          x={x + 12}
          y={280 + i * 30}
          fill={INK.body}
          fontSize="12"
          delay={d + i * 0.15}
        >
          {t}
        </FadeText>
      </g>
    ));
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Modern techniques that combine labeled and unlabeled data"
            : "Técnicas modernas que combinan datos etiquetados y sin etiquetar"
        }
      >
        {en
          ? "Beyond Unsupervised: Hybrid Approaches"
          : "Más Allá: Enfoques Híbridos"}
      </SlideTitle>

      {/* Semi-supervised: two labels spread to their neighbours */}
      <Card
        x={40}
        y={94}
        w={345}
        h={300}
        r={16}
        delay={0.1}
        stroke={GREEN}
        fill="hsl(130,25%,7%)"
      />
      <text
        x="212"
        y="124"
        textAnchor="middle"
        fill={GREEN}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Semi-Supervised" : "Semi-Supervisado"}
      </text>
      <FadeText
        x="212"
        y="156"
        textAnchor="middle"
        fill={INK.body}
        fontSize="12.5"
        delay={0.3}
      >
        {en
          ? "Few labels + lots of unlabeled data"
          : "Pocos etiquetados + muchos sin etiquetar"}
      </FadeText>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const x = 92 + k * 40;
        const labeled = k < 2;
        const d = 0.6 + k * 0.05;
        return (
          <g key={k}>
            <Reveal from="scale" spring delay={d}>
              <circle
                cx={x}
                cy={208}
                r="16"
                fill={INK.panelHi}
                stroke={labeled ? GREEN : INK.stroke}
                strokeWidth="1.5"
              />
              {labeled ? (
                <Tag x={x - 8} y={200} width={16} height={16} color={GREEN} />
              ) : (
                <HelpCircle
                  x={x - 8}
                  y={200}
                  width={16}
                  height={16}
                  color={INK.muted}
                />
              )}
            </Reveal>
            {!labeled && (
              <m.g
                initial={{ opacity: 0, scale: 0.4 }}
                animate={
                  reduced
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [0, 0, 1, 1, 0], scale: [0.4, 0.4, 1, 1, 0.4] }
                }
                transition={
                  reduced
                    ? { delay: 1.4 }
                    : {
                        duration: 4,
                        times: [0, 0.1 + k * 0.07, 0.2 + k * 0.07, 0.9, 1],
                        repeat: Infinity,
                        delay: 1.2,
                      }
                }
              >
                <circle
                  cx={x}
                  cy={208}
                  r="16"
                  fill="hsl(130,35%,14%)"
                  stroke={GREEN}
                  strokeWidth="1.5"
                />
                <Tag x={x - 8} y={200} width={16} height={16} color={GREEN} />
              </m.g>
            )}
          </g>
        );
      })}
      {bullets(semi, 70, GREEN, 1.2)}

      {/* Self-supervised: the data hides a word and learns to fill it */}
      <Card
        x={415}
        y={94}
        w={345}
        h={300}
        r={16}
        delay={0.2}
        stroke={PURPLE}
        fill="hsl(280,25%,8%)"
      />
      <text
        x="587"
        y="124"
        textAnchor="middle"
        fill={PURPLE}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Self-Supervised" : "Auto-Supervisado"}
      </text>
      <FadeText
        x="587"
        y="156"
        textAnchor="middle"
        fill={INK.body}
        fontSize="12.5"
        delay={0.4}
      >
        {en
          ? "Data creates its own labels!"
          : "¡Los datos crean sus propias etiquetas!"}
      </FadeText>
      {words.map((w, i) => {
        const x = 495 + i * 92;
        const masked = i === 2;
        return (
          <g key={w}>
            <Reveal from="scale" spring delay={0.7 + i * 0.15}>
              <rect
                x={x - 40}
                y={192}
                width="80"
                height="32"
                rx="8"
                fill={masked ? "hsl(280,30%,14%)" : INK.panelHi}
                stroke={masked ? PURPLE : INK.stroke}
                strokeDasharray={masked ? "4 3" : undefined}
              />
              {!masked && (
                <text
                  x={x}
                  y={213}
                  textAnchor="middle"
                  fill={INK.text}
                  fontSize="13.5"
                  fontWeight="700"
                >
                  {w}
                </text>
              )}
            </Reveal>
            {masked && (
              <m.text
                x={x}
                y={213}
                textAnchor="middle"
                fill={PURPLE}
                fontSize="13.5"
                fontWeight="800"
                initial={{ opacity: 0 }}
                animate={
                  reduced ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }
                }
                transition={
                  reduced
                    ? { delay: 1.4 }
                    : {
                        duration: 3.2,
                        times: [0, 0.35, 0.45, 0.9, 1],
                        repeat: Infinity,
                        delay: 1.2,
                      }
                }
              >
                {w}
              </m.text>
            )}
          </g>
        );
      })}
      <Reveal from="up" delay={1.1}>
        <Brain x={575} y={232} width={22} height={22} color={PURPLE} />
      </Reveal>
      {bullets(self, 445, PURPLE, 1.4)}

      <Card x={130} y={414} w={540} h={44} r={16} delay={2} stroke={INK.stroke}>
        <Lightbulb x={152} y={427} width={18} height={18} color={GOLD} />
        <text
          x="410"
          y="441"
          textAnchor="middle"
          fill={BLUE}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "Self-supervised learning is how GPT & BERT were trained!"
            : "¡El auto-supervisado es cómo se entrenaron GPT y BERT!"}
        </text>
      </Card>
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
        x={50}
        y={70}
        w={700}
        h={362}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={96}
        y={106}
        dy={49}
        delay={0.4}
        fontSize={14}
        badge={32}
        items={
          en
            ? [
                {
                  icon: Search,
                  text: "Finds patterns without any human labels",
                  color: c,
                },
                {
                  icon: BarChart3,
                  text: "Three types: Clustering, Dimensionality Reduction, Anomaly Detection",
                  color: GREEN,
                },
                {
                  icon: Puzzle,
                  text: "Groups data by similarity — doesn't know what groups mean",
                  color: c,
                },
                {
                  icon: AlertCircle,
                  text: "Detects anomalies (data that doesn't fit any group)",
                  color: RED,
                },
                {
                  icon: ShoppingCart,
                  text: "Used for segmentation, fraud, genomics, topic discovery",
                  color: GOLD,
                },
                {
                  icon: HelpCircle,
                  text: "Ideal when you don't know what categories exist",
                  color: PURPLE,
                },
                {
                  icon: Lightbulb,
                  text: "Often a first step before supervised learning",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: Search,
                  text: "Encuentra patrones sin etiquetas humanas",
                  color: c,
                },
                {
                  icon: BarChart3,
                  text: "Tres tipos: Agrupamiento, Reducción de dimensiones, Anomalías",
                  color: GREEN,
                },
                {
                  icon: Puzzle,
                  text: "Agrupa datos por similitud — no sabe qué significan",
                  color: c,
                },
                {
                  icon: AlertCircle,
                  text: "Detecta anomalías (datos que no encajan en ningún grupo)",
                  color: RED,
                },
                {
                  icon: ShoppingCart,
                  text: "Usado para segmentación, fraude, genómica, temas",
                  color: GOLD,
                },
                {
                  icon: HelpCircle,
                  text: "Ideal cuando no sabes qué categorías existen",
                  color: PURPLE,
                },
                {
                  icon: Lightbulb,
                  text: "Frecuentemente un primer paso antes de supervisado",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
