import { m } from "motion/react";
import {
  Bomb,
  Briefcase,
  Building2,
  Coins,
  Factory,
  FileText,
  Flame,
  Flag,
  Globe,
  GraduationCap,
  HardDrive,
  Landmark,
  Lightbulb,
  Microscope,
  Newspaper,
  Presentation,
  Snowflake,
  Trophy,
  User,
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
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Snowfall,
  useDeck,
} from "./kit";

const ICE = "hsl(200,75%,62%)";
const WARM = "hsl(30,80%,58%)";
const GREEN = "hsl(130,50%,55%)";
const RED = "hsl(0,62%,60%)";
const GOLD = "hsl(45,80%,60%)";
const PURPLE = "hsl(280,55%,64%)";

export function LearnCortesFondos() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Funding Cuts" : "Cortes de Fondos"}
      subtitle={
        en
          ? "The AI Winters that nearly killed the field"
          : "Los inviernos de la IA que casi matan el campo"
      }
      hue={200}
      sat={70}
      slides={[
        WintersSlide,
        FirstWinterSlide,
        ThawSlide,
        SecondWinterSlide,
        HumanCostSlide,
        BreakSlide,
        TakeawaysSlide,
      ]}
    />
  );
}

/** A big decorative snowflake that slowly spins. */
function BigFlake({
  x,
  y,
  size,
  delay,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
}) {
  return (
    <Reveal from="scale" delay={delay}>
      <m.g
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <Snowflake
          x={x - size / 2}
          y={y - size / 2}
          width={size}
          height={size}
          color={ICE}
          strokeWidth={1.2}
          opacity={0.35}
        />
      </m.g>
    </Reveal>
  );
}

/* ───────────── 0. The AI winters: a temperature timeline ───────────── */

