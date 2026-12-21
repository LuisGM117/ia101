import type { ReactNode } from "react";
import { m } from "motion/react";
import {
  BarChart3,
  Binary,
  Bot,
  Brain,
  CheckCircle2,
  Database,
  FileText,
  Fish,
  Hexagon,
  Link2,
  Lock,
  Palette,
  RefreshCw,
  Rocket,
  Ruler,
  Search,
  Target,
  TreePine,
  User,
  X,
  Check,
  Zap,
  BookOpen,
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
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(130,60%,55%)";
const RED = "hsl(0,65%,60%)";
const GOLD = "hsl(42,80%,60%)";
const BLUE = "hsl(205,70%,62%)";

export function LearnBDVectorial() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Vector Database" : "Base de Datos Vectorial"}
      subtitle={
        en
          ? "Store and search by meaning, not keywords"
          : "Almacenar y buscar por significado, no por palabras"
      }
      hue={170}
      sat={70}
      slides={[
        VersusSlide,
        HowSlide,
        IndexSlide,
        RagSlide,
        PopularSlide,
        WhenSlide,
        SummarySlide,
      ]}
    />
  );
}

/** A database cylinder that breathes. (x, y) is the center of its top. */
function Cylinder({
  x,
  y,
  w = 70,
  h = 80,
  color,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color: string;
  delay?: number;
  children?: ReactNode;
}) {
  const rx = w / 2;
  return (
    <Reveal from="scale" spring delay={delay}>
      <Pulse scale={1.03} duration={2.8} delay={delay}>
        <path
          d={`M${x - rx},${y} v${h} a${rx},12 0 0 0 ${w},0 v-${h}`}
          fill={INK.panel}
          stroke={color}
          strokeWidth="2"
        />
        <ellipse
          cx={x}
          cy={y}
          rx={rx}
          ry="12"
          fill={INK.panelHi}
          stroke={color}
          strokeWidth="2"
        />
        <path
          d={`M${x - rx},${y + h / 3} a${rx},12 0 0 0 ${w},0`}
          fill="none"
          stroke={color}
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <path
          d={`M${x - rx},${y + (2 * h) / 3} a${rx},12 0 0 0 ${w},0`}
          fill="none"
          stroke={color}
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        {children}
      </Pulse>
    </Reveal>
  );
}

/* ───────────── 0. Traditional DB vs vector DB ───────────── */

function VersusSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const rows = [
    { id: "1", name: en ? "cat" : "gato", cat: "animal" },
    { id: "2", name: en ? "dog" : "perro", cat: "animal" },
    { id: "3", name: en ? "car" : "auto", cat: en ? "vehicle" : "vehículo" },
  ];
  const pts = [
    { x: 560, y: 204, l: en ? "cat" : "gato", near: true },
    { x: 582, y: 232, l: en ? "feline" : "felino", near: true },
    { x: 538, y: 246, l: en ? "kitten" : "gatito", near: true },
    { x: 628, y: 292, l: en ? "car" : "auto", near: false },
  ];
  const query = { x: 556, y: 228 };
  return (
    <g>
      <SlideTitle>
        {en ? "Traditional DB vs Vector DB" : "BD Tradicional vs BD Vectorial"}
      </SlideTitle>

      {/* Traditional: exact text match */}
      <Card
        x={40}
        y={76}
        w={340}
        h={300}
        r={16}
        delay={0.2}
        stroke={INK.stroke}
      >
        <text
          x="210"
          y="106"
          textAnchor="middle"
          fill={INK.text}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "Traditional (SQL)" : "Tradicional (SQL)"}
        </text>
        <rect
          x="70"
          y="122"
          width="280"
          height="30"
          rx="5"
          fill={INK.panelHi}
        />
        <text x="104" y="142" fill={INK.muted} fontSize="12.5" fontWeight="700">
          ID
        </text>
        <text x="150" y="142" fill={INK.muted} fontSize="12.5" fontWeight="700">
          {en ? "Name" : "Nombre"}
        </text>
        <text x="250" y="142" fill={INK.muted} fontSize="12.5" fontWeight="700">
          {en ? "Category" : "Categoría"}
        </text>
        {rows.map((r, i) => (
          <g key={r.id}>
            <rect
              x="70"
              y={154 + i * 30}
              width="280"
              height="30"
              fill={i % 2 ? INK.panel : "hsl(0,0%,12%)"}
            />
            <text x="104" y={174 + i * 30} fill={INK.body} fontSize="12.5">
              {r.id}
            </text>
            <text x="150" y={174 + i * 30} fill={INK.body} fontSize="12.5">
              {r.name}
            </text>
            <text x="250" y={174 + i * 30} fill={INK.body} fontSize="12.5">
              {r.cat}
            </text>
          </g>
        ))}
      </Card>
      {/* A scanner looks for the exact word, row by row */}
      <m.rect
        x="70"
        y="154"
        width="280"
        height="30"
        fill={tone(50, 0.18)}
        stroke={tone(55)}
        strokeWidth="1"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: [0, 30, 60, 0] }}
        transition={{
          opacity: { delay: 1.4 },
          y: { duration: 2.4, delay: 1.4, repeat: Infinity, repeatDelay: 0.6 },
        }}
      />
      <Typewriter
        x="210"
        y="272"
        textAnchor="middle"
        fill={tone(70)}
        fontSize="13"
        fontFamily="monospace"
        delay={0.8}
        speed={30}
        text={`WHERE name = "${en ? "cat" : "gato"}"`}
      />
      <Reveal from="up" delay={2}>
        <rect
          x="58"
          y="296"
          width="304"
          height="34"
          rx="8"
          fill="hsl(0,45%,10%)"
          stroke={RED}
          strokeOpacity="0.6"
        />
        <X x={70} y={304} width={18} height={18} color={RED} strokeWidth={3} />
        <text
          x="222"
          y="318"
          textAnchor="middle"
          fill={RED}
          fontSize="12.5"
          fontWeight="600"
        >
          {en
            ? 'Can\'t find "feline" or "kitten"'
            : 'No encuentra "felino" ni "gatito"'}
        </text>
      </Reveal>

      {/* Vector DB: proximity search */}
      <Card
        x={420}
        y={76}
        w={340}
        h={300}
        r={16}
        delay={0.5}
        stroke={tone(45)}
        fill={tone(6)}
      >
        <text
          x="590"
          y="106"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "Vector DB" : "BD Vectorial"}
        </text>
      </Card>
      <Reveal from="scale" delay={0.8}>
        <circle
          cx="590"
          cy="234"
          r="96"
          fill={tone(4)}
          stroke={tone(22)}
          strokeDasharray="3 4"
        />
      </Reveal>
      {pts.map((p, i) => (
        <Reveal key={p.l} from="scale" spring delay={1 + i * 0.15}>
          <m.circle
            cx={p.x}
            cy={p.y}
            r="5"
            fill={p.near ? tone(60) : INK.dim}
            filter={p.near ? `url(#${ids.glow})` : undefined}
            animate={
              p.near && !reduced
                ? { fill: [tone(60), GREEN, GREEN, tone(60)] }
                : undefined
            }
            transition={{
              duration: 3,
              delay: 2,
              repeat: Infinity,
              times: [0, 0.2, 0.8, 1],
            }}
          />
          <text x={p.x + 10} y={p.y + 4} fill={INK.body} fontSize="12">
            {p.l}
          </text>
        </Reveal>
      ))}
      {/* The query lands and its search radius sweeps the neighbourhood */}
      <Reveal from="scale" spring delay={1.7}>
        <circle
          cx={query.x}
          cy={query.y}
          r="5"
          fill={GOLD}
          filter={`url(#${ids.glow})`}
        />
      </Reveal>
      {!reduced && (
        <m.circle
          cx={query.x}
          cy={query.y}
          r="40"
          fill={GOLD}
          fillOpacity="0.08"
          stroke={GOLD}
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 1], opacity: [0, 1, 0] }}
          transition={{
            duration: 3,
            delay: 2,
            repeat: Infinity,
            times: [0, 0.4, 1],
          }}
        />
      )}
      <Reveal from="up" delay={2.3}>
        <rect
          x="428"
          y="342"
          width="324"
          height="26"
          rx="8"
          fill="hsl(130,40%,9%)"
          stroke={GREEN}
          strokeOpacity="0.6"
        />
        <Check
          x={440}
          y={346}
          width={18}
          height={18}
          color={GREEN}
          strokeWidth={3}
        />
        <text x="466" y="360" fill={GREEN} fontSize="12" fontWeight="600">
          {en
            ? 'Finds "feline", "kitten", "kitty"'
            : 'Encuentra "felino", "gatito", "minino"'}
        </text>
      </Reveal>

      <FadeText
        x="400"
        y="424"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2.6}
      >
        {en
          ? "Search by proximity in space, not exact text"
          : "Busca por cercanía en el espacio, no por texto exacto"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. How does it work? ───────────── */

function HowSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const stages: { icon: LucideIcon; title: string; desc: string }[] = [
    {
      icon: FileText,
      title: en ? "Text" : "Texto",
      desc: en ? '"Train a dog?"' : '"¿Entrenar perro?"',
    },
    {
      icon: Brain,
      title: en ? "Embedding Model" : "Modelo Embedding",
      desc: en ? "Converts to numbers" : "Convierte a números",
    },
    { icon: Binary, title: "Vector", desc: "[0.23, -0.87, ...]" },
    {
      icon: Database,
      title: en ? "Store" : "Almacenar",
      desc: en ? "Indexed in DB" : "Indexado en BD",
    },
  ];
  const steps = [
    {
      icon: Search,
      text: en
        ? "Your question becomes a vector"
        : "Tu pregunta se convierte en vector",
    },
    {
      icon: Ruler,
      text: en
        ? "Compare against all stored vectors"
        : "Compara contra todos los vectores almacenados",
    },
    {
      icon: Target,
      text: en
        ? "Find the closest ones (nearest neighbors)"
        : "Encuentra los más cercanos (vecinos más próximos)",
    },
    {
      icon: CheckCircle2,
      text: en
        ? "Return the most similar results"
        : "Devuelve los resultados más similares",
    },
  ];
  const center = { x: 650, y: 360 };
  const stored = [
    { x: 600, y: 316, near: false },
    { x: 700, y: 312, near: false },
    { x: 628, y: 370, near: true },
    { x: 672, y: 352, near: true },
    { x: 660, y: 392, near: true },
    { x: 590, y: 410, near: false },
    { x: 712, y: 404, near: false },
  ];
  return (
    <g>
      <SlideTitle>{en ? "How Does It Work?" : "¿Cómo Funciona?"}</SlideTitle>
      {stages.map((s, i) => {
        const x = 33 + i * 190;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.title}>
            <Card
              x={x}
              y={74}
              w={164}
              h={112}
              r={14}
              delay={d}
              stroke={tone(35)}
            >
              <text
                x={x + 82}
                y="152"
                textAnchor="middle"
                fill={tone(70)}
                fontSize="13"
                fontWeight="800"
              >
                {s.title}
              </text>
              <text
                x={x + 82}
                y="172"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
                fontFamily={i === 2 ? "monospace" : undefined}
              >
                {s.desc}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={x + 82}
              y={110}
              size={40}
              delay={d + 0.15}
              ripple={false}
            />
            {i < 3 && (
              <>
                <DrawLine
                  x1={x + 168}
                  y1={130}
                  x2={x + 186}
                  y2={130}
                  stroke={tone(45)}
                  strokeWidth="2"
                  delay={d + 0.3}
                  duration={0.3}
                />
                <FlowDots
                  path={`M${x + 152},130 L${x + 188},130`}
                  count={1}
                  dur={1}
                  r={3}
                  color={tone(78)}
                  delay={d + 0.6}
                />
              </>
            )}
          </g>
        );
      })}

      <FadeText
        x="70"
        y="232"
        fill={tone(70)}
        fontSize="15"
        fontWeight="800"
        delay={1.4}
      >
        {en ? "Search Process:" : "Proceso de Búsqueda:"}
      </FadeText>
      {steps.map((s, i) => {
        const y = 270 + i * 50;
        const d = 1.6 + i * 0.25;
        return (
          <Reveal key={s.text} from="left" delay={d}>
            <circle
              cx="84"
              cy={y}
              r="14"
              fill={tone(12)}
              stroke={tone(50)}
              strokeWidth="1.5"
            />
            <text
              x="84"
              y={y + 5}
              textAnchor="middle"
              fill={tone(75)}
              fontSize="13"
              fontWeight="800"
            >
              {i + 1}
            </text>
            <s.icon x={108} y={y - 9} width={18} height={18} color={tone(65)} />
            <text x="134" y={y + 5} fill={INK.body} fontSize="13">
              {s.text}
            </text>
          </Reveal>
        );
      })}

      {/* Radar: the query is compared with every stored vector, the nearest light up */}
      <Reveal from="scale" delay={1.8}>
        <circle
          cx={center.x}
          cy={center.y}
          r="96"
          fill={tone(5)}
          stroke={tone(25)}
          strokeDasharray="3 4"
        />
        <circle
          cx={center.x}
          cy={center.y}
          r="48"
          fill="none"
          stroke={tone(18)}
        />
      </Reveal>
      {stored.map((p, i) => (
        <g key={i}>
          <DrawLine
            x1={center.x}
            y1={center.y}
            x2={p.x}
            y2={p.y}
            stroke={p.near ? GREEN : INK.stroke}
            strokeWidth={p.near ? 2 : 1}
            strokeDasharray={p.near ? undefined : "3 3"}
            delay={2.4 + i * 0.1}
            duration={0.4}
          />
          <Reveal from="scale" spring delay={2 + i * 0.08}>
            <m.circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill={p.near ? GREEN : INK.dim}
              filter={p.near ? `url(#${ids.glow})` : undefined}
              animate={p.near && !reduced ? { r: [5, 7, 5] } : undefined}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: 3.2 + i * 0.1,
              }}
            />
          </Reveal>
        </g>
      ))}
      <Reveal from="scale" spring delay={2.2}>
        <Pulse scale={1.25} duration={1.4}>
          <circle
            cx={center.x}
            cy={center.y}
            r="7"
            fill={GOLD}
            filter={`url(#${ids.glow})`}
          />
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. Indexing algorithms ───────────── */

