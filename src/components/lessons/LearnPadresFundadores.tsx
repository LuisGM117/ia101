import type { ReactNode } from "react";
import { m, paced } from "./kit/motion";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  Building2,
  Code2,
  Coins,
  Dna,
  Globe,
  Landmark,
  MessageSquare,
  Microscope,
  PenLine,
  Puzzle,
  Ruler,
  Binary,
  Shuffle,
  Sparkles,
  Target,
  Timer,
  Zap,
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
  FlowGlyphs,
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
  wrapWords,
} from "./kit";

const GOLD = "hsl(45,90%,58%)";
const BLUE = "hsl(205,70%,58%)";
const GREEN = "hsl(150,55%,50%)";
const PURPLE = "hsl(280,55%,64%)";
const RED = "hsl(0,60%,58%)";

export function LearnPadresFundadores() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Founding Fathers of AI" : "Padres Fundadores de la IA"}
      subtitle={
        en
          ? "The minds behind the 1956 Dartmouth Conference"
          : "Las mentes detrás de la Conferencia de Dartmouth de 1956"
      }
      hue={42}
      sat={85}
      slides={[
        DartmouthSlide,
        McCarthySlide,
        MinskySlide,
        ShannonSlide,
        AttendeesSlide,
        LegacySlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Dartmouth, summer 1956 ───────────── */

function DartmouthSlide() {
  const { en, tone, ids } = useDeck();
  const organizers = en
    ? [
        { x: 160, name: "McCarthy", title: "Organizer", color: GOLD },
        { x: 320, name: "Minsky", title: "Co-organizer", color: PURPLE },
        { x: 480, name: "Shannon", title: "Co-organizer", color: BLUE },
        { x: 640, name: "Rochester", title: "Co-organizer", color: GREEN },
      ]
    : [
        { x: 160, name: "McCarthy", title: "Organizador", color: GOLD },
        { x: 320, name: "Minsky", title: "Coorganizador", color: PURPLE },
        { x: 480, name: "Shannon", title: "Coorganizador", color: BLUE },
        { x: 640, name: "Rochester", title: "Coorganizador", color: GREEN },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The conference that gave birth to Artificial Intelligence as a field"
            : "La conferencia que dio origen a la Inteligencia Artificial como campo"
        }
      >
        {en
          ? "Dartmouth College, Summer 1956"
          : "Dartmouth College, Verano de 1956"}
      </SlideTitle>

      {/* The college hall draws itself, then its windows light up */}
      <DrawPath
        d="M262,116 L400,91 L538,116 Z"
        stroke={GOLD}
        strokeWidth="2"
        fill="none"
        delay={0.2}
        duration={0.8}
      />
      <DrawPath
        d="M278,116 L278,196 L522,196 L522,116"
        stroke={GOLD}
        strokeWidth="2"
        fill="none"
        delay={0.5}
        duration={0.8}
      />
      <FadeText
        x="400"
        y="111"
        textAnchor="middle"
        fill={GOLD}
        fontSize="10"
        fontWeight="800"
        delay={1}
      >
        DARTMOUTH
      </FadeText>
      {[300, 340, 440, 480].map((x, i) => (
        <m.rect
          key={x}
          x={x}
          y="124"
          width="20"
          height="26"
          rx="3"
          initial={{ fill: INK.panelHi }}
          animate={{
            fill: ["hsl(45,30%,14%)", "hsl(45,90%,60%)", "hsl(45,70%,45%)"],
          }}
          transition={{ duration: 0.8, delay: 1.1 + i * 0.15 }}
        />
      ))}
      <Reveal from="up" delay={1.3}>
        <rect
          x="382"
          y="150"
          width="36"
          height="46"
          rx="4"
          fill="hsl(45,45%,18%)"
          stroke={GOLD}
          strokeOpacity="0.5"
        />
        <Landmark x={390} y={160} width={20} height={20} color={GOLD} />
      </Reveal>

      <Card
        x={120}
        y={214}
        w={560}
        h={76}
        r={14}
        delay={1.4}
        stroke={tone(50)}
        fill={tone(8)}
      >
        <Typewriter
          x="400"
          y="244"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13.5"
          fontWeight="600"
          fontStyle="italic"
          delay={1.7}
          speed={22}
          text={
            en
              ? '"A 2-month, 10-person study on making machines'
              : '"Un estudio de 2 meses, 10 personas, para hacer que las máquinas'
          }
        />
        <Typewriter
          x="400"
          y="268"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="13.5"
          fontWeight="600"
          fontStyle="italic"
          delay={3.2}
          speed={22}
          text={
            en
              ? 'use language, form abstractions, and solve problems"'
              : 'usen lenguaje, formen abstracciones y resuelvan problemas"'
          }
        />
      </Card>

      {/* The four organizers, linked as they join */}
      <DrawLine
        x1={160}
        y1={346}
        x2={640}
        y2={346}
        stroke={tone(35)}
        strokeWidth="2"
        strokeDasharray="5 6"
        delay={2.4}
        duration={1.2}
      />
      <FlowDots
        path="M160,346 L640,346"
        count={3}
        dur={3}
        r={3}
        color={tone(72)}
        delay={3.4}
      />
      {organizers.map((p, i) => {
        const d = 2 + i * 0.25;
        return (
          <g key={p.name}>
            <Reveal from="scale" spring delay={d}>
              <circle
                cx={p.x}
                cy="346"
                r="36"
                fill={INK.panel}
                stroke={p.color}
                strokeWidth="2"
                filter={`url(#${ids.glow})`}
              />
            </Reveal>
            <Person x={p.x} y={336} s={0.62} color={p.color} delay={d + 0.1} />
            <FadeText
              x={p.x}
              y="402"
              textAnchor="middle"
              fill={INK.text}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.2}
            >
              {p.name}
            </FadeText>
            <FadeText
              x={p.x}
              y="420"
              textAnchor="middle"
              fill={p.color}
              fontSize="12"
              fontWeight="600"
              delay={d + 0.25}
            >
              {p.title}
            </FadeText>
          </g>
        );
      })}

      <FadeText
        x="400"
        y="464"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13"
        fontWeight="600"
        delay={3.6}
      >
        {en
          ? 'The term "Artificial Intelligence" (coined in the 1955 proposal) took hold here'
          : 'Aquí se consolidó el término "Inteligencia Artificial" (acuñado en la propuesta de 1955)'}
      </FadeText>
    </g>
  );
}