function WintersSlide() {
  const { en, tone } = useDeck();
  const segs = [
    { x1: 104, x2: 224, color: WARM },
    { x1: 224, x2: 384, color: ICE },
    { x1: 384, x2: 494, color: WARM },
    { x1: 494, x2: 600, color: ICE },
    { x1: 600, x2: 700, color: GREEN },
  ];
  const labels = en
    ? [
        {
          x: 162,
          label: "1956-74",
          sub: "Golden Age",
          color: WARM,
          cold: false,
        },
        { x: 302, label: "1974-80", sub: "1st Winter", color: ICE, cold: true },
        {
          x: 437,
          label: "1980-87",
          sub: "Expert Systems",
          color: WARM,
          cold: false,
        },
        { x: 545, label: "1987-93", sub: "2nd Winter", color: ICE, cold: true },
        {
          x: 648,
          label: "2012+",
          sub: "Deep Learning",
          color: GREEN,
          cold: false,
        },
      ]
    : [
        {
          x: 162,
          label: "1956-74",
          sub: "Edad Dorada",
          color: WARM,
          cold: false,
        },
        {
          x: 302,
          label: "1974-80",
          sub: "1er Invierno",
          color: ICE,
          cold: true,
        },
        {
          x: 437,
          label: "1980-87",
          sub: "Sist. Expertos",
          color: WARM,
          cold: false,
        },
        {
          x: 545,
          label: "1987-93",
          sub: "2do Invierno",
          color: ICE,
          cold: true,
        },
        {
          x: 648,
          label: "2012+",
          sub: "Deep Learning",
          color: GREEN,
          cold: false,
        },
      ];
  // Temperature curve: warm high, cold low
  const temp =
    "M104,262 C164,250 200,250 224,280 C260,350 348,350 384,290 C425,250 466,250 494,290 C526,345 579,345 600,280 C633,200 667,190 700,180";
  return (
    <g>
      <Snowfall delay={0.5} />
      <SlideTitle
        sub={
          en
            ? "Two periods that froze all progress"
            : "Dos períodos que congelaron todo progreso"
        }
      >
        {en ? "The AI Winters" : "Los Inviernos de la IA"}
      </SlideTitle>

      <Reveal delay={0.1}>
        <rect
          x="80"
          y="100"
          width="640"
          height="56"
          rx="28"
          fill={INK.panel}
          stroke={tone(30)}
        />
      </Reveal>
      {segs.map((s, i) => (
        <m.rect
          key={s.x1}
          x={s.x1}
          y="118"
          height="20"
          rx="10"
          fill={s.color}
          fillOpacity="0.75"
          initial={{ width: 0 }}
          animate={{ width: s.x2 - s.x1 - 4 }}
          transition={{
            duration: 0.5,
            delay: 0.3 + i * 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
      {labels.map((l, i) => (
        <g key={l.label}>
          <FadeText
            x={l.x}
            y="182"
            textAnchor="middle"
            fill={l.color}
            fontSize="13"
            fontWeight="800"
            delay={0.5 + i * 0.35}
          >
            {l.label}
          </FadeText>
          <FadeText
            x={l.x}
            y="200"
            textAnchor="middle"
            fill={INK.muted}
            fontSize="12"
            delay={0.6 + i * 0.35}
          >
            {l.sub}
          </FadeText>
          {l.cold && (
            <Reveal from="scale" delay={0.6 + i * 0.35}>
              <Snowflake
                x={l.x - 46}
                y={171}
                width={13}
                height={13}
                color={ICE}
              />
            </Reveal>
          )}
        </g>
      ))}

      {/* The "temperature" of the field over time */}
      <DrawPath
        d={temp}
        stroke={tone(60)}
        strokeWidth="3"
        delay={2}
        duration={2}
      />
      <FlowDots
        path={temp}
        count={1}
        dur={5}
        r={5}
        color={INK.text}
        delay={4}
      />
      <BigFlake x={302} y={300} size={60} delay={2.2} />
      <BigFlake x={545} y={296} size={48} delay={2.6} />

      <Card
        x={150}
        y={386}
        w={500}
        h={56}
        r={16}
        delay={3}
        stroke={tone(45)}
        fill={tone(8)}
        glow
      >
        <text
          x="400"
          y="420"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="15"
          fontWeight="700"
        >
          {en
            ? "Two winters nearly killed AI as a scientific field"
            : "Dos inviernos casi matan la IA como campo científico"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. First winter: the reports ───────────── */

/** Width of each report document on the first-winter slide. */
const DOC_W = 350;

function FirstWinterSlide() {
  const { en, tone } = useDeck();
  const reports = [
    {
      x: 30,
      title: en ? "ALPAC Report (1966)" : "Informe ALPAC (1966)",
      who: en
        ? "U.S. Government advisory committee"
        : "Comité asesor del gobierno de EE.UU.",
      lines: en
        ? [
            "Machine translation is",
            "slower, less accurate,",
            "and twice as expensive",
            "as human translation.",
          ]
        : [
            "La traducción automática es",
            "más lenta, menos precisa,",
            "y dos veces más cara",
            "que la traducción humana.",
          ],
      result: en
        ? "Machine translation funding slashed"
        : "Fondos de traducción automática recortados",
    },
    {
      x: 420,
      title: en ? "Lighthill Report (1973)" : "Informe Lighthill (1973)",
      who: en
        ? "Sir James Lighthill, UK Government"
        : "Sir James Lighthill, Gobierno del Reino Unido",
      lines: en
        ? [
            '"In no part of the field',
            "have the discoveries",
            "produced the major impact",
            'that was then promised."',
          ]
        : [
            '"En ninguna parte del campo',
            "los descubrimientos han",
            "producido el gran impacto",
            'que se prometió."',
          ],
      result: en ? "UK slashes AI funding" : "UK recorta casi toda la IA",
    },
  ];
  const impact = en
    ? [
        {
          icon: Flag,
          text: "DARPA cut funding and demanded concrete applications",
        },
        {
          icon: Building2,
          text: "UK dismantled most of its AI research programs",
        },
        {
          icon: GraduationCap,
          text: "Many researchers avoided calling their work 'AI'",
        },
      ]
    : [
        {
          icon: Flag,
          text: "DARPA recortó fondos y exigió aplicaciones concretas",
        },
        {
          icon: Building2,
          text: "UK desmanteló la mayoría de sus programas de IA",
        },
        {
          icon: GraduationCap,
          text: "Muchos investigadores evitaron llamar 'IA' a su trabajo",
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The reports that froze everything"
            : "Los informes que lo congelaron todo"
        }
      >
        {en ? "First Winter (1974-1980)" : "Primer Invierno (1974-1980)"}
      </SlideTitle>
      {reports.map((r, ri) => {
        const d = 0.2 + ri * 0.6;
        return (
          <g key={r.title}>
            {/* A paper document sliding in */}
            <m.g
              initial={{ opacity: 0, y: -30, rotate: ri ? 4 : -4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 18,
                delay: d,
              }}
            >
              <path
                d={`M${r.x},${96} h${DOC_W - 24} l24,24 v176 a10,10 0 0 1 -10,10 h-${DOC_W - 20} a10,10 0 0 1 -10,-10 v-190 a10,10 0 0 1 10,-10 z`}
                fill={INK.panel}
                stroke={ICE}
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <path
                d={`M${r.x + DOC_W - 24},96 v24 h24`}
                fill="none"
                stroke={ICE}
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <FileText
                x={r.x + 20}
                y={110}
                width={20}
                height={20}
                color={ICE}
              />
              <text
                x={r.x + 48}
                y="126"
                fill={ICE}
                fontSize="15"
                fontWeight="800"
              >
                {r.title}
              </text>
              <text x={r.x + 16} y="150" fill={INK.muted} fontSize="12">
                {r.who}
              </text>
              {r.lines.map((line, li) => (
                <text
                  key={line}
                  x={r.x + 28}
                  y={178 + li * 19}
                  fill={INK.body}
                  fontSize="13"
                  fontStyle="italic"
                >
                  {line}
                </text>
              ))}
            </m.g>
            {/* The verdict stamped across */}
            <m.g
              initial={{ opacity: 0, scale: 1.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 15,
                delay: d + 0.9,
              }}
            >
              <rect
                x={r.x + 8}
                y="260"
                width={DOC_W - 16}
                height="30"
                rx="6"
                fill="hsl(0,45%,10%)"
                stroke={RED}
                strokeWidth="1.5"
              />
              <text
                x={r.x + DOC_W / 2}
                y="280"
                textAnchor="middle"
                fill={RED}
                fontSize="12"
                fontWeight="800"
              >
                → {r.result}
              </text>
            </m.g>
          </g>
        );
      })}
      <Card
        x={110}
        y={322}
        w={580}
        h={128}
        r={16}
        delay={1.9}
        stroke={RED}
        fill="hsl(0,35%,6%)"
      />
      <ConceptList
        x={150}
        y={354}
        dy={34}
        delay={2.2}
        fontSize={13}
        badge={26}
        items={impact.map((it) => ({ ...it, color: tone(65) }))}
      />
    </g>
  );
}

/* ───────────── 2. The brief thaw: expert systems boom and bust ───────────── */

function ThawSlide() {
  const { en, tone } = useDeck();
  const bars = [
    { x: 140, h: 60, year: "1980", val: "$" },
    { x: 240, h: 120, year: "1982", val: "$$" },
    { x: 340, h: 180, year: "1984", val: "$$$" },
    { x: 440, h: 220, year: "1986", val: "$$$$" },
    { x: 540, h: 80, year: "1988", val: null },
    { x: 640, h: 30, year: "1990", val: null },
  ];
  const base = 342;
  return (
    <g>
      <SlideTitle
        sub={
          en ? "1980-1987: a false spring" : "1980-1987: una falsa primavera"
        }
      >
        {en
          ? "The Brief Thaw: Expert Systems"
          : "El Breve Deshielo: Sistemas Expertos"}
      </SlideTitle>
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
        const warm = i < 4;
        const d = 0.3 + i * 0.3;
        const c = warm ? WARM : ICE;
        return (
          <g key={b.year}>
            <m.rect
              x={b.x - 30}
              width="60"
              rx="6"
              fill={c}
              fillOpacity="0.8"
              initial={{ height: 0, y: base }}
              animate={
                warm
                  ? { height: b.h, y: base - b.h }
                  : { height: [0, 240, b.h], y: [base, base - 240, base - b.h] }
              }
              transition={
                warm
                  ? { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] }
                  : {
                      duration: 1.1,
                      delay: d,
                      times: [0, 0.35, 1],
                      ease: "easeInOut",
                    }
              }
            />
            {b.val ? (
              <FadeText
                x={b.x}
                y={base - b.h - 10}
                textAnchor="middle"
                fill={c}
                fontSize="14"
                fontWeight="800"
                delay={d + 0.5}
              >
                {b.val}
              </FadeText>
            ) : (
              <Reveal from="scale" spring delay={d + 1}>
                {i === 4 ? (
                  <Bomb
                    x={b.x - 11}
                    y={base - b.h - 32}
                    width={22}
                    height={22}
                    color={RED}
                  />
                ) : (
                  <Snowflake
                    x={b.x - 11}
                    y={base - b.h - 32}
                    width={22}
                    height={22}
                    color={ICE}
                  />
                )}
              </Reveal>
            )}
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
      {/* Crash trajectory */}
      <DrawPath
        d="M440,112 Q500,110 540,250 T640,300"
        stroke={RED}
        strokeWidth="2"
        strokeDasharray="5 5"
        delay={2.6}
        duration={0.8}
      />
      <Snowfall count={12} delay={3} />

      <FadeText
        x="400"
        y="392"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2.8}
      >
        {en
          ? "Illustrative: from a few millions to billions... and then the crash"
          : "Ilustrativo: de unos pocos millones a miles de millones... y el desplome"}
      </FadeText>
      <Card
        x={140}
        y={412}
        w={520}
        h={46}
        r={14}
        delay={3.1}
        stroke={tone(45)}
        fill={tone(8)}
      >
        <text
          x="400"
          y="441"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "Same pattern: overpromise → disappointment → winter"
            : "Mismo patrón: sobrepromesa → decepción → invierno"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 3. Second winter: the LISP machine crash ───────────── */

function SecondWinterSlide() {
  const { en, reduced } = useDeck();
  const items = en
    ? [
        {
          icon: Factory,
          text: "Companies: Symbolics, IntelliCorp → bankrupt",
          color: RED,
        },
        {
          icon: Flag,
          text: "Japan's 5th Gen Project → $400M wasted",
          color: RED,
        },
        {
          icon: Landmark,
          text: "U.S. Strategic Computing Initiative → cancelled",
          color: RED,
        },
        {
          icon: User,
          text: 'Researchers avoided the term "AI" for years',
          color: ICE,
        },
        { icon: Newspaper, text: 'Media declared "AI is dead"', color: ICE },
      ]
    : [
        {
          icon: Factory,
          text: "Symbolics, IntelliCorp → bancarrota",
          color: RED,
        },
        {
          icon: Flag,
          text: "Proyecto 5ta Gen de Japón → $400M perdidos",
          color: RED,
        },
        {
          icon: Landmark,
          text: "Iniciativa Computación Estratégica → cancelada",
          color: RED,
        },
        {
          icon: User,
          text: 'Investigadores evitaban el término "IA"',
          color: ICE,
        },
        {
          icon: Newspaper,
          text: 'Los medios declararon "la IA está muerta"',
          color: ICE,
        },
      ];
  return (
    <g>
      <Snowfall count={18} delay={1} />
      <SlideTitle>
        {en ? "Second Winter (1987-1993)" : "Segundo Invierno (1987-1993)"}
      </SlideTitle>
      <Card
        x={70}
        y={78}
        w={660}
        h={136}
        r={16}
        delay={0.2}
        stroke={RED}
        fill="hsl(0,30%,6%)"
      >
        <text
          x="400"
          y="108"
          textAnchor="middle"
          fill={RED}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "The LISP Machine Crash" : "El Colapso de las Máquinas LISP"}
        </text>
        {(en
          ? [
              "Specialized AI hardware ($100K each) became obsolete overnight.",
              "Regular PCs could now do the same. The $500M market vanished.",
            ]
          : [
              "Hardware de IA ($100K c/u) se volvió obsoleto de la noche a la mañana.",
              "Las PCs normales hacían lo mismo. El mercado de $500M desapareció.",
            ]
        ).map((line, i) => (
          <text
            key={line}
            x="434"
            y={140 + i * 22}
            textAnchor="middle"
            fill={INK.body}
            fontSize="12.5"
          >
            {line}
          </text>
        ))}
      </Card>
      {/* The machine powers down and shakes */}
      <m.g
        initial={{ opacity: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                x: [0, -3, 3, -2, 2, 0],
                filter: ["grayscale(0)", "grayscale(0)", "grayscale(1)"],
              }
        }
        transition={{ duration: 1.4, delay: 0.8 }}
      >
        <HardDrive x={92} y={124} width={44} height={44} color={RED} />
      </m.g>
      <m.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <rect
          x="80"
          y="176"
          width="72"
          height="26"
          rx="13"
          fill="hsl(0,45%,12%)"
        />
        <CountUp
          x="116"
          y="194"
          textAnchor="middle"
          fill={RED}
          fontSize="13"
          fontWeight="800"
          from={500}
          to={0}
          prefix="$"
          suffix="M"
          delay={1.6}
          duration={2}
        />
      </m.g>

      <ConceptList
        x={170}
        y={252}
        dy={44}
        delay={1.8}
        fontSize={14}
        items={items}
      />
    </g>
  );
}

/* ───────────── 4. The human cost ───────────── */

function HumanCostSlide() {
  const { en, tone } = useDeck();
  const people = en
    ? [
        {
          icon: GraduationCap,
          title: "PhD students",
          text: "Couldn't get jobs. Their field was 'dead'.",
          color: ICE,
        },
        {
          icon: Presentation,
          title: "Professors",
          text: "Forced to rename their research to get funding.",
          color: GOLD,
        },
        {
          icon: Briefcase,
          title: "Engineers",
          text: "Laid off as AI companies went bankrupt.",
          color: RED,
        },
        {
          icon: Microscope,
          title: "Researchers",
          text: "Years of work discarded. Had to start over.",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: GraduationCap,
          title: "Estudiantes de doctorado",
          text: "No podían conseguir trabajo. Su campo estaba 'muerto'.",
          color: ICE,
        },
        {
          icon: Presentation,
          title: "Profesores",
          text: "Forzados a renombrar su investigación para conseguir fondos.",
          color: GOLD,
        },
        {
          icon: Briefcase,
          title: "Ingenieros",
          text: "Despedidos cuando las empresas de IA quebraron.",
          color: RED,
        },
        {
          icon: Microscope,
          title: "Investigadores",
          text: "Años de trabajo descartados. Tuvieron que empezar de cero.",
          color: PURPLE,
        },
      ];
  return (
    <g>
      <Snowfall count={20} />
      <SlideTitle
        sub={
          en
            ? "Real people affected by the winters"
            : "Personas reales afectadas por los inviernos"
        }
      >
        {en ? "The Human Cost" : "El Costo Humano"}
      </SlideTitle>
      {people.map((p, i) => {
        const y = 96 + i * 84;
        const d = 0.2 + i * 0.3;
        return (
          <g key={p.title}>
            <Card
              x={100}
              y={y}
              w={600}
              h={72}
              r={16}
              delay={d}
              stroke={p.color}
            >
              <text
                x="210"
                y={y + 30}
                fill={p.color}
                fontSize="15"
                fontWeight="800"
              >
                {p.title}
              </text>
              <text x="210" y={y + 53} fill={INK.body} fontSize="13">
                {p.text}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <circle
                cx="150"
                cy={y + 36}
                r="27"
                fill={INK.panelHi}
                stroke={p.color}
                strokeWidth="1.5"
              />
            </Reveal>
            <Person
              x={150}
              y={y + 30}
              s={0.55}
              color="hsl(210,12%,38%)"
              delay={d + 0.25}
            />
            <IconBadge
              icon={p.icon}
              x={664}
              y={y + 36}
              size={34}
              color={p.color}
              delay={d + 0.35}
              ripple={false}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="600"
        delay={1.8}
      >
        {en
          ? "Behind every 'winter' were real careers and real lives"
          : "Detrás de cada 'invierno' había carreras y vidas reales"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. What broke the cycle? ───────────── */

function BreakSlide() {
  const { en, ids, reduced } = useDeck();
  const forces = en
    ? [
        {
          x: 150,
          icon: Zap,
          title: "GPUs",
          sub: ["NVIDIA made massive", "parallel computing cheap"],
          year: "2000s",
          color: GREEN,
        },
        {
          x: 400,
          icon: Globe,
          title: "Big Data",
          sub: ["The internet created", "billions of training examples"],
          year: "2000s",
          color: ICE,
        },
        {
          x: 650,
          icon: Trophy,
          title: "AlexNet",
          sub: ["Deep Learning crushed", "ImageNet 2012 competition"],
          year: "2012",
          color: GOLD,
        },
      ]
    : [
        {
          x: 150,
          icon: Zap,
          title: "GPUs",
          sub: ["NVIDIA hizo la computación", "paralela masiva barata"],
          year: "2000s",
          color: GREEN,
        },
        {
          x: 400,
          icon: Globe,
          title: "Big Data",
          sub: ["Internet creó miles de", "millones de ejemplos"],
          year: "2000s",
          color: ICE,
        },
        {
          x: 650,
          icon: Trophy,
          title: "AlexNet",
          sub: ["Deep Learning arrasó", "la competencia ImageNet"],
          year: "2012",
          color: GOLD,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Three forces that ended the winters forever"
            : "Tres fuerzas que terminaron los inviernos para siempre"
        }
      >
        {en ? "What Broke the Cycle?" : "¿Qué Rompió el Ciclo?"}
      </SlideTitle>
      {forces.map((f, i) => {
        const d = 0.2 + i * 0.4;
        const path = `M${f.x},262 C${f.x},292 400,284 400,306`;
        return (
          <g key={f.title}>
            <Card
              x={f.x - 113}
              y={96}
              w={226}
              h={160}
              r={20}
              delay={d}
              stroke={f.color}
            >
              <text
                x={f.x}
                y="182"
                textAnchor="middle"
                fill={f.color}
                fontSize="17"
                fontWeight="800"
              >
                {f.title}
              </text>
              {f.sub.map((line, li) => (
                <text
                  key={line}
                  x={f.x}
                  y={204 + li * 17}
                  textAnchor="middle"
                  fill={INK.body}
                  fontSize="12.5"
                >
                  {line}
                </text>
              ))}
              <text
                x={f.x}
                y="244"
                textAnchor="middle"
                fill={INK.dim}
                fontSize="12"
              >
                {f.year}
              </text>
            </Card>
            <IconBadge
              icon={f.icon}
              x={f.x}
              y={136}
              size={44}
              color={f.color}
              delay={d + 0.2}
            />
            <DrawPath
              d={path}
              stroke={f.color}
              strokeOpacity="0.6"
              strokeWidth="2"
              delay={1.6 + i * 0.1}
              duration={0.5}
            />
            <FlowDots
              path={path}
              count={2}
              dur={1.4}
              r={3}
              color={f.color}
              delay={2.1}
            />
            {i < 2 && (
              <Reveal from="scale" spring delay={d + 0.4}>
                <text
                  x={f.x + 125}
                  y="184"
                  textAnchor="middle"
                  fill={INK.dim}
                  fontSize="26"
                  fontWeight="800"
                >
                  +
                </text>
              </Reveal>
            )}
          </g>
        );
      })}
      <Card
        x={150}
        y={306}
        w={500}
        h={84}
        r={16}
        delay={2}
        stroke={GREEN}
        fill="hsl(130,30%,7%)"
        glow
      >
        <text
          x="420"
          y="342"
          textAnchor="middle"
          fill={GREEN}
          fontSize="17"
          fontWeight="800"
        >
          {en ? "= The AI Renaissance" : "= El Renacimiento de la IA"}
        </text>
        <text x="400" y="370" textAnchor="middle" fill={INK.body} fontSize="13">
          {en
            ? "This time, the technology WAS ready to deliver"
            : "Esta vez, la tecnología SÍ estaba lista para cumplir"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={2.4}>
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
            x={186}
            y={320}
            width={30}
            height={30}
            color={WARM}
            filter={`url(#${ids.glow})`}
          />
        </m.g>
      </Reveal>
      <FadeText
        x="400"
        y="430"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2.8}
      >
        {en
          ? "Google, Facebook, Amazon invested billions"
          : "Google, Facebook, Amazon invirtieron miles de millones"}
      </FadeText>
      <Reveal from="up" delay={3.1}>
        <text
          x="400"
          y="456"
          textAnchor="middle"
          fill={GREEN}
          fontSize="13.5"
          fontWeight="700"
        >
          {en
            ? "And this time they got real results"
            : "Y esta vez obtuvieron resultados reales"}
        </text>
      </Reveal>
      <Pulse scale={1.1} duration={2}>
        <circle cx="400" cy="306" r="5" fill={GREEN} />
      </Pulse>
    </g>
  );
}

/* ───────────── 6. Key takeaways ───────────── */

function TakeawaysSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Key Takeaways" : "Conclusiones Clave"}</SlideTitle>
      <Card
        x={40}
        y={80}
        w={720}
        h={330}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={96}
        y={124}
        dy={50}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Snowflake,
                  text: "Two AI winters: 1974-80 and 1987-93",
                  color: ICE,
                },
                {
                  icon: FileText,
                  text: "Critical reports (ALPAC, Lighthill) triggered massive cuts",
                  color: GOLD,
                },
                {
                  icon: Coins,
                  text: "Governments and companies slashed funding",
                  color: RED,
                },
                {
                  icon: User,
                  text: "The word 'AI' became toxic — researchers avoided it",
                  color: PURPLE,
                },
                {
                  icon: Zap,
                  text: "GPUs + Big Data + Deep Learning ended the cycle",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Key lesson: without real results, the funding always leaves",
                  color: WARM,
                },
              ]
            : [
                {
                  icon: Snowflake,
                  text: "Dos inviernos de IA: 1974-80 y 1987-93",
                  color: ICE,
                },
                {
                  icon: FileText,
                  text: "Informes críticos (ALPAC, Lighthill) desencadenaron cortes masivos",
                  color: GOLD,
                },
                {
                  icon: Coins,
                  text: "Gobiernos y empresas recortaron fuertemente la financiación",
                  color: RED,
                },
                {
                  icon: User,
                  text: "La palabra 'IA' se volvió tóxica — investigadores la evitaban",
                  color: PURPLE,
                },
                {
                  icon: Zap,
                  text: "GPUs + Big Data + Deep Learning terminaron el ciclo",
                  color: GREEN,
                },
                {
                  icon: Lightbulb,
                  text: "Lección clave: sin resultados reales, la financiación siempre se va",
                  color: WARM,
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