function IndexSlide() {
  const { en, tone, reduced } = useDeck();
  const algos = [
    {
      name: "HNSW",
      full: en
        ? "Hierarchical Navigable Small World"
        : "Mundo Pequeño Navegable Jerárquico",
      desc: en
        ? "Graph-based, most popular"
        : "Basado en grafos, el más popular",
      speed: 3,
      acc: 3,
    },
    {
      name: "IVF",
      full: en ? "Inverted File Index" : "Índice de Archivo Invertido",
      desc: en
        ? "Clusters vectors, good balance"
        : "Agrupa vectores, buen balance",
      speed: 2,
      acc: 2,
    },
    {
      name: "PQ",
      full: en ? "Product Quantization" : "Cuantización de Producto",
      desc: en
        ? "Compresses vectors, saves memory"
        : "Comprime vectores, ahorra memoria",
      speed: 3,
      acc: 1,
    },
    {
      name: en ? "Flat" : "Plano",
      full: en ? "Brute Force" : "Fuerza Bruta",
      desc: en
        ? "Compares all, perfect but slow"
        : "Compara todos, perfecto pero lento",
      speed: 1,
      acc: 4,
    },
  ];
  const loop = { repeat: Infinity, ease: "easeInOut" as const };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How to search fast among millions of vectors"
            : "Cómo buscar rápido entre millones de vectores"
        }
      >
        {en ? "Indexing Algorithms" : "Algoritmos de Indexación"}
      </SlideTitle>
      {algos.map((a, i) => {
        const y = 98 + i * 84;
        const d = 0.2 + i * 0.25;
        const cx = 692;
        const cy = y + 36;
        return (
          <g key={a.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={72}
              r={14}
              delay={d}
              stroke={i === 0 ? tone(55) : tone(28)}
              glow={i === 0}
            >
              <rect
                x="56"
                y={y + 14}
                width="82"
                height="28"
                rx="7"
                fill={tone(12)}
                stroke={tone(45)}
              />
              <text
                x="97"
                y={y + 33}
                textAnchor="middle"
                fill={tone(75)}
                fontSize="14"
                fontWeight="800"
              >
                {a.name}
              </text>
              <text x="156" y={y + 32} fill={INK.text} fontSize="12.5">
                {a.full}
              </text>
              <text x="156" y={y + 54} fill={INK.muted} fontSize="12.5">
                {a.desc}
              </text>
              <text x="456" y={y + 32} fill={INK.muted} fontSize="12">
                {en ? "Speed" : "Velocidad"}
              </text>
              <text x="456" y={y + 54} fill={INK.muted} fontSize="12">
                {en ? "Accuracy" : "Precisión"}
              </text>
            </Card>
            {/* Meters: segments pop in one by one */}
            {[0, 1, 2, 3].map((k) => (
              <g key={k}>
                <rect
                  x={530 + k * 22}
                  y={y + 21}
                  width="18"
                  height="13"
                  rx="3"
                  fill={INK.panelHi}
                />
                <rect
                  x={530 + k * 22}
                  y={y + 43}
                  width="18"
                  height="13"
                  rx="3"
                  fill={INK.panelHi}
                />
                {k < a.speed && (
                  <Reveal from="scale" spring delay={d + 0.5 + k * 0.12}>
                    <rect
                      x={530 + k * 22}
                      y={y + 21}
                      width="18"
                      height="13"
                      rx="3"
                      fill={GOLD}
                    />
                  </Reveal>
                )}
                {k < a.acc && (
                  <Reveal from="scale" spring delay={d + 0.7 + k * 0.12}>
                    <rect
                      x={530 + k * 22}
                      y={y + 43}
                      width="18"
                      height="13"
                      rx="3"
                      fill={GREEN}
                    />
                  </Reveal>
                )}
              </g>
            ))}
            <Zap x={436} y={y + 20} width={15} height={15} color={GOLD} />
            <Target x={436} y={y + 42} width={15} height={15} color={GREEN} />

            {/* A tiny picture of how each index searches */}
            <Reveal from="fade" delay={d + 0.6}>
              {i === 0 && (
                <g>
                  {[
                    [-26, 10],
                    [-6, -16],
                    [14, 8],
                    [30, -12],
                  ].map(([dx, dy], k, all) => (
                    <g key={k}>
                      {k > 0 && (
                        <line
                          x1={cx + all[k - 1][0]}
                          y1={cy + all[k - 1][1]}
                          x2={cx + dx}
                          y2={cy + dy}
                          stroke={tone(40)}
                        />
                      )}
                      <circle cx={cx + dx} cy={cy + dy} r="4" fill={tone(55)} />
                    </g>
                  ))}
                  <FlowDots
                    path={`M${cx - 26},${cy + 10} L${cx - 6},${cy - 16} L${cx + 14},${cy + 8} L${cx + 30},${cy - 12}`}
                    count={1}
                    dur={1.6}
                    r={3.5}
                    color={GOLD}
                  />
                </g>
              )}
              {i === 1 && (
                <g>
                  <circle
                    cx={cx - 16}
                    cy={cy}
                    r="16"
                    fill="none"
                    stroke={tone(40)}
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={cx + 20}
                    cy={cy}
                    r="16"
                    fill="none"
                    stroke={tone(40)}
                    strokeDasharray="3 3"
                  />
                  {[-22, -12, -16, 14, 24, 20].map((dx, k) => (
                    <circle
                      key={k}
                      cx={cx + dx}
                      cy={cy + ((k * 7) % 3) * 6 - 6}
                      r="2.5"
                      fill={tone(55)}
                    />
                  ))}
                  <m.circle
                    cx={cx + 20}
                    cy={cy}
                    r="16"
                    fill={GOLD}
                    fillOpacity="0.15"
                    animate={reduced ? undefined : { opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.8, ...loop }}
                  />
                </g>
              )}
              {i === 2 && (
                <m.rect
                  x={cx - 30}
                  y={cy - 7}
                  width="60"
                  height="14"
                  rx="4"
                  fill={tone(55)}
                  style={{ transformOrigin: "0% 50%" }}
                  animate={reduced ? undefined : { scaleX: [1, 0.35, 0.35, 1] }}
                  transition={{
                    duration: 2.6,
                    times: [0, 0.4, 0.8, 1],
                    ...loop,
                  }}
                />
              )}
              {i === 3 && (
                <g>
                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <circle
                      key={k}
                      cx={cx - 30 + k * 12}
                      cy={cy}
                      r="3.5"
                      fill={tone(45)}
                    />
                  ))}
                  <m.circle
                    cx={cx - 30}
                    cy={cy}
                    r="6"
                    fill="none"
                    stroke={GOLD}
                    strokeWidth="2"
                    animate={reduced ? undefined : { x: [0, 60, 0] }}
                    transition={{ duration: 3.6, ...loop }}
                  />
                </g>
              )}
            </Reveal>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "HNSW is the industry standard for most use cases"
          : "HNSW es el estándar de la industria para la mayoría de casos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. RAG ───────────── */

function RagSlide() {
  const { en, tone } = useDeck();
  const stages = [
    {
      icon: User,
      title: en ? "User" : "Usuario",
      desc: en
        ? ['"How do I return', 'a product?"']
        : ['"¿Cómo devuelvo', 'un producto?"'],
      color: BLUE,
    },
    {
      icon: Search,
      title: en ? "Vector Search" : "Búsqueda Vectorial",
      desc: en
        ? ["Find relevant", "documents"]
        : ["Busca documentos", "relevantes"],
      color: tone(65),
    },
    {
      icon: FileText,
      title: en ? "Context" : "Contexto",
      desc: en
        ? ["Returns policy", "found!"]
        : ["¡Política de", "devoluciones!"],
      color: GOLD,
    },
    {
      icon: Bot,
      title: "LLM",
      desc: en
        ? ["Generates answer", "with context"]
        : ["Genera respuesta", "con contexto"],
      color: GREEN,
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Retrieval-Augmented Generation"
            : "Generación Aumentada por Recuperación"
        }
      >
        {en ? "RAG: The Killer Use Case" : "RAG: El Caso de Uso Estrella"}
      </SlideTitle>
      {stages.map((s, i) => {
        const x = 33 + i * 190;
        const d = 0.2 + i * 0.35;
        return (
          <g key={s.title}>
            <Card
              x={x}
              y={98}
              w={164}
              h={132}
              r={14}
              delay={d}
              stroke={s.color}
            >
              <text
                x={x + 82}
                y="178"
                textAnchor="middle"
                fill={s.color}
                fontSize="13"
                fontWeight="800"
              >
                {s.title}
              </text>
              {s.desc.map((line, li) => (
                <text
                  key={line}
                  x={x + 82}
                  y={198 + li * 16}
                  textAnchor="middle"
                  fill={INK.muted}
                  fontSize="12"
                >
                  {line}
                </text>
              ))}
            </Card>
            <IconBadge
              icon={s.icon}
              x={x + 82}
              y={134}
              size={42}
              color={s.color}
              delay={d + 0.15}
            />
            {i < 3 && (
              <>
                <DrawLine
                  x1={x + 168}
                  y1={164}
                  x2={x + 186}
                  y2={164}
                  stroke={tone(45)}
                  strokeWidth="2"
                  delay={d + 0.35}
                  duration={0.3}
                />
                <FlowDots
                  path={`M${x + 166},164 L${x + 188},164`}
                  count={1}
                  dur={1}
                  r={3.5}
                  color={[BLUE, tone(75), GOLD][i]}
                  delay={d + 0.7}
                />
              </>
            )}
          </g>
        );
      })}
      <Card
        x={70}
        y={252}
        w={660}
        h={196}
        r={16}
        delay={1.6}
        fill={tone(6)}
        stroke={tone(30)}
      />
      <ConceptList
        x={118}
        y={288}
        dy={41}
        delay={1.8}
        fontSize={14}
        badge={30}
        items={
          en
            ? [
                {
                  icon: CheckCircle2,
                  text: "AI answers with YOUR data, not hallucinations",
                  color: GREEN,
                },
                {
                  icon: BookOpen,
                  text: "No need to retrain the model",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "Data stays fresh (just update the DB)",
                  color: GOLD,
                },
                {
                  icon: Lock,
                  text: "Keep sensitive data private",
                  color: tone(65),
                },
              ]
            : [
                {
                  icon: CheckCircle2,
                  text: "La IA responde con TUS datos, no alucinaciones",
                  color: GREEN,
                },
                {
                  icon: BookOpen,
                  text: "No necesita reentrenar el modelo",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "Los datos se mantienen frescos (solo actualiza la BD)",
                  color: GOLD,
                },
                {
                  icon: Lock,
                  text: "Mantiene datos sensibles privados",
                  color: tone(65),
                },
              ]
        }
      />
    </g>
  );
}

/* ───────────── 4. Popular vector databases ───────────── */

function PopularSlide() {
  const { en, reduced } = useDeck();
  const dbs = [
    {
      name: "Pinecone",
      icon: TreePine,
      type: en ? "Managed Cloud" : "Cloud gestionado",
      feat: en
        ? "Serverless, scalable, enterprise"
        : "Serverless, escalable, empresarial",
      color: "hsl(170,70%,55%)",
    },
    {
      name: "Weaviate",
      icon: Brain,
      type: "Open Source + Cloud",
      feat: en ? "GraphQL API, multimodal" : "API GraphQL, multimodal",
      color: "hsl(200,70%,60%)",
    },
    {
      name: "ChromaDB",
      icon: Palette,
      type: "Open Source",
      feat: en
        ? "Simple, Python-first, local dev"
        : "Simple, Python-first, dev local",
      color: "hsl(40,75%,60%)",
    },
    {
      name: "pgvector",
      icon: Database,
      type: en ? "PostgreSQL Extension" : "Extensión PostgreSQL",
      feat: en ? "Use your existing Postgres!" : "¡Usa tu Postgres existente!",
      color: "hsl(220,65%,65%)",
    },
    {
      name: "Qdrant",
      icon: Hexagon,
      type: "Open Source + Cloud",
      feat: en ? "Rust-based, very fast" : "Basado en Rust, muy rápido",
      color: "hsl(260,60%,68%)",
    },
    {
      name: "Milvus",
      icon: Fish,
      type: "Open Source",
      feat: en
        ? "Billion-scale, GPU support"
        : "Miles de millones de vectores, GPU",
      color: "hsl(300,50%,65%)",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "Popular Vector Databases"
          : "Bases de Datos Vectoriales Populares"}
      </SlideTitle>
      {dbs.map((db, i) => {
        const y = 74 + i * 60;
        const d = 0.2 + i * 0.16;
        return (
          <g key={db.name}>
            <Card
              x={60}
              y={y}
              w={680}
              h={50}
              r={12}
              delay={d}
              stroke={db.color}
            >
              <text
                x="132"
                y={y + 22}
                fill={db.color}
                fontSize="14.5"
                fontWeight="800"
              >
                {db.name}
              </text>
              <text x="132" y={y + 40} fill={INK.muted} fontSize="12">
                {db.type}
              </text>
              <text x="380" y={y + 30} fill={INK.body} fontSize="13">
                {db.feat}
              </text>
            </Card>
            <IconBadge
              icon={db.icon}
              x={96}
              y={y + 25}
              size={34}
              color={db.color}
              delay={d + 0.15}
              ripple={false}
            />
            {/* Little vector bars that keep "indexing" */}
            {[0, 1, 2, 3].map((k) => (
              <m.rect
                key={k}
                x={672 + k * 12}
                y={y + 12}
                width="8"
                height="26"
                rx="2"
                fill={db.color}
                fillOpacity="0.7"
                style={{ transformOrigin: "50% 100%" }}
                initial={{ scaleY: 0 }}
                animate={
                  reduced
                    ? { scaleY: 0.4 + k * 0.15 }
                    : { scaleY: [0.3 + k * 0.15, 1 - k * 0.15, 0.3 + k * 0.15] }
                }
                transition={{
                  duration: 1.4 + k * 0.25,
                  delay: d + 0.4,
                  repeat: reduced ? 0 : Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill="hsl(220,65%,70%)"
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "pgvector is the easiest start if you already use PostgreSQL"
          : "pgvector es la opción más fácil si ya usas PostgreSQL"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. When to use a vector DB ───────────── */

function WhenSlide() {
  const { en, tone } = useDeck();
  const yes = [
    {
      title: en ? "YES: Semantic search" : "SÍ: Búsqueda semántica",
      desc: en ? "Find docs by meaning" : "Buscar docs por significado",
    },
    {
      title: en ? "YES: RAG / AI chatbots" : "SÍ: RAG / chatbots IA",
      desc: en
        ? "Ground LLMs with your data"
        : "Fundamentar LLMs con tus datos",
    },
    {
      title: en ? "YES: Recommendations" : "SÍ: Recomendaciones",
      desc: en ? "Similar products/content" : "Productos/contenido similar",
    },
    {
      title: en ? "YES: Deduplication" : "SÍ: Deduplicación",
      desc: en
        ? "Find near-duplicate content"
        : "Encontrar contenido casi duplicado",
    },
  ];
  const no = [
    {
      title: en ? "NO: Simple lookups" : "NO: Búsquedas simples",
      desc: en ? "Exact match → use SQL" : "Coincidencia exacta → usa SQL",
    },
    {
      title: en ? "NO: Transactions" : "NO: Transacciones",
      desc: en ? "ACID needed → use RDBMS" : "Necesitas ACID → usa RDBMS",
    },
  ];
  const row = (
    it: { title: string; desc: string },
    x: number,
    y: number,
    good: boolean,
    d: number,
  ) => (
    <g key={it.title}>
      <Card
        x={x}
        y={y}
        w={350}
        h={58}
        r={12}
        delay={d}
        stroke={good ? tone(45) : "hsl(0,45%,40%)"}
        fill={good ? tone(5) : "hsl(0,40%,6%)"}
      >
        <text
          x={x + 60}
          y={y + 25}
          fill={good ? tone(70) : RED}
          fontSize="13.5"
          fontWeight="800"
        >
          {it.title}
        </text>
        <text x={x + 60} y={y + 45} fill={INK.muted} fontSize="12.5">
          {it.desc}
        </text>
      </Card>
      <m.g
        initial={{ scale: 0, opacity: 0, rotate: -30 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 380,
          damping: 14,
          delay: d + 0.3,
        }}
      >
        <circle
          cx={x + 30}
          cy={y + 29}
          r="14"
          fill={good ? "hsl(130,40%,14%)" : "hsl(0,40%,14%)"}
        />
        {good ? (
          <Check
            x={x + 21}
            y={y + 20}
            width={18}
            height={18}
            color={GREEN}
            strokeWidth={3}
          />
        ) : (
          <X
            x={x + 21}
            y={y + 20}
            width={18}
            height={18}
            color={RED}
            strokeWidth={3}
          />
        )}
      </m.g>
    </g>
  );
  return (
    <g>
      <SlideTitle>
        {en ? "When To Use a Vector DB?" : "¿Cuándo Usar una BD Vectorial?"}
      </SlideTitle>
      {yes.map((it, i) => row(it, 40, 78 + i * 70, true, 0.2 + i * 0.2))}
      {no.map((it, i) => row(it, 410, 78 + i * 70, false, 1 + i * 0.2))}

      {/* Both databases, side by side, feeding one app */}
      <Cylinder x={500} y={246} w={74} h={70} color={BLUE} delay={1.5} />
      <FadeText
        x="500"
        y="346"
        textAnchor="middle"
        fill={BLUE}
        fontSize="13"
        fontWeight="800"
        delay={1.7}
      >
        SQL
      </FadeText>
      <Cylinder x={670} y={246} w={74} h={70} color={tone(55)} delay={1.7} />
      <FadeText
        x="670"
        y="346"
        textAnchor="middle"
        fill={tone(70)}
        fontSize="13"
        fontWeight="800"
        delay={1.9}
      >
        {en ? "Vector DB" : "BD Vectorial"}
      </FadeText>
      <Reveal from="scale" spring delay={2}>
        <text
          x="585"
          y="290"
          textAnchor="middle"
          fill={INK.text}
          fontSize="26"
          fontWeight="800"
        >
          +
        </text>
      </Reveal>
      <FlowDots
        path="M500,336 C520,372 560,380 585,380"
        count={2}
        dur={1.6}
        r={3}
        color={BLUE}
        delay={2.2}
      />
      <FlowDots
        path="M670,336 C650,372 610,380 585,380"
        count={2}
        dur={1.6}
        r={3}
        color={tone(75)}
        delay={2.2}
      />
      <Reveal from="scale" spring delay={2.3}>
        <Pulse scale={1.2} duration={1.6}>
          <circle cx="585" cy="380" r="8" fill={GOLD} />
        </Pulse>
      </Reveal>

      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
        delay={2.4}
      >
        {en
          ? "Often combined: SQL for structure + Vector DB for meaning"
          : "A menudo se combinan: SQL para estructura + BD Vectorial para significado"}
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
        x={60}
        y={70}
        w={680}
        h={364}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={112}
        y={110}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: BarChart3,
                  text: "Store data as numerical coordinates (embeddings)",
                  color: tone(68),
                },
                {
                  icon: Search,
                  text: "Search by meaning, not exact text match",
                  color: BLUE,
                },
                {
                  icon: Zap,
                  text: "HNSW algorithm enables fast similarity search",
                  color: GOLD,
                },
                {
                  icon: Bot,
                  text: "Essential for RAG: AI + your private data",
                  color: GREEN,
                },
                {
                  icon: TreePine,
                  text: "Pinecone, Weaviate, ChromaDB, pgvector, Qdrant",
                  color: tone(68),
                },
                {
                  icon: Link2,
                  text: "Often paired with traditional SQL databases",
                  color: BLUE,
                },
                {
                  icon: Rocket,
                  text: "The backbone of modern AI applications",
                  color: RED,
                },
              ]
            : [
                {
                  icon: BarChart3,
                  text: "Almacenan datos como coordenadas numéricas (embeddings)",
                  color: tone(68),
                },
                {
                  icon: Search,
                  text: "Buscan por significado, no por texto exacto",
                  color: BLUE,
                },
                {
                  icon: Zap,
                  text: "Algoritmo HNSW permite búsqueda rápida de similitud",
                  color: GOLD,
                },
                {
                  icon: Bot,
                  text: "Esenciales para RAG: IA + tus datos privados",
                  color: GREEN,
                },
                {
                  icon: TreePine,
                  text: "Pinecone, Weaviate, ChromaDB, pgvector, Qdrant",
                  color: tone(68),
                },
                {
                  icon: Link2,
                  text: "Frecuentemente combinadas con bases SQL tradicionales",
                  color: BLUE,
                },
                {
                  icon: Rocket,
                  text: "La columna vertebral de las apps de IA modernas",
                  color: RED,
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
