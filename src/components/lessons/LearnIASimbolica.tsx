import { m } from "motion/react";
import {
  Banknote,
  Bomb,
  Brain,
  CheckCircle2,
  Cog,
  Hospital,
  Hourglass,
  Library,
  RefreshCw,
  Scale,
  ScrollText,
  Snowflake,
  Stethoscope,
  Trophy,
  Waves,
  Wrench,
  Pill,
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
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(150,55%,55%)";
const ORANGE = "hsl(30,70%,60%)";
const RED = "hsl(0,65%,60%)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function LearnIASimbolica() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Symbolic AI (GOFAI)" : "IA Simbólica (GOFAI)"}
      subtitle={
        en
          ? "Good Old-Fashioned AI — Classic rule-based intelligence"
          : "Good Old-Fashioned AI — La inteligencia clásica basada en reglas"
      }
      hue={270}
      sat={70}
      slides={[
        WhatSlide,
        RulesSlide,
        MycinSlide,
        GoldenSlide,
        FailSlide,
        VersusSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Horizontal arrow that draws itself, with dots flowing along it. */
function FlowArrow({
  x1,
  x2,
  y,
  delay,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  delay: number;
  color: string;
}) {
  return (
    <g>
      <DrawLine
        x1={x1}
        y1={y}
        x2={x2 - 6}
        y2={y}
        stroke={color}
        strokeWidth="2.5"
        delay={delay}
        duration={0.4}
      />
      <m.path
        d={`M${x2 - 10},${y - 6} L${x2},${y} L${x2 - 10},${y + 6}`}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.35 }}
      />
      <FlowDots
        path={`M${x1},${y} L${x2 - 8},${y}`}
        count={2}
        dur={1.1}
        r={3}
        color={color}
        delay={delay + 0.4}
      />
    </g>
  );
}

/* ───────────── 0. What is Symbolic AI? Expert → rules → decision ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The first approach to building artificial intelligence"
            : "El primer enfoque para construir inteligencia artificial"
        }
      >
        {en ? "What Is Symbolic AI?" : "¿Qué es la IA Simbólica?"}
      </SlideTitle>
      <Card
        x={180}
        y={100}
        w={440}
        h={90}
        r={16}
        delay={0.2}
        stroke={tone(45)}
        fill={tone(11)}
        glow
      >
        <text
          x="400"
          y="176"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="13"
        >
          {en
            ? "Rules manually written by human experts"
            : "Reglas escritas manualmente por expertos humanos"}
        </text>
      </Card>
      <Typewriter
        x="400"
        y="143"
        textAnchor="middle"
        fill={INK.text}
        fontSize="18"
        fontWeight="800"
        fontFamily={MONO}
        delay={0.5}
        speed={22}
        text={en ? '"IF X happens → THEN do Y"' : '"IF pasa X → THEN haz Y"'}
      />

      <Card x={70} y={228} w={150} h={104} r={14} delay={1} stroke={tone(32)}>
        <text x="145" y="320" textAnchor="middle" fill={INK.body} fontSize="13">
          {en ? "Expert" : "Experto"}
        </text>
      </Card>
      <Person x={145} y={254} s={0.8} delay={1.1} />

      <FlowArrow x1={226} x2={284} y={280} delay={1.4} color={tone(55)} />

      <Card
        x={290}
        y={228}
        w={220}
        h={104}
        r={14}
        delay={1.5}
        stroke={tone(45)}
        fill={tone(11)}
      >
        <text
          x="400"
          y="318"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "Rule Engine" : "Motor de Reglas"}
        </text>
      </Card>
      <Reveal from="scale" delay={1.7}>
        <ScrollText x={350} y={250} width={36} height={36} color={tone(68)} />
        <m.g
          style={{ transformOrigin: "50% 50%" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        >
          <Cog x={410} y={254} width={30} height={30} color={tone(55)} />
        </m.g>
      </Reveal>

      <FlowArrow x1={516} x2={574} y={280} delay={1.9} color={tone(55)} />

      <Card x={580} y={228} w={150} h={104} r={14} delay={2} stroke={GREEN}>
        <text x="655" y="320" textAnchor="middle" fill={INK.body} fontSize="13">
          {en ? "Decision" : "Decisión"}
        </text>
      </Card>
      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 11, delay: 2.3 }}
      >
        <Pulse scale={1.12} duration={1.4} delay={2.4}>
          <CheckCircle2 x={635} y={250} width={40} height={40} color={GREEN} />
        </Pulse>
      </m.g>

      <Card x={110} y={370} w={580} h={52} r={12} delay={2.4} stroke={tone(28)}>
        <text
          x="400"
          y="401"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "It doesn't learn from data — it only follows explicit instructions"
            : "No aprende de datos — solo sigue instrucciones explícitas"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. How the rules work: a patient travels the decision tree ───────────── */