/* ───────────── Profile layout shared by McCarthy, Minsky and Shannon ───────────── */

interface Feat {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

function Profile({
  name,
  sub,
  color,
  hair,
  place,
  feats,
  art,
}: {
  name: string;
  sub: string;
  color: string;
  hair: string;
  place: string;
  feats: Feat[];
  art: ReactNode;
}) {
  const { ids } = useDeck();
  return (
    <g>
      <SlideTitle sub={sub}>{name}</SlideTitle>

      {/* Portrait column */}
      <Reveal from="scale" spring delay={0.2}>
        <circle
          cx="170"
          cy="176"
          r="70"
          fill={INK.panel}
          stroke={color}
          strokeWidth="2.5"
          filter={`url(#${ids.glow})`}
        />
      </Reveal>
      <Person x={170} y={160} s={1.3} color={color} hair={hair} delay={0.35} />
      <Reveal from="up" delay={0.6}>
        <rect
          x="100"
          y="256"
          width="140"
          height="28"
          rx="14"
          fill={INK.panelHi}
          stroke={color}
          strokeOpacity="0.7"
        />
        <text
          x="170"
          y="275"
          textAnchor="middle"
          fill={color}
          fontSize="12.5"
          fontWeight="700"
        >
          {place}
        </text>
      </Reveal>
      {art}

      {/* Achievements */}
      {feats.map((f, i) => {
        const y = 96 + i * 92;
        const d = 0.6 + i * 0.25;
        return (
          <g key={f.title}>
            <Card
              x={290}
              y={y}
              w={476}
              h={78}
              r={14}
              delay={d}
              stroke={f.color}
            >
              <text
                x="354"
                y={y + 26}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {f.title}
              </text>
              {wrapWords(f.desc, 50).map((line, j, all) => (
                <text
                  key={j}
                  x="354"
                  y={y + (all.length > 1 ? 47 + j * 17 : 52)}
                  fill={INK.body}
                  fontSize="12.5"
                >
                  {line}
                </text>
              ))}
            </Card>
            <IconBadge
              icon={f.icon}
              x={322}
              y={y + 39}
              size={36}
              color={f.color}
              delay={d + 0.2}
              ripple={false}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 1. John McCarthy ───────────── */

function McCarthySlide() {
  const { en } = useDeck();
  return (
    <Profile
      name="John McCarthy (1927–2011)"
      sub={
        en
          ? '"The Father of Artificial Intelligence"'
          : '"El Padre de la Inteligencia Artificial"'
      }
      color={GOLD}
      hair="hsl(0,0%,82%)"
      place="MIT → Stanford"
      feats={
        en
          ? [
              {
                icon: MessageSquare,
                title: 'Coined "Artificial Intelligence"',
                desc: "Named the field in the 1955 Dartmouth proposal",
                color: GOLD,
              },
              {
                icon: Code2,
                title: "Created LISP (1958)",
                desc: "Second-oldest high-level language, still used today",
                color: BLUE,
              },
              {
                icon: Timer,
                title: 'Invented "Time-Sharing"',
                desc: "Allowed multiple users to share a single computer",
                color: GREEN,
              },
              {
                icon: Building2,
                title: "Founded AI Labs",
                desc: "MIT AI Lab (1959) and Stanford AI Lab (1962)",
                color: PURPLE,
              },
            ]
          : [
              {
                icon: MessageSquare,
                title: 'Acuñó "Inteligencia Artificial"',
                desc: "Nombró el campo en la propuesta de Dartmouth de 1955",
                color: GOLD,
              },
              {
                icon: Code2,
                title: "Creó LISP (1958)",
                desc: "Segundo lenguaje de alto nivel más antiguo, aún en uso",
                color: BLUE,
              },
              {
                icon: Timer,
                title: 'Inventó el "Time-Sharing"',
                desc: "Permitió que múltiples usuarios compartieran una computadora",
                color: GREEN,
              },
              {
                icon: Building2,
                title: "Fundó laboratorios de IA",
                desc: "MIT AI Lab (1959) y Stanford AI Lab (1962)",
                color: PURPLE,
              },
            ]
      }
      art={<LispTerminal />}
    />
  );
}

/** A tiny terminal typing LISP code with a blinking cursor. */
function LispTerminal() {
  const { reduced } = useDeck();
  return (
    <Reveal from="up" delay={1}>
      <rect
        x="70"
        y="306"
        width="200"
        height="140"
        rx="10"
        fill="hsl(220,25%,6%)"
        stroke={BLUE}
        strokeOpacity="0.6"
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={86 + i * 12}
          cy="320"
          r="3.5"
          fill={[RED, GOLD, GREEN][i]}
        />
      ))}
      <Typewriter
        x="84"
        y="350"
        fill={BLUE}
        fontSize="13"
        fontFamily="monospace"
        delay={1.4}
        text="(defun think (x)"
      />
      <Typewriter
        x="96"
        y="372"
        fill={GREEN}
        fontSize="13"
        fontFamily="monospace"
        delay={2.2}
        text="(car (cdr x)))"
      />
      <Typewriter
        x="84"
        y="398"
        fill={INK.muted}
        fontSize="13"
        fontFamily="monospace"
        delay={2.9}
        text="> THINK"
      />
      <Typewriter
        x="84"
        y="422"
        fill={GOLD}
        fontSize="13"
        fontFamily="monospace"
        delay={3.4}
        text="; 1958"
      />
      <m.rect
        x="132"
        y="411"
        width="8"
        height="14"
        fill={GOLD}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity, delay: 3.8 }}
      />
    </Reveal>
  );
}

/* ───────────── 2. Marvin Minsky ───────────── */

function MinskySlide() {
  const { en } = useDeck();
  return (
    <Profile
      name="Marvin Minsky (1927–2016)"
      sub={
        en
          ? '"Co-founder of the MIT AI Lab"'
          : '"Cofundador del laboratorio de IA del MIT"'
      }
      color={PURPLE}
      hair="hsl(25,20%,25%)"
      place="MIT AI Lab"
      feats={
        en
          ? [
              {
                icon: Microscope,
                title: "Co-founded MIT AI Lab",
                desc: "With McCarthy in 1959 — world's leading AI center",
                color: PURPLE,
              },
              {
                icon: Dna,
                title: "Pioneered Neural Networks",
                desc: "Built one of the first NN machines (SNARC, 1951)",
                color: BLUE,
              },
              {
                icon: BookOpen,
                title: '"Perceptrons" (1969)',
                desc: "Book that slowed neural network research for years",
                color: RED,
              },
              {
                icon: Puzzle,
                title: "Frames Theory",
                desc: "Proposed how to structure knowledge for AI systems",
                color: GREEN,
              },
            ]
          : [
              {
                icon: Microscope,
                title: "Cofundó el MIT AI Lab",
                desc: "Con McCarthy en 1959 — centro líder mundial en IA",
                color: PURPLE,
              },
              {
                icon: Dna,
                title: "Pionero en Redes Neuronales",
                desc: "Construyó una de las primeras máquinas de NN (SNARC, 1951)",
                color: BLUE,
              },
              {
                icon: BookOpen,
                title: '"Perceptrons" (1969)',
                desc: "Libro que frenó la investigación en redes neuronales",
                color: RED,
              },
              {
                icon: Puzzle,
                title: "Teoría de Frames",
                desc: "Propuso cómo estructurar conocimiento para sistemas de IA",
                color: GREEN,
              },
            ]
      }
      art={<MiniNet />}
    />
  );
}

/** A small neural network with signals flowing through it (SNARC, 1951). */
function MiniNet() {
  const cols = [
    { x: 100, ys: [330, 376, 422] },
    { x: 170, ys: [316, 356, 396, 436] },
    { x: 240, ys: [356, 396] },
  ];
  const edges: string[] = [];
  for (let c = 0; c < cols.length - 1; c++)
    for (const y1 of cols[c].ys)
      for (const y2 of cols[c + 1].ys)
        edges.push(`M${cols[c].x},${y1} L${cols[c + 1].x},${y2}`);
  return (
    <g>
      {edges.map((d, i) => (
        <DrawPath
          key={d}
          d={d}
          stroke={PURPLE}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          delay={1 + i * 0.03}
          duration={0.4}
        />
      ))}
      {[edges[0], edges[5], edges[13], edges[19]].map((d, i) => (
        <FlowDots
          key={d}
          path={d}
          count={1}
          dur={1.4}
          r={2.8}
          color={BLUE}
          delay={1.8 + i * 0.35}
        />
      ))}
      {cols.flatMap((c, ci) =>
        c.ys.map((y, yi) => (
          <Reveal
            key={`${ci}-${yi}`}
            from="scale"
            spring
            delay={0.9 + ci * 0.15}
          >
            <Pulse scale={1.15} duration={1.6} delay={ci * 0.4 + yi * 0.2}>
              <circle
                cx={c.x}
                cy={y}
                r="8"
                fill={INK.panelHi}
                stroke={ci === 2 ? GOLD : PURPLE}
                strokeWidth="2"
              />
            </Pulse>
          </Reveal>
        )),
      )}
      <FadeText
        x="170"
        y="464"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={1.6}
      >
        SNARC · 1951
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Claude Shannon ───────────── */

function ShannonSlide() {
  const { en } = useDeck();
  return (
    <Profile
      name="Claude Shannon (1916–2001)"
      sub={
        en
          ? '"The Father of Information Theory"'
          : '"El Padre de la Teoría de la Información"'
      }
      color={BLUE}
      hair="hsl(25,25%,30%)"
      place="Bell Labs / MIT"
      feats={
        en
          ? [
              {
                icon: Ruler,
                title: "Information Theory (1948)",
                desc: "Defined how to measure and transmit information mathematically",
                color: BLUE,
              },
              {
                icon: Binary,
                title: 'Invented the "Bit"',
                desc: "The basic unit of digital information (0 or 1)",
                color: GOLD,
              },
              {
                icon: Zap,
                title: "Boolean Logic in Circuits",
                desc: "Proved circuits can perform logical operations (1937)",
                color: GREEN,
              },
              {
                icon: Bot,
                title: "Built Theseus (1950)",
                desc: 'Maze-solving mouse — one of the first "learning machines"',
                color: PURPLE,
              },
            ]
          : [
              {
                icon: Ruler,
                title: "Teoría de la Información (1948)",
                desc: "Definió cómo medir y transmitir información matemáticamente",
                color: BLUE,
              },
              {
                icon: Binary,
                title: 'Inventó el "Bit"',
                desc: "La unidad básica de información digital (0 o 1)",
                color: GOLD,
              },
              {
                icon: Zap,
                title: "Lógica Booleana en Circuitos",
                desc: "Demostró que circuitos pueden hacer operaciones lógicas (1937)",
                color: GREEN,
              },
              {
                icon: Bot,
                title: "Construyó Theseus (1950)",
                desc: 'Ratón que resolvía laberintos — una de las primeras "máquinas que aprenden"',
                color: PURPLE,
              },
            ]
      }
      art={<MazeAndBits />}
    />
  );
}

/**
 * Bits streaming down a wire and Theseus the mouse solving a maze.
 *
 * The maze is a 5×4 grid (cells 36×34, origin 76,316) carved as a spanning tree, so it has
 * exactly one solution: entrance at the top of the top-left cell, goal in the bottom-right
 * cell, with dead ends on the left and bottom. `route` runs through cell centres along open
 * passages only.
 */
function MazeAndBits() {
  const { reduced } = useDeck();
  const route = "M94,306 L94,367 L130,367 L130,333 L238,333 L238,367 L166,367 L166,401 L238,401 L238,435";
  const walls = [
    // Outer frame, with a gap at the top-left for the entrance
    "M112,316 L256,316 L256,452 L76,452 L76,316",
    // Inner walls
    "M112,316 L112,350",
    "M148,350 L148,418",
    "M220,418 L220,452",
    "M148,350 L220,350",
    "M112,384 L148,384",
    "M184,384 L256,384",
    "M112,418 L220,418",
  ];
  return (
    <g>
      <Reveal delay={0.9}>
        <rect
          x="68"
          y="306"
          width="196"
          height="154"
          rx="8"
          fill="hsl(220,25%,6%)"
          stroke={BLUE}
          strokeOpacity="0.2"
        />
        {walls.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke={BLUE}
            strokeOpacity="0.6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </Reveal>
      <DrawPath
        d={route}
        stroke={GOLD}
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeDasharray="3 5"
        delay={1.4}
        duration={1.6}
      />
      {!reduced && (
        <circle
          r="6"
          fill={PURPLE}
          stroke={INK.text}
          strokeWidth="1.5"
          opacity="0"
        >
          <animateMotion
            dur={`${paced(4)}s`}
            begin={`${paced(1.6)}s`}
            repeatCount="indefinite"
            path={route}
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.05;0.9;1"
            dur={`${paced(4)}s`}
            begin={`${paced(1.6)}s`}
            repeatCount="indefinite"
          />
        </circle>
      )}
      <Pulse scale={1.3} duration={1.2}>
        <circle cx="238" cy="435" r="5" fill={GREEN} />
      </Pulse>
      <FlowGlyphs
        path="M277,300 L277,460"
        glyphs={["0", "1", "1", "0", "1"]}
        dur={3}
        color={GOLD}
        delay={1.2}
        fontSize={14}
      />
    </g>
  );
}

/* ───────────── 4. Other key attendees ───────────── */

function AttendeesSlide() {
  const { en } = useDeck();
  const people = en
    ? [
        {
          icon: Target,
          name: "Nathaniel Rochester",
          desc: "IBM engineer, designed the IBM 701 — IBM's first scientific computer",
          color: BLUE,
        },
        {
          icon: PenLine,
          name: "Allen Newell",
          desc: "Co-created Logic Theorist — first AI program (1956)",
          color: GREEN,
        },
        {
          icon: Building2,
          name: "Herbert Simon",
          desc: "Nobel laureate, pioneered bounded rationality & AI problem-solving",
          color: GOLD,
        },
        {
          icon: Shuffle,
          name: "Arthur Samuel",
          desc: 'Coined "machine learning" — checkers program that improved itself',
          color: PURPLE,
        },
        {
          icon: BarChart3,
          name: "Ray Solomonoff",
          desc: "Founded algorithmic probability — mathematical basis for induction",
          color: RED,
        },
      ]
    : [
        {
          icon: Target,
          name: "Nathaniel Rochester",
          desc: "Ingeniero de IBM, diseñó la IBM 701 — su 1ª computadora científica",
          color: BLUE,
        },
        {
          icon: PenLine,
          name: "Allen Newell",
          desc: "Co-creó Logic Theorist — primer programa de IA (1956)",
          color: GREEN,
        },
        {
          icon: Building2,
          name: "Herbert Simon",
          desc: "Nobel, pionero en racionalidad limitada y resolución de problemas",
          color: GOLD,
        },
        {
          icon: Shuffle,
          name: "Arthur Samuel",
          desc: 'Acuñó "machine learning" — programa de damas que mejoraba solo',
          color: PURPLE,
        },
        {
          icon: BarChart3,
          name: "Ray Solomonoff",
          desc: "Fundó probabilidad algorítmica — base matemática para la inducción",
          color: RED,
        },
      ];
  const hairs = [
    "hsl(25,30%,22%)",
    "hsl(0,0%,15%)",
    "hsl(0,0%,75%)",
    "hsl(30,20%,40%)",
    "hsl(20,35%,18%)",
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The conference brought together brilliant minds beyond the organizers"
            : "La conferencia reunió mentes brillantes más allá de los organizadores"
        }
      >
        {en ? "Other Key Attendees" : "Otros Asistentes Clave"}
      </SlideTitle>
      {people.map((p, i) => {
        const y = 94 + i * 76;
        const d = 0.2 + i * 0.22;
        return (
          <g key={p.name}>
            <Card x={60} y={y} w={680} h={64} r={14} delay={d} stroke={p.color}>
              <text
                x="160"
                y={y + 27}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {p.name}
              </text>
              <text x="160" y={y + 48} fill={INK.body} fontSize="12.5">
                {p.desc}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <circle
                cx="108"
                cy={y + 32}
                r="24"
                fill={INK.panelHi}
                stroke={p.color}
                strokeWidth="1.5"
              />
            </Reveal>
            <Person
              x={108}
              y={y + 26}
              s={0.5}
              color={p.color}
              hair={hairs[i]}
              delay={d + 0.25}
            />
            <IconBadge
              icon={p.icon}
              x={708}
              y={y + 32}
              size={30}
              color={p.color}
              delay={d + 0.35}
              ripple={false}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Legacy: one summer, many branches ───────────── */

function LegacySlide() {
  const { en, tone, ids } = useDeck();
  const items = en
    ? [
        {
          icon: MessageSquare,
          text: 'The term "Artificial Intelligence" was officially born',
          color: GOLD,
        },
        {
          icon: Landmark,
          text: "MIT and Stanford AI Labs were founded shortly after",
          color: BLUE,
        },
        {
          icon: Coins,
          text: "DARPA began funding AI research for decades",
          color: GREEN,
        },
        {
          icon: Brain,
          text: "Established AI as an independent academic discipline",
          color: PURPLE,
        },
        {
          icon: Microscope,
          text: "Separated AI from cybernetics and computer science",
          color: RED,
        },
        {
          icon: Globe,
          text: "Inspired generations of researchers worldwide",
          color: GOLD,
        },
      ]
    : [
        {
          icon: MessageSquare,
          text: 'Nació oficialmente el término "Inteligencia Artificial"',
          color: GOLD,
        },
        {
          icon: Landmark,
          text: "Se fundaron los laboratorios de IA de MIT y Stanford poco después",
          color: BLUE,
        },
        {
          icon: Coins,
          text: "DARPA comenzó a financiar investigación en IA por décadas",
          color: GREEN,
        },
        {
          icon: Brain,
          text: "Estableció la IA como disciplina académica independiente",
          color: PURPLE,
        },
        {
          icon: Microscope,
          text: "Separó la IA de la cibernética y las ciencias de la computación",
          color: RED,
        },
        {
          icon: Globe,
          text: "Inspiró a generaciones de investigadores en todo el mundo",
          color: GOLD,
        },
      ];
  const root = { x: 80, y: 268 };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What came out of that summer workshop?"
            : "¿Qué salió de ese taller de verano?"
        }
      >
        {en ? "The Dartmouth Legacy" : "El Legado de Dartmouth"}
      </SlideTitle>

      {items.map((it, i) => {
        const y = 118 + i * 63;
        const d = `M${root.x + 40},${root.y} C${root.x + 110},${root.y} ${root.x + 90},${y} 222,${y}`;
        const delay = 0.6 + i * 0.22;
        return (
          <g key={it.text}>
            <DrawPath
              d={d}
              stroke={it.color}
              strokeOpacity="0.55"
              strokeWidth="2"
              delay={delay}
              duration={0.6}
            />
            <FlowDots
              path={d}
              count={1}
              dur={2.2}
              r={3}
              color={it.color}
              delay={delay + 0.6}
            />
            <IconBadge
              icon={it.icon}
              x={242}
              y={y}
              size={34}
              color={it.color}
              delay={delay + 0.4}
              ripple={false}
            />
            <FadeText
              x="268"
              y={y + 5}
              fill={INK.text}
              fontSize="13"
              delay={delay + 0.5}
            >
              {it.text}
            </FadeText>
          </g>
        );
      })}

      <Reveal from="scale" spring delay={0.2}>
        <Pulse scale={1.06} duration={2.4}>
          <circle
            cx={root.x}
            cy={root.y}
            r="44"
            fill={INK.panel}
            stroke={tone(60)}
            strokeWidth="2.5"
            filter={`url(#${ids.glow})`}
          />
          <Sparkles
            x={root.x - 13}
            y={root.y - 30}
            width={26}
            height={26}
            color={tone(70)}
          />
          <text
            x={root.x}
            y={root.y + 16}
            textAnchor="middle"
            fill={tone(75)}
            fontSize="16"
            fontWeight="900"
          >
            1956
          </text>
        </Pulse>
      </Reveal>

      <FadeText
        x="400"
        y="476"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13"
        fontWeight="600"
        delay={2.4}
      >
        {en
          ? "70+ years later, AI is one of the most transformative technologies in history"
          : "70+ años después, la IA es una de las tecnologías más transformadoras de la historia"}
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
        x={50}
        y={76}
        w={700}
        h={354}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={110}
        y={112}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Landmark,
                  text: "Dartmouth 1956: the official birth of AI",
                  color: tone(66),
                },
                {
                  icon: Code2,
                  text: 'McCarthy: coined "AI", created LISP, founded AI labs',
                  color: GOLD,
                },
                {
                  icon: Brain,
                  text: "Minsky: neural networks pioneer, MIT AI Lab",
                  color: PURPLE,
                },
                {
                  icon: Binary,
                  text: "Shannon: information theory, the bit, Boolean circuits",
                  color: BLUE,
                },
                {
                  icon: BarChart3,
                  text: "Rochester: IBM engineer, enabled the conference",
                  color: GREEN,
                },
                {
                  icon: PenLine,
                  text: "Newell & Simon: created the first AI program",
                  color: RED,
                },
                {
                  icon: Sparkles,
                  text: "Together they launched a revolution that continues today",
                  color: tone(66),
                },
              ]
            : [
                {
                  icon: Landmark,
                  text: "Dartmouth 1956: el nacimiento oficial de la IA",
                  color: tone(66),
                },
                {
                  icon: Code2,
                  text: 'McCarthy: acuñó "IA", creó LISP, fundó laboratorios',
                  color: GOLD,
                },
                {
                  icon: Brain,
                  text: "Minsky: pionero en redes neuronales, MIT AI Lab",
                  color: PURPLE,
                },
                {
                  icon: Binary,
                  text: "Shannon: teoría de la información, el bit, circuitos booleanos",
                  color: BLUE,
                },
                {
                  icon: BarChart3,
                  text: "Rochester: ingeniero de IBM, hizo posible la conferencia",
                  color: GREEN,
                },
                {
                  icon: PenLine,
                  text: "Newell y Simon: crearon el primer programa de IA",
                  color: RED,
                },
                {
                  icon: Sparkles,
                  text: "Juntos lanzaron una revolución que continúa hoy",
                  color: tone(66),
                },
              ]
        }
      />
      <CompleteCTA />
    </g>
  );
}
