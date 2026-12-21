import { m } from "motion/react";
import {
  AlertTriangle,
  AudioLines,
  BarChart3,
  Brain,
  Check,
  Cog,
  CreditCard,
  Cat,
  Dog,
  Gamepad2,
  Globe,
  Hospital,
  House,
  Image,
  Lightbulb,
  Mail,
  Package,
  RefreshCw,
  Scale,
  Search,
  Smile,
  Sparkles,
  Tag,
  Target,
  Thermometer,
  Timer,
  TrendingDown,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  DrawLine,
  DrawPath,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const BLUE = "hsl(200,65%,62%)";
const GREEN = "hsl(150,55%,55%)";
const RED = "hsl(0,65%,60%)";
const PURPLE = "hsl(280,55%,68%)";
const GOLD = "hsl(42,80%,60%)";

export function LearnSupervisado() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Supervised Learning" : "Aprendizaje Supervisado"}
      subtitle={
        en
          ? "Teaching the machine with labeled examples"
          : "Enseñar a la máquina con ejemplos etiquetados"
      }
      hue={30}
      sat={90}
      slides={[
        CoreSlide,
        LoopSlide,
        TypesSlide,
        AppsSlide,
        ChallengesSlide,
        ParadigmsSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Arrowhead + line that draws itself, optionally with flowing dots. */
function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  delay,
  dots = true,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  delay: number;
  dots?: boolean;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (s: number) =>
    `${x2 - 9 * Math.cos(a + s)},${y2 - 9 * Math.sin(a + s)}`;
  return (
    <g>
      <DrawLine
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="2.2"
        delay={delay}
        duration={0.4}
      />
      <m.path
        d={`M${head(-0.5)} L${x2},${y2} L${head(0.5)}`}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.35 }}
      />
      {dots && (
        <FlowDots
          path={`M${x1},${y1} L${x2},${y2}`}
          count={2}
          dur={1.2}
          r={3}
          color={color}
          delay={delay + 0.4}
        />
      )}
    </g>
  );
}

/* ───────────── 0. The core idea: a teacher labels, the model learns ───────────── */