function RulesSlide() {
  const { en, tone } = useDeck();
  const node = (
    x: number,
    y: number,
    w: number,
    label: string,
    d: number,
    opts: { mono?: boolean; dim?: boolean } = {},
  ) => (
    <Reveal from="scale" spring delay={d}>
      <rect
        x={x - w / 2}
        y={y - 22}
        width={w}
        height={44}
        rx="10"
        fill={opts.dim ? INK.panel : tone(13)}
        stroke={opts.dim ? INK.stroke : tone(45)}
        strokeWidth="1.5"
      />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fill={opts.dim ? INK.muted : INK.text}
        fontSize="13.5"
        fontFamily={opts.mono ? MONO : undefined}
      >
        {label}
      </text>
    </Reveal>
  );
  const leaf = (x: number, label: string, color: string, d: number) => (
    <m.g
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 15, delay: d }}
    >
      <rect
        x={x - 95}
        y={286}
        width="190"
        height="50"
        rx="12"
        fill={INK.panelHi}
        stroke={color}
        strokeWidth="2"
      />
      <text
        x={x}
        y={316}
        textAnchor="middle"
        fill={color}
        fontSize="14.5"
        fontWeight="800"
      >
        {label}
      </text>
    </m.g>
  );
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "A chain of IF/THEN logic — like a decision tree"
            : "Una cadena de lógica IF/THEN — como un árbol de decisiones"
        }
      >
        {en ? "How Do the Rules Work?" : "¿Cómo funcionan las reglas?"}
      </SlideTitle>
      <DrawLine
        x1={360}
        y1={154}
        x2={250}
        y2={196}
        stroke={tone(40)}
        strokeWidth="2"
        delay={0.5}
        duration={0.4}
      />
      <DrawLine
        x1={440}
        y1={154}
        x2={550}
        y2={196}
        stroke={tone(40)}
        strokeWidth="2"
        delay={0.5}
        duration={0.4}
      />
      <DrawLine
        x1={210}
        y1={240}
        x2={160}
        y2={286}
        stroke={tone(40)}
        strokeWidth="2"
        delay={1.1}
        duration={0.4}
      />
      <DrawLine
        x1={290}
        y1={240}
        x2={350}
        y2={286}
        stroke={tone(40)}
        strokeWidth="2"
        delay={1.1}
        duration={0.4}
      />
      <FadeText
        x="284"
        y="176"
        fill={GREEN}
        fontSize="12.5"
        fontWeight="800"
        delay={0.8}
      >
        {en ? "YES" : "SÍ"}
      </FadeText>
      <FadeText
        x="498"
        y="176"
        fill={RED}
        fontSize="12.5"
        fontWeight="800"
        delay={0.8}
      >
        NO
      </FadeText>
      {node(400, 132, 220, en ? "IF fever > 38°C" : "IF fiebre > 38°C", 0.2, {
        mono: true,
      })}
      {node(250, 218, 210, en ? "AND headache?" : "AND dolor_cabeza?", 0.8, {
        mono: true,
      })}
      {node(
        550,
        218,
        240,
        en ? "Check other rules..." : "Verificar otras reglas...",
        0.9,
        { dim: true },
      )}
      {leaf(160, en ? "THEN → Flu" : "THEN → Gripe", GREEN, 1.4)}
      {leaf(360, en ? "THEN → Infection" : "THEN → Infección", ORANGE, 1.55)}

      {/* Cases travelling down the tree */}
      <FlowDots
        path="M400,132 L250,218 L160,311"
        count={1}
        dur={2.6}
        r={6}
        color={tone(75)}
        delay={1.8}
      />
      <FlowDots
        path="M400,132 L250,218 L360,311"
        count={1}
        dur={2.6}
        r={6}
        color={tone(75)}
        delay={3.1}
      />
      <FlowDots
        path="M400,132 L550,218"
        count={1}
        dur={1.8}
        r={6}
        color={INK.muted}
        delay={2.4}
      />

      {/* Thermometer illustration */}
      <Reveal from="right" delay={1.6}>
        <rect
          x="590"
          y="270"
          width="150"
          height="80"
          rx="14"
          fill={INK.panel}
          stroke={INK.stroke}
        />
        <Pulse scale={1.08} duration={1.6}>
          <Stethoscope
            x={604}
            y={290}
            width={40}
            height={40}
            color={tone(65)}
          />
        </Pulse>
        <CountUp
          x="702"
          y="318"
          textAnchor="middle"
          fill={RED}
          fontSize="16"
          fontWeight="800"
          from={36}
          to={38.6}
          decimals={1}
          suffix="°"
          delay={1.8}
          duration={1.6}
        />
      </Reveal>

      <Card x={110} y={378} w={580} h={52} r={12} delay={2} stroke={tone(28)}>
        <text
          x="400"
          y="409"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "Every possible scenario must be pre-programmed"
            : "Cada escenario posible debe estar pre-programado"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. MYCIN (1976) ───────────── */