function CoreSlide() {
  const { en, tone } = useDeck();
  const examples = [
    { x: 370, icon: Cat, label: en ? "Cat" : "Gato" },
    { x: 480, icon: Dog, label: en ? "Dog" : "Perro" },
    { x: 590, icon: Cat, label: en ? "Cat" : "Gato" },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Like a teacher grading exams — feedback drives learning"
            : "Como un profesor que corrige exámenes — la retroalimentación genera aprendizaje"
        }
      >
        {en ? "The Core Idea" : "La Idea Central"}
      </SlideTitle>

      <Reveal from="scale" delay={0.2}>
        <circle
          cx="150"
          cy="196"
          r="56"
          fill={tone(10)}
          stroke={tone(45)}
          strokeWidth="2"
        />
      </Reveal>
      <Person x={150} y={184} s={0.95} color={tone(40)} delay={0.3} />
      <FadeText
        x="150"
        y="274"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="12.5"
        fontWeight="800"
        delay={0.5}
      >
        {en ? "TEACHER" : "PROFESOR"}
      </FadeText>

      <Arrow x1={214} y1={196} x2={306} y2={196} color={tone(55)} delay={0.6} />
      <FadeText
        x="260"
        y="184"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={0.7}
      >
        {en ? "provides labels" : "da etiquetas"}
      </FadeText>

      {examples.map((ex, i) => {
        const d = 0.8 + i * 0.2;
        return (
          <g key={i}>
            <Card
              x={ex.x - 46}
              y={150}
              w={92}
              h={92}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <Reveal from="scale" spring delay={d + 0.1}>
              <ex.icon
                x={ex.x - 17}
                y={160}
                width={34}
                height={34}
                color={INK.text}
              />
            </Reveal>
            {/* The label gets "stuck" on */}
            <m.g
              initial={{ opacity: 0, x: -80, rotate: -12 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 14,
                delay: d + 0.5,
              }}
            >
              <rect
                x={ex.x - 38}
                y={206}
                width="76"
                height="24"
                rx="12"
                fill={tone(15)}
                stroke={tone(50)}
              />
              <text
                x={ex.x - 6}
                y={223}
                textAnchor="middle"
                fill={tone(72)}
                fontSize="12.5"
                fontWeight="800"
              >
                {ex.label}
              </text>
              <Check
                x={ex.x + 16}
                y={211}
                width={14}
                height={14}
                color={GREEN}
                strokeWidth={3}
              />
            </m.g>
          </g>
        );
      })}

      {examples.map((ex, i) => (
        <DrawLine
          key={i}
          x1={ex.x}
          y1={244}
          x2={480}
          y2={282}
          stroke={tone(40)}
          strokeWidth="1.8"
          delay={1.7 + i * 0.1}
          duration={0.4}
        />
      ))}
      <FlowDots
        path="M370,244 L480,282"
        count={1}
        dur={1.2}
        r={3}
        color={tone(65)}
        delay={2.1}
      />
      <FlowDots
        path="M590,244 L480,282"
        count={1}
        dur={1.2}
        r={3}
        color={tone(65)}
        delay={2.3}
      />

      <Card
        x={330}
        y={284}
        w={300}
        h={56}
        r={14}
        delay={1.9}
        stroke={tone(45)}
        fill={tone(9)}
        glow
      >
        <text x="392" y="318" fill={INK.text} fontSize="14" fontWeight="700">
          {en ? "Model learns patterns" : "Modelo aprende patrones"}
        </text>
      </Card>
      <Pulse scale={1.12} duration={1.6} delay={2.2}>
        <Brain x={350} y={298} width={28} height={28} color={tone(68)} />
      </Pulse>

      <Arrow
        x1={480}
        y1={342}
        x2={480}
        y2={372}
        color={GREEN}
        delay={2.4}
        dots={false}
      />
      <Card
        x={350}
        y={376}
        w={260}
        h={60}
        r={14}
        delay={2.6}
        stroke={GREEN}
        fill="hsl(150,30%,8%)"
      >
        <text
          x="400"
          y="426"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "New image" : "Imagen nueva"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={2.8}>
        <Cat x={386} y={382} width={28} height={28} color={INK.text} />
      </Reveal>
      <Typewriter
        x="460"
        y="413"
        fill={GREEN}
        fontSize="16"
        fontWeight="800"
        delay={3.1}
        speed={14}
        text={en ? "→ Cat!" : "→ ¡Gato!"}
      />

      <FadeText
        x="400"
        y="470"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={3.4}
      >
        {en
          ? "The model generalizes from examples to predict on new, unseen data"
          : "El modelo generaliza a partir de ejemplos para predecir con datos nuevos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The training loop, lighting up step by step ───────────── */

function LoopSlide() {
  const { en, reduced } = useDeck();
  const steps: {
    icon: LucideIcon;
    title: string;
    sub: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Package,
          title: "Input Data",
          sub: "Image of a cat",
          color: BLUE,
        },
        {
          icon: Brain,
          title: "Model Predicts",
          sub: '"Dog?" (wrong!)',
          color: PURPLE,
        },
        { icon: X, title: "Compare", sub: "Prediction ≠ Label", color: RED },
        {
          icon: Cog,
          title: "Adjust Weights",
          sub: "Reduce the error",
          color: GOLD,
        },
      ]
    : [
        {
          icon: Package,
          title: "Dato de Entrada",
          sub: "Imagen de un gato",
          color: BLUE,
        },
        {
          icon: Brain,
          title: "Modelo Predice",
          sub: '"¿Perro?" (¡mal!)',
          color: PURPLE,
        },
        {
          icon: X,
          title: "Comparar",
          sub: "Predicción ≠ Etiqueta",
          color: RED,
        },
        {
          icon: Cog,
          title: "Ajustar Pesos",
          sub: "Reducir el error",
          color: GOLD,
        },
      ];
  const repeat = en ? "Repeat thousands of times" : "Repetir miles de veces";
  // Spinning icon + gap + text, centred as one group (monospaced font: 0.6em per glyph at 13.5px)
  const repeatX = 400 - (24 + repeat.length * 13.5 * 0.6) / 2;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How the model learns step by step"
            : "Cómo aprende el modelo paso a paso"
        }
      >
        {en ? "The Training Loop" : "El Ciclo de Entrenamiento"}
      </SlideTitle>
      {steps.map((s, i) => {
        const x = 110 + i * 193;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.title}>
            <Card
              x={x - 82}
              y={100}
              w={164}
              h={124}
              r={14}
              delay={d}
              stroke={s.color}
            >
              <text
                x={x}
                y="186"
                textAnchor="middle"
                fill={INK.text}
                fontSize="13.5"
                fontWeight="800"
              >
                {s.title}
              </text>
              <text
                x={x}
                y="206"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {s.sub}
              </text>
            </Card>
            {/* Highlight that travels around the loop forever */}
            {!reduced && (
              <m.rect
                x={x - 82}
                y={100}
                width="164"
                height="124"
                rx="14"
                fill="none"
                stroke={s.color}
                strokeWidth="3"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 2, 3, 4].map((k) => (k % 4 === i ? 1 : 0)),
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 1.6,
                }}
              />
            )}
            <IconBadge
              icon={s.icon}
              x={x}
              y={140}
              size={40}
              color={s.color}
              delay={d + 0.15}
              ripple={false}
            />
            {i < 3 && (
              <Arrow
                x1={x + 84}
                y1={162}
                x2={x + 108}
                y2={162}
                color={s.color}
                delay={d + 0.3}
                dots={false}
              />
            )}
          </g>
        );
      })}

      <DrawPath
        d="M689,226 Q689,290 400,290 Q110,290 110,226"
        fill="none"
        stroke={GREEN}
        strokeWidth="2"
        strokeDasharray="6 5"
        delay={1.4}
        duration={1}
      />
      <FlowDots
        path="M689,226 Q689,290 400,290 Q110,290 110,226"
        count={3}
        dur={2.4}
        r={3.5}
        color={GREEN}
        delay={2.2}
      />
      <Reveal from="up" delay={2}>
        <m.g
          style={{ transformOrigin: "50% 50%" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <RefreshCw x={repeatX} y={300} width={16} height={16} color={GREEN} />
        </m.g>
        <text
          x={repeatX + 24}
          y="313"
          fill={GREEN}
          fontSize="13.5"
          fontWeight="800"
        >
          {repeat}
        </text>
      </Reveal>

      <Card
        x={120}
        y={330}
        w={560}
        h={96}
        r={16}
        delay={2.4}
        stroke={GREEN}
        fill="hsl(150,30%,7%)"
      >
        <text
          x="400"
          y="360"
          textAnchor="middle"
          fill={GREEN}
          fontSize="15"
          fontWeight="800"
        >
          {en ? "After training:" : "Después del entrenamiento:"}
        </text>
      </Card>
      {[
        { x: 220, icon: Cat, text: en ? '"Cat!"' : '"¡Gato!"' },
        { x: 470, icon: Dog, text: en ? '"Dog!"' : '"¡Perro!"' },
      ].map((r, i) => {
        const d = 2.8 + i * 0.3;
        return (
          <g key={i}>
            <Reveal from="scale" spring delay={d}>
              <r.icon
                x={r.x - 14}
                y={378}
                width={28}
                height={28}
                color={INK.text}
              />
            </Reveal>
            <Arrow
              x1={r.x + 22}
              y1={392}
              x2={r.x + 52}
              y2={392}
              color={INK.muted}
              delay={d + 0.1}
              dots={false}
            />
            <FadeText
              x={r.x + 62}
              y={397}
              fill={GREEN}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.3}
            >
              {r.text}
            </FadeText>
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: d + 0.5,
              }}
            >
              <Check
                x={r.x + 62 + r.text.length * 14 * 0.6 + 8}
                y={383}
                width={18}
                height={18}
                color={GREEN}
                strokeWidth={3}
              />
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="466"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13"
        delay={3.4}
      >
        {en
          ? "This process is called backpropagation — adjusting weights to minimize error"
          : "Este proceso se llama backpropagation — ajustar pesos para minimizar el error"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Classification vs Regression ───────────── */

function TypesSlide() {
  const { en, tone, reduced } = useDeck();
  const cls: { icon: LucideIcon; text: string }[] = en
    ? [
        { icon: Mail, text: "Spam or Not Spam" },
        { icon: Hospital, text: "Benign or Malignant" },
        { icon: Image, text: "Cat, Dog, or Bird" },
        { icon: Smile, text: "Positive or Negative sentiment" },
      ]
    : [
        { icon: Mail, text: "Spam o No Spam" },
        { icon: Hospital, text: "Benigno o Maligno" },
        { icon: Image, text: "Gato, Perro o Pájaro" },
        { icon: Smile, text: "Sentimiento Positivo o Negativo" },
      ];
  const reg: { icon: LucideIcon; text: string }[] = en
    ? [
        { icon: House, text: "House price: $425,000" },
        { icon: Thermometer, text: "Temperature: 23.5°C" },
        { icon: BarChart3, text: "Stock price: $182.30" },
        { icon: Timer, text: "Delivery time: 35 min" },
      ]
    : [
        { icon: House, text: "Precio de casa: $425,000" },
        { icon: Thermometer, text: "Temperatura: 23.5°C" },
        { icon: BarChart3, text: "Precio de acción: $182.30" },
        { icon: Timer, text: "Tiempo de entrega: 35 min" },
      ];
  const clusterA = [
    [110, 200],
    [126, 182],
    [140, 214],
    [100, 226],
    [150, 192],
    [124, 236],
  ];
  const clusterB = [
    [290, 182],
    [310, 204],
    [278, 214],
    [320, 230],
    [300, 170],
    [270, 238],
  ];
  const regPts = [
    [470, 236],
    [500, 226],
    [530, 222],
    [560, 206],
    [590, 202],
    [620, 186],
    [650, 182],
    [680, 170],
    [710, 164],
  ];
  const list = (
    items: { icon: LucideIcon; text: string }[],
    x: number,
    color: string,
    d: number,
  ) =>
    items.map((it, i) => (
      <g key={it.text}>
        <Reveal from="scale" delay={d + i * 0.15}>
          <it.icon
            x={x}
            y={266 + i * 30}
            width={17}
            height={17}
            color={color}
          />
        </Reveal>
        <FadeText
          x={x + 26}
          y={279 + i * 30}
          fill={INK.body}
          fontSize="12.5"
          delay={d + i * 0.15 + 0.05}
        >
          {it.text}
        </FadeText>
      </g>
    ));
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Classification (categories) vs. Regression (numbers)"
            : "Clasificación (categorías) vs. Regresión (números)"
        }
      >
        {en ? "Two Types of Tasks" : "Dos Tipos de Tareas"}
      </SlideTitle>
      {/* Classification */}
      <Card
        x={50}
        y={92}
        w={330}
        h={334}
        r={16}
        delay={0.1}
        stroke={BLUE}
        fill="hsl(200,30%,7%)"
      />
      <Tag x={124} y={103} width={18} height={18} color={BLUE} />
      <text
        x="225"
        y="118"
        textAnchor="middle"
        fill={BLUE}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Classification" : "Clasificación"}
      </text>
      <FadeText
        x="215"
        y="144"
        textAnchor="middle"
        fill={INK.body}
        fontSize="12.5"
        fontStyle="italic"
        delay={0.3}
      >
        {en
          ? '"What category does this belong to?"'
          : '"¿A qué categoría pertenece?"'}
      </FadeText>
      <DrawLine
        x1={205}
        y1={160}
        x2={225}
        y2={250}
        stroke={INK.muted}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={0.8}
        duration={0.6}
      />
      {clusterA.map(([x, y], i) => (
        <m.circle
          key={`a${i}`}
          cx={x}
          cy={y}
          r="5"
          fill={BLUE}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.4 + i * 0.05 }}
        />
      ))}
      {clusterB.map(([x, y], i) => (
        <m.circle
          key={`b${i}`}
          cx={x}
          cy={y}
          r="5"
          fill={tone(60)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5 + i * 0.05 }}
        />
      ))}
      {/* A new point drops in and gets its class */}
      <m.circle
        cx={135}
        cy={168}
        r="7"
        stroke={INK.text}
        strokeWidth="2"
        initial={{ opacity: 0, y: -10, fill: INK.panelHi }}
        animate={
          reduced
            ? { opacity: 1, y: 40, fill: BLUE }
            : {
                opacity: [0, 1, 1, 1, 0],
                y: [-10, -10, 40, 40, 40],
                fill: [INK.panelHi, INK.panelHi, INK.panelHi, BLUE, BLUE],
              }
        }
        transition={
          reduced
            ? { delay: 1.2 }
            : {
                duration: 3,
                times: [0, 0.15, 0.5, 0.65, 1],
                repeat: Infinity,
                repeatDelay: 0.6,
                delay: 1.2,
              }
        }
      />
      {list(cls, 74, BLUE, 1)}
      <FadeText
        x="215"
        y="406"
        textAnchor="middle"
        fill={BLUE}
        fontSize="12.5"
        fontWeight="700"
        delay={1.8}
      >
        {en ? "Output: discrete label" : "Salida: etiqueta discreta"}
      </FadeText>

      {/* Regression */}
      <Card
        x={420}
        y={92}
        w={330}
        h={334}
        r={16}
        delay={0.2}
        stroke={GREEN}
        fill="hsl(150,30%,7%)"
      />
      <TrendingUp x={510} y={103} width={18} height={18} color={GREEN} />
      <text
        x="595"
        y="118"
        textAnchor="middle"
        fill={GREEN}
        fontSize="15.5"
        fontWeight="900"
      >
        {en ? "Regression" : "Regresión"}
      </text>
      <FadeText
        x="585"
        y="144"
        textAnchor="middle"
        fill={INK.body}
        fontSize="12.5"
        fontStyle="italic"
        delay={0.4}
      >
        {en ? '"What number will it be?"' : '"¿Qué número será?"'}
      </FadeText>
      <line x1="456" y1="250" x2="726" y2="250" stroke={INK.stroke} />
      <line x1="456" y1="250" x2="456" y2="158" stroke={INK.stroke} />
      {regPts.map(([x, y], i) => (
        <m.circle
          key={i}
          cx={x}
          cy={y + (i % 2 ? 6 : -6)}
          r="4.5"
          fill={GREEN}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5 + i * 0.05 }}
        />
      ))}
      <DrawLine
        x1={462}
        y1={240}
        x2={720}
        y2={162}
        stroke={tone(65)}
        strokeWidth="2.5"
        delay={1.1}
        duration={0.8}
      />
      {/* A probe slides along the fitted line */}
      <m.g
        initial={{ opacity: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : { opacity: 1, x: [0, 200, 0], y: [0, -60.5, 0] }
        }
        transition={
          reduced
            ? { delay: 1.8 }
            : {
                opacity: { delay: 1.8 },
                x: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.8,
                },
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.8,
                },
              }
        }
      >
        <line
          x1="490"
          y1="232"
          x2="490"
          y2="250"
          stroke={tone(65)}
          strokeDasharray="3 3"
        />
        <circle
          cx="490"
          cy="232"
          r="6"
          fill={tone(70)}
          stroke={INK.bg}
          strokeWidth="2"
        />
      </m.g>
      {list(reg, 444, GREEN, 1.2)}
      <FadeText
        x="585"
        y="406"
        textAnchor="middle"
        fill={GREEN}
        fontSize="12.5"
        fontWeight="700"
        delay={2}
      >
        {en ? "Output: continuous number" : "Salida: número continuo"}
      </FadeText>

      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14.5"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "Both use labeled data — the difference is the type of output"
          : "Ambas usan datos etiquetados — la diferencia es el tipo de salida"}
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
          icon: Mail,
          title: "Email Spam Filter",
          desc: "Gmail classifies millions of emails daily",
          stat: "99.9% accuracy",
          color: BLUE,
        },
        {
          icon: Hospital,
          title: "Medical Diagnosis",
          desc: "Detects tumors in X-rays and MRIs",
          stat: "Rivals expert doctors",
          color: RED,
        },
        {
          icon: CreditCard,
          title: "Credit Scoring",
          desc: "Banks predict default probability",
          stat: "Used for every loan",
          color: GREEN,
        },
        {
          icon: Target,
          title: "Recommendations",
          desc: "Netflix, Spotify predict what you'll like",
          stat: "80% of Netflix views",
          color: PURPLE,
        },
        {
          icon: AudioLines,
          title: "Voice Assistants",
          desc: "Siri, Alexa convert speech to text",
          stat: "Billions of queries/day",
          color: GOLD,
        },
      ]
    : [
        {
          icon: Mail,
          title: "Filtro de Spam",
          desc: "Gmail clasifica millones de emails diariamente",
          stat: "99.9% de precisión",
          color: BLUE,
        },
        {
          icon: Hospital,
          title: "Diagnóstico Médico",
          desc: "Detecta tumores en radiografías y resonancias",
          stat: "Rivaliza con médicos expertos",
          color: RED,
        },
        {
          icon: CreditCard,
          title: "Scoring Crediticio",
          desc: "Bancos predicen probabilidad de impago",
          stat: "Usado en cada préstamo",
          color: GREEN,
        },
        {
          icon: Target,
          title: "Recomendaciones",
          desc: "Netflix, Spotify predicen lo que te gustará",
          stat: "80% de vistas en Netflix",
          color: PURPLE,
        },
        {
          icon: AudioLines,
          title: "Asistentes de Voz",
          desc: "Siri, Alexa convierten voz a texto",
          stat: "Billones de consultas/día",
          color: GOLD,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "Real-World Applications" : "Aplicaciones en el Mundo Real"}
      </SlideTitle>
      {apps.map((a, i) => {
        const y = 76 + i * 70;
        const d = 0.2 + i * 0.2;
        const pillW = a.stat.length * 7.4 + 26;
        return (
          <g key={a.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={60}
              r={14}
              delay={d}
              stroke={a.color}
            />
            <IconBadge
              icon={a.icon}
              x={78}
              y={y + 30}
              size={38}
              color={a.color}
              delay={d + 0.1}
            />
            <FadeText
              x="112"
              y={y + 25}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {a.title}
            </FadeText>
            <FadeText
              x="112"
              y={y + 45}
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
                x={744 - pillW}
                y={y + 16}
                width={pillW}
                height="28"
                rx="14"
                fill={INK.panelHi}
                stroke={a.color}
              />
              <text
                x={744 - pillW / 2}
                y={y + 35}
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
      <FadeText
        x="400"
        y="456"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={1.6}
      >
        {en
          ? "Supervised learning is the most widely used type of ML in production"
          : "El aprendizaje supervisado es el tipo de ML más usado en producción"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Key challenges, each with its own mini scene ───────────── */

function ChallengesSlide() {
  const { en, reduced } = useDeck();
  const items: {
    icon: LucideIcon;
    title: string;
    desc: string;
    detail: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Tag,
          title: "Labeling Cost",
          desc: "Humans must label thousands/millions of examples",
          detail: "Medical images need expert doctors to label",
          color: GOLD,
        },
        {
          icon: TrendingDown,
          title: "Overfitting",
          desc: "Model memorizes training data instead of learning patterns",
          detail: "Performs great on training data, fails on new data",
          color: RED,
        },
        {
          icon: Scale,
          title: "Bias in Data",
          desc: "If training data is biased, the model will be too",
          detail: "Facial recognition failing on certain demographics",
          color: PURPLE,
        },
        {
          icon: BarChart3,
          title: "Data Quality",
          desc: "Garbage in = garbage out",
          detail: "Mislabeled or noisy data leads to poor models",
          color: BLUE,
        },
      ]
    : [
        {
          icon: Tag,
          title: "Costo de Etiquetado",
          desc: "Humanos deben etiquetar miles/millones de ejemplos",
          detail: "Imágenes médicas necesitan médicos expertos",
          color: GOLD,
        },
        {
          icon: TrendingDown,
          title: "Sobreajuste (Overfitting)",
          desc: "El modelo memoriza los datos en vez de aprender patrones",
          detail: "Funciona perfecto en entrenamiento, falla con datos nuevos",
          color: RED,
        },
        {
          icon: Scale,
          title: "Sesgo en los Datos",
          desc: "Si los datos están sesgados, el modelo también lo estará",
          detail: "Reconocimiento facial fallando en ciertas demografías",
          color: PURPLE,
        },
        {
          icon: BarChart3,
          title: "Calidad de Datos",
          desc: "Basura entra = basura sale",
          detail: "Datos mal etiquetados producen modelos pobres",
          color: BLUE,
        },
      ];
  const scene = (i: number, y: number, d: number) => {
    const cx = 680;
    const cy = y + 41;
    if (i === 0)
      // Tags keep piling up
      return [0, 1, 2, 3].map((k) => (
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
                  duration: 3,
                  times: [0, 0.2, 0.85, 1],
                  repeat: Infinity,
                  delay: d + k * 0.35,
                }
          }
        >
          <Tag
            x={cx - 40 + k * 18}
            y={cy - 6 - (k % 2) * 10}
            width={20}
            height={20}
            color={GOLD}
          />
        </m.g>
      ));
    if (i === 1)
      // A curve that wiggles through every point
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <circle
              key={k}
              cx={cx - 50 + k * 20}
              cy={cy + (k % 2 ? -12 : 10) - k * 2}
              r="3.5"
              fill={INK.body}
            />
          ))}
          <DrawPath
            d={`M${cx - 50},${cy + 10} C${cx - 42},${cy - 30} ${cx - 38},${cy - 30} ${cx - 30},${cy - 14} S${cx - 18},${cy + 30} ${cx - 10},${cy + 6} S${cx + 2},${cy - 34} ${cx + 10},${cy - 18} S${cx + 22},${cy + 22} ${cx + 30},${cy + 2} S${cx + 42},${cy - 34} ${cx + 50},${cy - 22}`}
            fill="none"
            stroke={RED}
            strokeWidth="2"
            delay={d + 0.3}
            duration={1.4}
          />
        </g>
      );
    if (i === 2)
      // A tipped scale rocking
      return (
        <m.g
          style={{ transformOrigin: "50% 50%" }}
          animate={reduced ? { rotate: -12 } : { rotate: [-14, -6, -14] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Scale
            x={cx - 18}
            y={cy - 18}
            width={36}
            height={36}
            color={PURPLE}
          />
        </m.g>
      );
    // Noisy dots in, noisy dots out
    return (
      <g>
        <rect
          x={cx - 14}
          y={cy - 14}
          width="28"
          height="28"
          rx="6"
          fill={INK.panelHi}
          stroke={BLUE}
        />
        <Brain x={cx - 9} y={cy - 9} width={18} height={18} color={BLUE} />
        <FlowDots
          path={`M${cx - 60},${cy} L${cx - 16},${cy}`}
          count={3}
          dur={1.4}
          r={3}
          color={INK.muted}
          delay={d}
        />
        <FlowDots
          path={`M${cx + 16},${cy} L${cx + 60},${cy}`}
          count={3}
          dur={1.4}
          r={3}
          color={INK.muted}
          delay={d + 0.7}
        />
      </g>
    );
  };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What can go wrong with supervised learning?"
            : "¿Qué puede salir mal con el aprendizaje supervisado?"
        }
      >
        {en ? "Key Challenges" : "Desafíos Clave"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 96 + i * 92;
        const d = 0.2 + i * 0.3;
        return (
          <g key={it.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={82}
              r={14}
              delay={d}
              stroke={it.color}
            />
            <IconBadge
              icon={it.icon}
              x={80}
              y={y + 41}
              size={40}
              color={it.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="116"
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {it.title}
            </FadeText>
            <FadeText
              x="116"
              y={y + 47}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {it.desc}
            </FadeText>
            <FadeText
              x="116"
              y={y + 66}
              fill={INK.muted}
              fontSize="12"
              fontStyle="italic"
              delay={d + 0.25}
            >
              {it.detail}
            </FadeText>
            <line
              x1="600"
              y1={y + 12}
              x2="600"
              y2={y + 70}
              stroke={INK.stroke}
            />
            {scene(i, y, d + 0.3)}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Supervised vs other paradigms ───────────── */

function ParadigmsSlide() {
  const { en, tone, reduced } = useDeck();
  const rows: {
    icon: LucideIcon;
    title: string;
    desc: string;
    strength: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Tag,
          title: "Supervised",
          desc: "Learns from labeled data (input → correct answer)",
          strength: "Highest accuracy when labels are available",
          color: tone(60),
        },
        {
          icon: Search,
          title: "Unsupervised",
          desc: "Finds patterns in unlabeled data (no answers given)",
          strength: "Discovers hidden structure without human effort",
          color: BLUE,
        },
        {
          icon: Gamepad2,
          title: "Reinforcement",
          desc: "Learns by trial and error with rewards/penalties",
          strength: "Best for sequential decision-making tasks",
          color: GREEN,
        },
      ]
    : [
        {
          icon: Tag,
          title: "Supervisado",
          desc: "Aprende de datos etiquetados (entrada → respuesta correcta)",
          strength: "Mayor precisión cuando hay etiquetas disponibles",
          color: tone(60),
        },
        {
          icon: Search,
          title: "No Supervisado",
          desc: "Encuentra patrones en datos sin etiquetar (sin respuestas)",
          strength: "Descubre estructura oculta sin esfuerzo humano",
          color: BLUE,
        },
        {
          icon: Gamepad2,
          title: "Por Refuerzo",
          desc: "Aprende por prueba y error con premios/castigos",
          strength: "Mejor para tareas de decisiones secuenciales",
          color: GREEN,
        },
      ];
  const loop = (dur: number) => ({
    duration: dur,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const,
  });
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How does it compare to Unsupervised and Reinforcement Learning?"
            : "¿Cómo se compara con No Supervisado y por Refuerzo?"
        }
      >
        {en
          ? "Supervised vs. Other Paradigms"
          : "Supervisado vs. Otros Paradigmas"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 94 + i * 120;
        const d = 0.2 + i * 0.35;
        const cx = 120;
        const cy = y + 54;
        return (
          <g key={r.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={106}
              r={16}
              delay={d}
              stroke={r.color}
              glow={i === 0}
            />
            <rect
              x={cx - 52}
              y={y + 12}
              width="104"
              height="82"
              rx="12"
              fill={INK.panelHi}
            />
            {i === 0 && (
              <g>
                <Cat
                  x={cx - 30}
                  y={cy - 22}
                  width={30}
                  height={30}
                  color={INK.text}
                />
                <m.g
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                    delay: d + 0.5,
                  }}
                >
                  <rect
                    x={cx - 4}
                    y={cy + 4}
                    width="40"
                    height="18"
                    rx="9"
                    fill={tone(18)}
                    stroke={r.color}
                  />
                  <Tag
                    x={cx + 10}
                    y={cy + 7}
                    width={12}
                    height={12}
                    color={r.color}
                  />
                </m.g>
              </g>
            )}
            {i === 1 &&
              [0, 1, 2, 3, 4, 5].map((k) => {
                const group = k % 2;
                const tx = group ? cx + 22 : cx - 22;
                const ty = cy + ((k >> 1) - 1) * 12;
                const sx = cx - 40 + ((k * 29) % 80);
                const sy = cy - 26 + ((k * 17) % 52);
                return (
                  <m.circle
                    key={k}
                    r="5"
                    fill={group ? BLUE : "hsl(200,40%,45%)"}
                    initial={{ cx: sx, cy: sy }}
                    animate={
                      reduced
                        ? { cx: tx, cy: ty }
                        : { cx: [sx, tx], cy: [sy, ty] }
                    }
                    transition={
                      reduced ? undefined : { ...loop(2.4), delay: d + 0.4 }
                    }
                  />
                );
              })}
            {i === 2 && (
              <g>
                <Sparkles
                  x={cx + 22}
                  y={cy - 30}
                  width={22}
                  height={22}
                  color={GOLD}
                />
                <m.circle
                  r="7"
                  fill={GREEN}
                  initial={{ cx: cx - 34, cy: cy + 22 }}
                  animate={
                    reduced
                      ? { cx: cx + 33, cy: cy - 19 }
                      : {
                          cx: [cx - 34, cx - 34, cx, cx, cx + 33],
                          cy: [cy + 22, cy - 2, cy - 2, cy - 19, cy - 19],
                        }
                  }
                  transition={
                    reduced
                      ? undefined
                      : {
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 0.6,
                          delay: d + 0.4,
                        }
                  }
                />
              </g>
            )}
            <FadeText
              x="196"
              y={y + 32}
              fill={INK.text}
              fontSize="15.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {r.title}
            </FadeText>
            <FadeText
              x="196"
              y={y + 56}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {r.desc}
            </FadeText>
            <Reveal from="left" delay={d + 0.3}>
              <Sparkles
                x={196}
                y={y + 73}
                width={13}
                height={13}
                color={r.color}
              />
              <text
                x="216"
                y={y + 84}
                fill={r.color}
                fontSize="12.5"
                fontWeight="700"
              >
                {r.strength}
              </text>
            </Reveal>
            {i === 0 && (
              <m.text
                x="744"
                y={y + 26}
                textAnchor="end"
                fill={r.color}
                fontSize="12.5"
                fontWeight="900"
                initial={{ opacity: 0 }}
                animate={
                  reduced ? { opacity: 1 } : { opacity: 1, x: [0, -6, 0] }
                }
                transition={
                  reduced
                    ? { delay: 1 }
                    : {
                        opacity: { delay: 1 },
                        x: { duration: 1.2, repeat: Infinity, delay: 1 },
                      }
                }
              >
                {en ? "← YOU ARE HERE" : "← ESTÁS AQUÍ"}
              </m.text>
            )}
          </g>
        );
      })}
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
        y={70}
        w={680}
        h={362}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={108}
        y={106}
        dy={49}
        delay={0.4}
        fontSize={14.5}
        badge={32}
        items={
          en
            ? [
                {
                  icon: Tag,
                  text: "Trained with data + labels (correct answers)",
                  color: c,
                },
                {
                  icon: RefreshCw,
                  text: "Training loop: predict → compare → adjust → repeat",
                  color: GREEN,
                },
                {
                  icon: BarChart3,
                  text: "Two types: Classification (categories) & Regression (numbers)",
                  color: BLUE,
                },
                {
                  icon: Target,
                  text: "Can generalize to predict on new, unseen data",
                  color: c,
                },
                {
                  icon: Globe,
                  text: "Used in spam filters, medical diagnosis, recommendations",
                  color: PURPLE,
                },
                {
                  icon: AlertTriangle,
                  text: "Challenges: labeling cost, overfitting, data bias",
                  color: RED,
                },
                {
                  icon: Lightbulb,
                  text: "Most common type of ML deployed in production",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: Tag,
                  text: "Se entrena con datos + etiquetas (respuestas correctas)",
                  color: c,
                },
                {
                  icon: RefreshCw,
                  text: "Ciclo: predecir → comparar → ajustar → repetir",
                  color: GREEN,
                },
                {
                  icon: BarChart3,
                  text: "Dos tipos: Clasificación (categorías) y Regresión (números)",
                  color: BLUE,
                },
                {
                  icon: Target,
                  text: "Puede generalizar para predecir con datos nuevos",
                  color: c,
                },
                {
                  icon: Globe,
                  text: "Usado en spam, diagnóstico médico, recomendaciones",
                  color: PURPLE,
                },
                {
                  icon: AlertTriangle,
                  text: "Desafíos: costo de etiquetado, sobreajuste, sesgo",
                  color: RED,
                },
                {
                  icon: Lightbulb,
                  text: "El tipo de ML más común en producción",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