function MycinSlide() {
  const { en, tone } = useDeck();
  const code = en
    ? [
        "IF gram = negative",
        "AND morphology = rod",
        "AND patient = immunocomp",
        "THEN bacteria = Pseudo",
        "  confidence = 0.8",
      ]
    : [
        "IF gram = negativo",
        "AND morfología = bastón",
        "AND paciente = inmunocomp",
        "THEN bacteria = Pseudo",
        "  confianza = 0.8",
      ];
  const stats = en
    ? [
        { x: 200, to: 600, suffix: "+", label: "rules", bar: 0 },
        { x: 400, to: 69, suffix: "%", label: "accuracy", bar: 0.69 },
        { x: 600, to: 65, suffix: "%", label: "human doctors avg", bar: 0.65 },
      ]
    : [
        { x: 200, to: 600, suffix: "+", label: "reglas", bar: 0 },
        { x: 400, to: 69, suffix: "%", label: "precisión", bar: 0.69 },
        { x: 600, to: 65, suffix: "%", label: "promedio doctores", bar: 0.65 },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "One of the first medical expert systems ever built"
            : "Uno de los primeros sistemas expertos médicos jamás construido"
        }
      >
        {en ? "Real Example: MYCIN (1976)" : "Ejemplo Real: MYCIN (1976)"}
      </SlideTitle>
      <Card x={50} y={104} w={180} h={132} r={14} delay={0.2} stroke={tone(32)}>
        <text
          x="140"
          y="200"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "Human Expert" : "Experto Humano"}
        </text>
        <text
          x="140"
          y="220"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "Writes 600+ rules" : "Escribe 600+ reglas"}
        </text>
      </Card>
      <Person x={140} y={128} s={0.75} color="hsl(0,0%,85%)" delay={0.3} />
      <Stethoscope x={152} y={150} width={20} height={20} color={tone(60)} />

      <FlowArrow x1={234} x2={290} y={170} delay={0.6} color={tone(55)} />

      <Card
        x={296}
        y={96}
        w={244}
        h={150}
        r={14}
        delay={0.7}
        stroke={tone(50)}
        fill={tone(9)}
        glow
      >
        <text
          x="418"
          y="122"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="15"
          fontWeight="900"
        >
          MYCIN
        </text>
      </Card>
      {code.map((line, i) => (
        <Typewriter
          key={i}
          x="310"
          y={146 + i * 20}
          fill={i === 3 ? GREEN : INK.body}
          fontSize="12"
          fontFamily={MONO}
          delay={1 + i * 0.45}
          speed={45}
          text={line}
        />
      ))}

      <FlowArrow x1={544} x2={600} y={170} delay={3.2} color={GREEN} />

      <Card x={606} y={104} w={150} h={132} r={14} delay={3.3} stroke={GREEN}>
        <text
          x="681"
          y="200"
          textAnchor="middle"
          fill={GREEN}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "Diagnosis" : "Diagnóstico"}
        </text>
        <text
          x="681"
          y="220"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "+ treatment" : "+ tratamiento"}
        </text>
      </Card>
      <m.g
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 12, delay: 3.5 }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <Pill x={663} y={132} width={36} height={36} color={GREEN} />
      </m.g>

      {stats.map((s, i) => {
        const d = 1.2 + i * 0.3;
        return (
          <g key={s.label}>
            <CountUp
              x={s.x}
              y="300"
              textAnchor="middle"
              fill={i === 2 ? INK.body : tone(72)}
              fontSize="28"
              fontWeight="900"
              to={s.to}
              suffix={s.suffix}
              delay={d}
              duration={1.4}
            />
            <FadeText
              x={s.x}
              y="322"
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12.5"
              delay={d}
            >
              {s.label}
            </FadeText>
            {s.bar > 0 && (
              <>
                <rect
                  x={s.x - 60}
                  y="332"
                  width="120"
                  height="8"
                  rx="4"
                  fill={INK.panelHi}
                />
                <GrowBar
                  x={s.x - 60}
                  y={332}
                  w={120 * s.bar}
                  h={8}
                  r={4}
                  fill={i === 1 ? tone(60) : INK.dim}
                  delay={d + 0.2}
                  duration={1.2}
                />
              </>
            )}
          </g>
        );
      })}
      <Reveal from="up" delay={2.6}>
        {/* Beside the winning "69%", clear of the MYCIN card above */}
        <Trophy
          x={434}
          y={275}
          width={24}
          height={24}
          color="hsl(45,85%,60%)"
        />
      </Reveal>

      <Card
        x={90}
        y={372}
        w={620}
        h={52}
        r={12}
        delay={2.4}
        stroke={tone(32)}
        fill={tone(7)}
      >
        <text
          x="400"
          y="403"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="13.5"
          fontWeight="700"
        >
          {en
            ? "MYCIN outperformed most human doctors — but was never deployed"
            : "MYCIN superó a la mayoría de los doctores — pero nunca se desplegó"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 3. The golden age, then the crash ───────────── */

function GoldenSlide() {
  const { en, tone } = useDeck();
  const domains: {
    icon: LucideIcon;
    label: string;
    sub: string;
    desc: string;
  }[] = en
    ? [
        {
          icon: Hospital,
          label: "Medicine",
          sub: "MYCIN, CADUCEUS",
          desc: "Diagnose diseases",
        },
        {
          icon: Scale,
          label: "Law",
          sub: "Legal reasoning",
          desc: "Analyze contracts",
        },
        {
          icon: Wrench,
          label: "Engineering",
          sub: "XCON (DEC)",
          desc: "Configure computers",
        },
        {
          icon: Banknote,
          label: "Finance",
          sub: "Risk analysis",
          desc: "Evaluate loans",
        },
      ]
    : [
        {
          icon: Hospital,
          label: "Medicina",
          sub: "MYCIN, CADUCEUS",
          desc: "Diagnosticar pacientes",
        },
        {
          icon: Scale,
          label: "Derecho",
          sub: "Razonamiento legal",
          desc: "Analizar contratos",
        },
        {
          icon: Wrench,
          label: "Ingeniería",
          sub: "XCON (DEC)",
          desc: "Configurar computadoras",
        },
        {
          icon: Banknote,
          label: "Finanzas",
          sub: "Análisis de riesgo",
          desc: "Evaluar préstamos",
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "1980s: Companies bet big on Symbolic AI"
            : "1980s: Las empresas apostaron fuerte por la IA Simbólica"
        }
      >
        {en
          ? "The Golden Age: Expert Systems"
          : "La Edad Dorada: Sistemas Expertos"}
      </SlideTitle>
      {domains.map((dm, i) => {
        const x = 112 + i * 192;
        const d = 0.2 + i * 0.2;
        return (
          <g key={dm.label}>
            <Card
              x={x - 94}
              y={98}
              w={188}
              h={124}
              r={14}
              delay={d}
              stroke={tone(32)}
              fill={tone(8)}
            >
              <text
                x={x}
                y="164"
                textAnchor="middle"
                fill={tone(72)}
                fontSize="14"
                fontWeight="800"
              >
                {dm.label}
              </text>
              <text
                x={x}
                y="184"
                textAnchor="middle"
                fill={INK.body}
                fontSize="12.5"
              >
                {dm.sub}
              </text>
              <text
                x={x}
                y="204"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {dm.desc}
              </text>
            </Card>
            <IconBadge
              icon={dm.icon}
              x={x}
              y={128}
              size={38}
              color={tone(65)}
              delay={d + 0.15}
              ripple={false}
            />
          </g>
        );
      })}

      {/* Boom… and bust */}
      <rect x="70" y="236" width="660" height="80" rx="12" fill={INK.panel} />
      <DrawPath
        d="M90,304 C200,300 300,286 400,268 C470,256 540,246 600,244"
        fill="none"
        stroke={tone(62)}
        strokeWidth="3"
        strokeLinecap="round"
        delay={1.2}
        duration={1.4}
      />
      <DrawPath
        d="M600,244 C630,246 650,280 712,306"
        fill="none"
        stroke={RED}
        strokeWidth="3"
        strokeLinecap="round"
        delay={3.4}
        duration={0.6}
      />
      <m.circle
        cx="600"
        cy="244"
        r="6"
        fill={tone(72)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 2.6 }}
      />
      <FadeText
        x="600"
        y="232"
        textAnchor="middle"
        fill={tone(72)}
        fontSize="12.5"
        fontWeight="800"
        delay={2.6}
      >
        1988
      </FadeText>

      <Card
        x={60}
        y={330}
        w={680}
        h={74}
        r={14}
        delay={2.2}
        stroke={tone(40)}
        fill={tone(7)}
      >
        <text
          x="400"
          y="360"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="15"
          fontWeight="800"
        >
          {en
            ? "The AI industry reached billions of dollars (1988)"
            : "La industria de IA llegó a miles de millones de dólares (1988)"}
        </text>
        <text
          x="400"
          y="386"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="13"
        >
          {en
            ? "XCON saved DEC $40 million/year in configuration costs"
            : "XCON ahorró a DEC $40 millones/año en costos de configuración"}
        </text>
      </Card>
      <FadeText
        x="400"
        y="446"
        textAnchor="middle"
        fill={RED}
        fontSize="15"
        fontWeight="800"
        delay={3.4}
      >
        {en
          ? "But then... the collapse came"
          : "Pero entonces... llegó el colapso"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Why did it fail? ───────────── */

function FailSlide() {
  const { en, reduced } = useDeck();
  const items: {
    icon: LucideIcon;
    title: string;
    desc: string;
    severity: number;
    motion: "shake" | "spin" | "wave" | "none" | "wobble";
  }[] = en
    ? [
        {
          icon: Bomb,
          title: "Brittle",
          desc: "If a single rule is missing, the whole system fails",
          severity: 5,
          motion: "shake",
        },
        {
          icon: Hourglass,
          title: "Manual & Slow",
          desc: "Every rule must be written by a human — takes years",
          severity: 4,
          motion: "spin",
        },
        {
          icon: Waves,
          title: "Doesn't Scale",
          desc: "Real world has infinite combinations — impossible to cover all",
          severity: 5,
          motion: "wave",
        },
        {
          icon: Snowflake,
          title: "Rigid",
          desc: "Cannot adapt to new situations or unexpected inputs",
          severity: 4,
          motion: "none",
        },
        {
          icon: Wrench,
          title: "Maintenance Hell",
          desc: "10,000+ rules become impossible to update or debug",
          severity: 5,
          motion: "wobble",
        },
      ]
    : [
        {
          icon: Bomb,
          title: "Frágil",
          desc: "Si falta una sola regla, todo el sistema falla",
          severity: 5,
          motion: "shake",
        },
        {
          icon: Hourglass,
          title: "Manual y Lento",
          desc: "Cada regla debe ser escrita por un humano — toma años",
          severity: 4,
          motion: "spin",
        },
        {
          icon: Waves,
          title: "No Escala",
          desc: "El mundo real tiene infinitas combinaciones — imposible cubrirlas",
          severity: 5,
          motion: "wave",
        },
        {
          icon: Snowflake,
          title: "Rígida",
          desc: "No puede adaptarse a situaciones nuevas o entradas inesperadas",
          severity: 4,
          motion: "none",
        },
        {
          icon: Wrench,
          title: "Infierno de Mantenimiento",
          desc: "10,000+ reglas se vuelven imposibles de actualizar o depurar",
          severity: 5,
          motion: "wobble",
        },
      ];
  const loops = {
    shake: {
      animate: { x: [0, -2, 2, -2, 0] },
      transition: { duration: 0.5, repeat: Infinity, repeatDelay: 1.5 },
    },
    spin: {
      animate: { rotate: [0, 180] },
      transition: { duration: 1, repeat: Infinity, repeatDelay: 1.2 },
    },
    wave: {
      animate: { y: [0, -3, 0] },
      transition: {
        duration: 1.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
    wobble: {
      animate: { rotate: [0, -25, 15, 0] },
      transition: { duration: 1, repeat: Infinity, repeatDelay: 1 },
    },
    none: { animate: undefined, transition: undefined },
  };
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The fundamental limitations of rule-based AI"
            : "Las limitaciones fundamentales de la IA basada en reglas"
        }
      >
        {en ? "Why Did It Fail?" : "¿Por qué fracasó?"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 96 + i * 64;
        const d = 0.2 + i * 0.2;
        const lp = loops[it.motion];
        return (
          <g key={it.title}>
            <Card
              x={50}
              y={y}
              w={700}
              h={54}
              r={12}
              delay={d}
              stroke="hsl(0,40%,28%)"
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 13,
                delay: d + 0.1,
              }}
            >
              <circle
                cx="84"
                cy={y + 27}
                r="18"
                fill={INK.panelHi}
                stroke={RED}
                strokeWidth="1.5"
              />
              <m.g
                style={{ transformOrigin: "50% 50%" }}
                animate={reduced ? undefined : lp.animate}
                transition={lp.transition}
              >
                <it.icon x={73} y={y + 16} width={22} height={22} color={RED} />
              </m.g>
            </m.g>
            <FadeText
              x="114"
              y={y + 23}
              fill={RED}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {it.title}
            </FadeText>
            <FadeText
              x="114"
              y={y + 42}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {it.desc}
            </FadeText>
            {Array.from({ length: 5 }).map((_, j) => (
              <m.circle
                key={j}
                cx={652 + j * 18}
                cy={y + 27}
                r="5.5"
                fill={j < it.severity ? RED : INK.panelHi}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 14,
                  delay: d + 0.4 + j * 0.08,
                }}
              />
            ))}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="446"
        textAnchor="middle"
        fill={RED}
        fontSize="14.5"
        fontWeight="800"
        delay={1.6}
      >
        {en
          ? "These problems triggered the 2nd AI Winter (1987-1993)"
          : "Estos problemas desencadenaron el 2do Invierno IA (1987-1993)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Symbolic AI vs Machine Learning ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = en
    ? [
        { sym: "Rules written by humans", ml: "Rules learned from data" },
        { sym: "Explicit knowledge", ml: "Implicit patterns" },
        { sym: "Transparent (explainable)", ml: "Often a 'black box'" },
        { sym: "Breaks with edge cases", ml: "Handles ambiguity better" },
        { sym: "Needs domain experts", ml: "Needs data + compute" },
        { sym: "Fixed after deployment", ml: "Improves with more data" },
        { sym: "1950s-1980s dominant", ml: "2012+ dominant" },
      ]
    : [
        {
          sym: "Reglas escritas por humanos",
          ml: "Reglas aprendidas de datos",
        },
        { sym: "Conocimiento explícito", ml: "Patrones implícitos" },
        { sym: "Transparente (explicable)", ml: "A menudo 'caja negra'" },
        { sym: "Se rompe con casos borde", ml: "Maneja ambigüedad mejor" },
        {
          sym: "Necesita expertos del dominio",
          ml: "Necesita datos + cómputo",
        },
        { sym: "Fija después de desplegar", ml: "Mejora con más datos" },
        { sym: "Dominante 1950s-1980s", ml: "Dominante 2012+" },
      ];
  // Scattered points that the ML side "learns" to line up
  const pts = [-3, -2, -1, 0, 1, 2, 3].map((k, i) => ({
    x: 640 + k * 12,
    y: 108 - k * 5,
    jitter: ((i * 37) % 11) - 5,
  }));
  return (
    <g>
      <SlideTitle>
        {en
          ? "Symbolic AI vs Machine Learning"
          : "IA Simbólica vs Machine Learning"}
      </SlideTitle>
      <Card
        x={50}
        y={72}
        w={330}
        h={356}
        r={16}
        delay={0.1}
        stroke={tone(45)}
        fill={tone(7)}
      />
      <Card
        x={420}
        y={72}
        w={330}
        h={356}
        r={16}
        delay={0.2}
        stroke={GREEN}
        fill="hsl(150,30%,7%)"
      />

      {/* Symbolic: rule lines being written */}
      <ScrollText x={80} y={90} width={34} height={34} color={tone(66)} />
      {[0, 1, 2].map((k) => (
        <DrawLine
          key={k}
          x1={126}
          y1={98 + k * 10}
          x2={126 + 40 + k * 14}
          y2={98 + k * 10}
          stroke={tone(55)}
          strokeWidth="3"
          delay={0.4 + k * 0.3}
          duration={0.4}
        />
      ))}
      <text
        x="215"
        y="156"
        textAnchor="middle"
        fill={tone(70)}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Symbolic AI" : "IA Simbólica"}
      </text>

      {/* ML: points snap onto a learned line */}
      <Brain x={450} y={90} width={34} height={34} color={GREEN} />
      <DrawLine
        x1={596}
        y1={126}
        x2={684}
        y2={90}
        stroke={GREEN}
        strokeOpacity="0.5"
        strokeWidth="2"
        delay={1.4}
        duration={0.6}
      />
      {pts.map((p, i) => (
        <m.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3.5"
          fill={GREEN}
          initial={{ y: p.jitter * 3, opacity: 0 }}
          animate={
            reduced
              ? { y: 0, opacity: 1 }
              : { y: [p.jitter * 3, p.jitter * 3, 0, 0], opacity: 1 }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: 3,
                  times: [0, 0.3, 0.6, 1],
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 0.4,
                }
          }
        />
      ))}
      <text
        x="585"
        y="156"
        textAnchor="middle"
        fill={GREEN}
        fontSize="16"
        fontWeight="900"
      >
        Machine Learning
      </text>

      {rows.map((r, i) => {
        const y = 196 + i * 32;
        const d = 0.6 + i * 0.2;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d }}
            >
              <circle cx="74" cy={y - 4} r="3" fill={tone(55)} />
              <text x="86" y={y} fill={INK.body} fontSize="12.5">
                {r.sym}
              </text>
            </m.g>
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d + 0.1 }}
            >
              <circle cx="444" cy={y - 4} r="3" fill={GREEN} />
              <text x="456" y={y} fill={INK.text} fontSize="12.5">
                {r.ml}
              </text>
            </m.g>
          </g>
        );
      })}
      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.5 }}
      >
        <Pulse scale={1.12} duration={1.6}>
          <circle
            cx="400"
            cy="250"
            r="18"
            fill={tone(14)}
            stroke={tone(50)}
            strokeWidth="2"
          />
          <text
            x="400"
            y="255"
            textAnchor="middle"
            fill={tone(78)}
            fontSize="13"
            fontWeight="900"
          >
            VS
          </text>
        </Pulse>
      </m.g>
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={GREEN}
        fontSize="14.5"
        fontWeight="800"
        delay={2.2}
      >
        {en
          ? "ML replaced Symbolic AI by learning rules automatically"
          : "ML reemplazó la IA Simbólica al aprender reglas automáticamente"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(68);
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
        x={112}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={
          en
            ? [
                {
                  icon: ScrollText,
                  text: "GOFAI = IF/THEN rules written by human experts",
                  color: c,
                },
                {
                  icon: Hospital,
                  text: "Used in expert systems: medicine, law, engineering",
                  color: "hsl(200,65%,62%)",
                },
                {
                  icon: Trophy,
                  text: "MYCIN (1976) outperformed most doctors",
                  color: "hsl(45,85%,60%)",
                },
                {
                  icon: Bomb,
                  text: "Failed because rules don't scale to the real world",
                  color: RED,
                },
                {
                  icon: RefreshCw,
                  text: "Replaced by Machine Learning (learns from data)",
                  color: GREEN,
                },
                {
                  icon: Library,
                  text: "It was the foundational basis of all modern AI",
                  color: c,
                },
              ]
            : [
                {
                  icon: ScrollText,
                  text: "GOFAI = reglas IF/THEN escritas por expertos humanos",
                  color: c,
                },
                {
                  icon: Hospital,
                  text: "Usada en sistemas expertos: medicina, derecho, ingeniería",
                  color: "hsl(200,65%,62%)",
                },
                {
                  icon: Trophy,
                  text: "MYCIN (1976) superó a la mayoría de los doctores",
                  color: "hsl(45,85%,60%)",
                },
                {
                  icon: Bomb,
                  text: "Fracasó porque las reglas no escalan al mundo real",
                  color: RED,
                },
                {
                  icon: RefreshCw,
                  text: "Reemplazada por Machine Learning (aprende de datos)",
                  color: GREEN,
                },
                {
                  icon: Library,
                  text: "Fue la base fundacional de toda la IA moderna",
                  color: c,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
