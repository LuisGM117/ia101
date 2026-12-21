import { m } from "motion/react";
import {
  Banknote,
  Bomb,
  Bot,
  Brain,
  Check,
  CheckCircle2,
  ClipboardList,
  Cog,
  Coins,
  Cpu,
  Factory,
  FileStack,
  Fuel,
  Globe,
  Hospital,
  Lightbulb,
  Lock,
  Plane,
  Snowflake,
  Stethoscope,
  X,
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
} from "./kit";

const CYAN = "hsl(180,65%,55%)";
const BLUE = "hsl(205,70%,58%)";
const GREEN = "hsl(130,45%,55%)";
const RED = "hsl(0,60%,60%)";
const GOLD = "hsl(45,80%,60%)";
const PURPLE = "hsl(275,55%,66%)";

export function LearnSistemasExpertos() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Expert Systems" : "Sistemas Expertos"}
      subtitle={
        en
          ? "Programs that captured human expertise in rules"
          : "Programas que capturaban la experiencia humana en reglas"
      }
      hue={180}
      sat={65}
      slides={[
        WhatSlide,
        RulesSlide,
        GoldenSlide,
        VersusSlide,
        CollapseSlide,
        LegacySlide,
        TakeawaysSlide,
      ]}
    />
  );
}

/* ───────────── 0. What is an expert system? A knowledge pipeline ───────────── */

function WhatSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const spine = "M400,154 L400,394";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "A program that thinks like a specialist"
            : "Un programa que piensa como un especialista"
        }
      >
        {en ? "What Is an Expert System?" : "¿Qué es un Sistema Experto?"}
      </SlideTitle>

      <DrawPath
        d={spine}
        stroke={tone(40)}
        strokeWidth="2.5"
        delay={0.6}
        duration={1.4}
      />
      <FlowDots
        path={spine}
        count={3}
        dur={2.4}
        r={4}
        color={tone(75)}
        delay={2}
      />

      {/* Human expert */}
      <Card
        x={250}
        y={94}
        w={300}
        h={60}
        r={14}
        delay={0.2}
        stroke={tone(50)}
        fill={tone(10)}
      >
        <text
          x="420"
          y="130"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="15"
          fontWeight="800"
        >
          {en ? "Human Expert" : "Experto Humano"}
        </text>
      </Card>
      <Person
        x={290}
        y={116}
        s={0.55}
        color={RED}
        hair="hsl(0,0%,80%)"
        delay={0.4}
      >
        <Stethoscope x={280} y={128} width={14} height={14} color={INK.text} />
      </Person>
      <FadeText x="414" y="180" fill={INK.muted} fontSize="12" delay={0.8}>
        {en ? "extracts knowledge" : "extrae conocimiento"}
      </FadeText>

      {/* Knowledge base with rules streaming in */}
      <Card
        x={200}
        y={192}
        w={400}
        h={74}
        r={14}
        delay={0.8}
        stroke={tone(55)}
        fill={tone(8)}
      >
        <text
          x="420"
          y="222"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="15"
          fontWeight="800"
        >
          {en ? "Knowledge Base" : "Base de Conocimiento"}
        </text>
        <text
          x="400"
          y="246"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Hundreds/thousands of IF → THEN rules"
            : "Cientos/miles de reglas SI → ENTONCES"}
        </text>
      </Card>
      <IconBadge
        icon={Brain}
        x={236}
        y={229}
        size={36}
        delay={1}
        ripple={false}
      />
      <FlowGlyphs
        path="M560,206 L560,256"
        glyphs={en ? ["IF", "→", "THEN"] : ["SI", "→", "ENT."]}
        dur={2}
        color={tone(70)}
        delay={1.4}
        fontSize={12}
        fontWeight={800}
      />

      {/* Inference engine with spinning cog */}
      <Card
        x={200}
        y={300}
        w={400}
        h={60}
        r={14}
        delay={1.2}
        stroke={BLUE}
        fill="hsl(205,35%,8%)"
      >
        <text
          x="420"
          y="336"
          textAnchor="middle"
          fill={BLUE}
          fontSize="15"
          fontWeight="800"
        >
          {en ? "Inference Engine" : "Motor de Inferencia"}
        </text>
      </Card>
      <Reveal from="scale" delay={1.4}>
        <m.g
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <Cog x={222} y={312} width={36} height={36} color={BLUE} />
        </m.g>
      </Reveal>
      <Reveal from="scale" delay={1.6}>
        <m.g
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <Cog
            x={552}
            y={318}
            width={24}
            height={24}
            color={BLUE}
            opacity={0.7}
          />
        </m.g>
      </Reveal>

      {/* Decision */}
      <Card
        x={250}
        y={394}
        w={300}
        h={56}
        r={14}
        delay={1.6}
        stroke={GREEN}
        fill="hsl(130,30%,8%)"
        glow
      >
        <text
          x="420"
          y="428"
          textAnchor="middle"
          fill={GREEN}
          fontSize="15"
          fontWeight="800"
        >
          {en ? "Decision / Recommendation" : "Decisión / Recomendación"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={2.4}>
        <Pulse scale={1.15} duration={1.8}>
          <CheckCircle2
            x={266}
            y={410}
            width={24}
            height={24}
            color={GREEN}
            filter={`url(#${ids.glow})`}
          />
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 1. How rules worked: MYCIN fires its rules ───────────── */

function RulesSlide() {
  const { en, tone, reduced } = useDeck();
  const rules = en
    ? [
        {
          rule: "IF fever > 38.5° AND white_cells > 12000",
          result: "THEN → bacterial infection (0.8 confidence)",
          color: RED,
          conf: 0.8,
        },
        {
          rule: "IF culture = gram_positive AND shape = cocci",
          result: "THEN → likely Staphylococcus (0.7)",
          color: GOLD,
          conf: 0.7,
        },
        {
          rule: "IF patient_immunocompromised AND fever",
          result: "THEN → aggressive treatment recommended (0.9)",
          color: PURPLE,
          conf: 0.9,
        },
        {
          rule: "IF antibiotic_allergy = penicillin",
          result: "THEN → prescribe erythromycin instead",
          color: GREEN,
          conf: 0,
        },
      ]
    : [
        {
          rule: "SI fiebre > 38.5° Y glóbulos_blancos > 12000",
          result: "ENTONCES → infección bacteriana (confianza 0.8)",
          color: RED,
          conf: 0.8,
        },
        {
          rule: "SI cultivo = gram_positivo Y forma = cocos",
          result: "ENTONCES → probable Staphylococcus (0.7)",
          color: GOLD,
          conf: 0.7,
        },
        {
          rule: "SI paciente_inmunodeprimido Y fiebre",
          result: "ENTONCES → tratamiento agresivo recomendado (0.9)",
          color: PURPLE,
          conf: 0.9,
        },
        {
          rule: "SI alergia_antibiótico = penicilina",
          result: "ENTONCES → prescribir eritromicina en su lugar",
          color: GREEN,
          conf: 0,
        },
      ];
  const step = 0.9;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Example: MYCIN medical diagnosis system (1976)"
            : "Ejemplo: sistema de diagnóstico médico MYCIN (1976)"
        }
      >
        {en ? "How Rules Worked" : "Cómo Funcionaban las Reglas"}
      </SlideTitle>

      {/* The inference engine scans the rules top to bottom, forever */}
      {!reduced && (
        <m.rect
          x="64"
          width="672"
          height="76"
          rx="13"
          fill={tone(50, 0.08)}
          stroke={tone(60, 0.6)}
          strokeWidth="1.5"
          initial={{ y: 94, opacity: 0 }}
          animate={{ y: [94, 178, 262, 346, 94], opacity: [0, 1, 1, 1, 0] }}
          transition={{
            duration: 6,
            delay: 4.2,
            repeat: Infinity,
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        />
      )}
      {rules.map((r, i) => {
        const y = 98 + i * 84;
        const d = 0.3 + i * step;
        return (
          <g key={r.rule}>
            <Card
              x={70}
              y={y}
              w={660}
              h={68}
              r={12}
              delay={d - 0.2}
              stroke={r.color}
            />
            <Typewriter
              x="92"
              y={y + 26}
              fill={CYAN}
              fontSize="13"
              fontFamily="monospace"
              delay={d}
              speed={14}
              text={r.rule}
            />
            <Reveal from="left" delay={d + 0.65}>
              <text
                x="92"
                y={y + 50}
                fill={r.color}
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
              >
                {r.result}
              </text>
            </Reveal>
            {r.conf > 0 && (
              <g>
                <rect
                  x="640"
                  y={y + 41}
                  width="70"
                  height="10"
                  rx="5"
                  fill={INK.panelHi}
                />
                <m.rect
                  x="640"
                  y={y + 41}
                  height="10"
                  rx="5"
                  fill={r.color}
                  initial={{ width: 0 }}
                  animate={{ width: 70 * r.conf }}
                  transition={{ duration: 0.8, delay: d + 0.8 }}
                />
              </g>
            )}
          </g>
        );
      })}
      <Card
        x={200}
        y={438}
        w={400}
        h={40}
        r={12}
        delay={4}
        stroke={tone(45)}
        fill={tone(8)}
      >
        <text
          x="400"
          y="463"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14"
          fontWeight="700"
        >
          {en ? "MYCIN had ~" : "MYCIN tenía ~"}
          <CountUp inline to={600} delay={4.2} duration={1.4} />
          {en ? " rules like these" : " reglas como estas"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. The golden age: a billion-dollar industry ───────────── */

function GoldenSlide() {
  const { en, reduced } = useDeck();
  const systems = en
    ? [
        {
          icon: Factory,
          name: "XCON (DEC)",
          desc: "Configured computer orders",
          impact: "Saved $40M/year",
          color: CYAN,
        },
        {
          icon: Hospital,
          name: "MYCIN (Stanford)",
          desc: "Diagnosed bacterial infections",
          impact: "Better than junior doctors",
          color: RED,
        },
        {
          icon: Fuel,
          name: "Dipmeter Advisor",
          desc: "Interpreted oil well data",
          impact: "Used by Schlumberger",
          color: GOLD,
        },
        {
          icon: Banknote,
          name: "Finance Systems",
          desc: "Loan approvals & risk",
          impact: "Used by major banks",
          color: GREEN,
        },
      ]
    : [
        {
          icon: Factory,
          name: "XCON (DEC)",
          desc: "Configuraba pedidos de computadoras",
          impact: "Ahorró $40M/año",
          color: CYAN,
        },
        {
          icon: Hospital,
          name: "MYCIN (Stanford)",
          desc: "Diagnosticaba infecciones bacterianas",
          impact: "Mejor que médicos juniors",
          color: RED,
        },
        {
          icon: Fuel,
          name: "Dipmeter Advisor",
          desc: "Interpretaba datos de pozos petroleros",
          impact: "Usado por Schlumberger",
          color: GOLD,
        },
        {
          icon: Banknote,
          name: "Sistemas Financieros",
          desc: "Aprobación de préstamos y riesgo",
          impact: "Usados por bancos grandes",
          color: GREEN,
        },
      ];
  const total = en ? "Billions of dollars by 1988" : "Miles de millones de dólares para 1988";
  // The font is monospaced (0.6em per glyph at 16px): park the coins just outside the text.
  const coinGap = (total.length * 16 * 0.6) / 2 + 26;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Expert Systems became a billion-dollar industry"
            : "Los Sistemas Expertos se volvieron una industria de miles de millones"
        }
      >
        {en ? "The Golden Age (1980-1987)" : "La Edad Dorada (1980-1987)"}
      </SlideTitle>
      {systems.map((s, i) => {
        const y = 96 + i * 80;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.name}>
            <Card x={80} y={y} w={640} h={68} r={14} delay={d} stroke={s.color}>
              <text
                x="168"
                y={y + 29}
                fill={s.color}
                fontSize="15"
                fontWeight="800"
              >
                {s.name}
              </text>
              <text x="168" y={y + 51} fill={INK.body} fontSize="13">
                {s.desc}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={124}
              y={y + 34}
              size={42}
              color={s.color}
              delay={d + 0.2}
            />
            <m.g
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 14,
                delay: d + 0.6,
              }}
            >
              <rect
                x="494"
                y={y + 20}
                width="208"
                height="28"
                rx="14"
                fill={s.color}
                fillOpacity="0.16"
                stroke={s.color}
                strokeOpacity="0.5"
              />
              <text
                x="598"
                y={y + 39}
                textAnchor="middle"
                fill={s.color}
                fontSize="12.5"
                fontWeight="800"
              >
                {s.impact}
              </text>
            </m.g>
          </g>
        );
      })}
      {/* Spinning coins */}
      {[400 - coinGap, 400 + coinGap].map((x, i) => (
        <Reveal key={x} from="scale" spring delay={1.8 + i * 0.1}>
          <m.g
            animate={reduced ? undefined : { scaleX: [1, 0.1, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
          >
            <Coins x={x - 13} y={426} width={26} height={26} color={GOLD} />
          </m.g>
        </Reveal>
      ))}
      <FadeText
        x="400"
        y="445"
        textAnchor="middle"
        fill={GOLD}
        fontSize="16"
        fontWeight="800"
        delay={1.8}
      >
        {total}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Expert systems vs machine learning ───────────── */

function VersusSlide() {
  const { en, tone } = useDeck();
  type Row = { label: string; value: string; good: boolean | null };
  const expert: Row[] = en
    ? [
        { label: "Knowledge:", value: "Written by humans", good: null },
        { label: "Method:", value: "IF → THEN rules", good: null },
        { label: "Learning:", value: "Cannot learn", good: false },
        { label: "Uncertainty:", value: "Poor handling", good: false },
        { label: "Scalability:", value: "More rules = chaos", good: false },
        { label: "Transparency:", value: "Explainable", good: true },
      ]
    : [
        { label: "Conocimiento:", value: "Escrito por humanos", good: null },
        { label: "Método:", value: "Reglas SI → ENTONCES", good: null },
        { label: "Aprendizaje:", value: "No puede aprender", good: false },
        { label: "Incertidumbre:", value: "Mal manejo", good: false },
        { label: "Escalabilidad:", value: "Más reglas = caos", good: false },
        { label: "Transparencia:", value: "Explicable", good: true },
      ];
  const ml: Row[] = en
    ? [
        { label: "Knowledge:", value: "Learned from data", good: null },
        { label: "Method:", value: "Patterns in data", good: null },
        { label: "Learning:", value: "Improves with more data", good: true },
        { label: "Uncertainty:", value: "Handles probabilities", good: true },
        { label: "Scalability:", value: "More data = better", good: true },
        { label: "Transparency:", value: "Black box", good: false },
      ]
    : [
        { label: "Conocimiento:", value: "Aprendido de datos", good: null },
        { label: "Método:", value: "Patrones en datos", good: null },
        { label: "Aprendizaje:", value: "Mejora con más datos", good: true },
        { label: "Incertidumbre:", value: "Maneja probabilidades", good: true },
        { label: "Escalabilidad:", value: "Más datos = mejor", good: true },
        { label: "Transparencia:", value: "Caja negra", good: false },
      ];
  const panels = [
    {
      x: 60,
      color: CYAN,
      fill: "hsl(180,30%,6%)",
      icon: ClipboardList,
      title: en ? "Expert System" : "Sistema Experto",
      rows: expert,
    },
    {
      x: 420,
      color: PURPLE,
      fill: "hsl(275,25%,6%)",
      icon: Brain,
      title: "Machine Learning",
      rows: ml,
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Two fundamentally different approaches"
            : "Dos enfoques fundamentalmente diferentes"
        }
      >
        {en ? "Expert vs. Machine Learning" : "Experto vs. Machine Learning"}
      </SlideTitle>
      {panels.map((p, pi) => {
        const d = 0.2 + pi * 0.3;
        return (
          <g key={p.title}>
            <Card
              x={p.x}
              y={94}
              w={320}
              h={318}
              r={16}
              delay={d}
              stroke={p.color}
              fill={p.fill}
            >
              <text
                x={p.x + 180}
                y="128"
                textAnchor="middle"
                fill={p.color}
                fontSize="16"
                fontWeight="800"
              >
                {p.title}
              </text>
            </Card>
            <IconBadge
              icon={p.icon}
              x={p.x + 60}
              y={122}
              size={30}
              color={p.color}
              delay={d + 0.2}
              ripple={false}
            />
            {p.rows.map((r, i) => {
              const y = 164 + i * 40;
              const rd = d + 0.5 + i * 0.18;
              return (
                <g key={r.label}>
                  <FadeText
                    x={p.x + 26}
                    y={y}
                    fill={p.color}
                    fontSize="12"
                    fontWeight="700"
                    delay={rd}
                  >
                    {r.label}
                  </FadeText>
                  <FadeText
                    x={p.x + (r.good === null ? 26 : 50)}
                    y={y + 17}
                    fill={INK.body}
                    fontSize="13"
                    delay={rd + 0.05}
                  >
                    {r.value}
                  </FadeText>
                  {r.good !== null && (
                    <m.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 14,
                        delay: rd + 0.3,
                      }}
                    >
                      <circle
                        cx={p.x + 35}
                        cy={y + 12}
                        r="9"
                        fill={r.good ? "hsl(130,40%,14%)" : "hsl(0,40%,14%)"}
                      />
                      {r.good ? (
                        <Check
                          x={p.x + 28}
                          y={y + 5}
                          width={14}
                          height={14}
                          color={GREEN}
                          strokeWidth={3}
                        />
                      ) : (
                        <X
                          x={p.x + 28}
                          y={y + 5}
                          width={14}
                          height={14}
                          color={RED}
                          strokeWidth={3}
                        />
                      )}
                    </m.g>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      <Reveal from="scale" spring delay={1}>
        <circle
          cx="400"
          cy="250"
          r="18"
          fill={INK.bg}
          stroke={tone(50)}
          strokeWidth="2"
        />
        <text
          x="400"
          y="255"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="12"
          fontWeight="900"
        >
          VS
        </text>
      </Reveal>
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="600"
        delay={2.6}
      >
        {en
          ? "ML eventually replaced Expert Systems for most tasks"
          : "ML eventualmente reemplazó a los Sistemas Expertos en la mayoría de tareas"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Why did they collapse? ───────────── */

function CollapseSlide() {
  const { en } = useDeck();
  const flaws = en
    ? [
        {
          icon: FileStack,
          title: "Rule Explosion",
          desc: "Thousands of rules became impossible to maintain.",
          color: RED,
        },
        {
          icon: Lock,
          title: "No Learning",
          desc: "Couldn't improve from experience. Every case needed new rules.",
          color: GOLD,
        },
        {
          icon: Cpu,
          title: "Expensive Hardware",
          desc: "LISP machines cost $100K each. Then regular PCs caught up.",
          color: BLUE,
        },
        {
          icon: Globe,
          title: "Brittle in Real World",
          desc: "Any situation not covered by rules → system failed completely.",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: FileStack,
          title: "Explosión de Reglas",
          desc: "Miles de reglas imposibles de mantener. Un cambio rompía todo.",
          color: RED,
        },
        {
          icon: Lock,
          title: "Sin Aprendizaje",
          desc: "No mejoraban con experiencia. Cada caso requería reglas nuevas.",
          color: GOLD,
        },
        {
          icon: Cpu,
          title: "Hardware Costoso",
          desc: "Máquinas LISP costaban $100K c/u. Luego las PCs las alcanzaron.",
          color: BLUE,
        },
        {
          icon: Globe,
          title: "Frágiles en el Mundo Real",
          desc: "Situación no cubierta por reglas → el sistema fallaba totalmente.",
          color: PURPLE,
        },
      ];
  const crack = "M706,90 L690,140 L712,190 L684,250 L708,300 L686,360 L704,420";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The fatal flaws of expert systems"
            : "Los defectos fatales de los sistemas expertos"
        }
      >
        {en ? "Why Did They Collapse?" : "¿Por Qué Colapsaron?"}
      </SlideTitle>
      {flaws.map((f, i) => {
        const y = 96 + i * 82;
        const d = 0.2 + i * 0.3;
        return (
          <g key={f.title}>
            <Card x={90} y={y} w={590} h={70} r={16} delay={d} stroke={f.color}>
              <text
                x="178"
                y={y + 30}
                fill={f.color}
                fontSize="15"
                fontWeight="800"
              >
                {f.title}
              </text>
              <text x="178" y={y + 52} fill={INK.body} fontSize="12.5">
                {f.desc}
              </text>
            </Card>
            <IconBadge
              icon={f.icon}
              x={134}
              y={y + 35}
              size={42}
              color={f.color}
              delay={d + 0.2}
            />
          </g>
        );
      })}
      {/* The structure cracks */}
      <DrawPath
        d={crack}
        stroke={RED}
        strokeWidth="3"
        delay={1.8}
        duration={0.9}
      />
      <Reveal from="scale" spring delay={2.6}>
        <Pulse scale={1.15} duration={1.2}>
          <Bomb x={692} y={424} width={26} height={26} color={RED} />
        </Pulse>
      </Reveal>
      <FadeText
        x="390"
        y="448"
        textAnchor="middle"
        fill={RED}
        fontSize="14"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "Their collapse triggered the Second AI Winter (1987-1993)"
          : "Su colapso desencadenó el Segundo Invierno de IA (1987-1993)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Legacy: still alive today ───────────── */

function LegacySlide() {
  const { en, tone } = useDeck();
  const items = en
    ? [
        {
          icon: Hospital,
          title: "Medical Diagnosis",
          desc: "Clinical decision support systems in hospitals",
          modern: "Now enhanced with ML",
          color: RED,
        },
        {
          icon: Plane,
          title: "Aviation",
          desc: "Flight control and diagnostic systems",
          modern: "Still rule-based for safety",
          color: BLUE,
        },
        {
          icon: Banknote,
          title: "Banking",
          desc: "Fraud detection and credit scoring",
          modern: "Rules + ML hybrid approach",
          color: GOLD,
        },
        {
          icon: Bot,
          title: "Modern AI",
          desc: "LLMs sometimes act as expert systems",
          modern: "ChatGPT = flexible expert?",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: Hospital,
          title: "Diagnóstico Médico",
          desc: "Sistemas de apoyo a decisiones clínicas en hospitales",
          modern: "Ahora mejorados con ML",
          color: RED,
        },
        {
          icon: Plane,
          title: "Aviación",
          desc: "Sistemas de control de vuelo y diagnóstico",
          modern: "Aún basados en reglas por seguridad",
          color: BLUE,
        },
        {
          icon: Banknote,
          title: "Banca",
          desc: "Detección de fraude y calificación crediticia",
          modern: "Enfoque híbrido: reglas + ML",
          color: GOLD,
        },
        {
          icon: Bot,
          title: "IA Moderna",
          desc: "Los LLMs a veces actúan como sistemas expertos",
          modern: "¿ChatGPT = experto flexible?",
          color: PURPLE,
        },
      ];
  const vine = "M84,110 L84,440";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Expert systems evolved, they didn't disappear"
            : "Los sistemas expertos evolucionaron, no desaparecieron"
        }
      >
        {en ? "Legacy: Still Alive Today" : "Legado: Aún Vivos Hoy"}
      </SlideTitle>
      <DrawPath
        d={vine}
        stroke={tone(40)}
        strokeWidth="2.5"
        delay={0.2}
        duration={1.4}
      />
      <FlowDots
        path={vine}
        count={3}
        dur={3}
        r={4}
        color={tone(75)}
        delay={1.6}
      />
      {items.map((it, i) => {
        const y = 94 + i * 88;
        const d = 0.3 + i * 0.3;
        return (
          <g key={it.title}>
            <DrawLine
              x1={84}
              y1={y + 38}
              x2={110}
              y2={y + 38}
              stroke={tone(40)}
              strokeWidth="2"
              delay={d}
              duration={0.3}
            />
            <Reveal from="scale" spring delay={d}>
              <circle cx="84" cy={y + 38} r="6" fill={it.color} />
            </Reveal>
            <Card
              x={110}
              y={y}
              w={610}
              h={76}
              r={16}
              delay={d}
              stroke={it.color}
            >
              <text
                x="196"
                y={y + 30}
                fill={it.color}
                fontSize="15"
                fontWeight="800"
              >
                {it.title}
              </text>
              <text x="196" y={y + 53} fill={INK.body} fontSize="12.5">
                {it.desc}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={152}
              y={y + 38}
              size={42}
              color={it.color}
              delay={d + 0.2}
              ripple={false}
            />
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: d + 0.6 }}
            >
              <rect
                x="446"
                y={y + 16}
                width="266"
                height="26"
                rx="13"
                fill={it.color}
                fillOpacity="0.14"
                stroke={it.color}
                strokeOpacity="0.5"
              />
              <text
                x="579"
                y={y + 34}
                textAnchor="middle"
                fill={it.color}
                fontSize="12"
                fontWeight="700"
              >
                {it.modern}
              </text>
            </m.g>
          </g>
        );
      })}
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
        x={90}
        y={80}
        w={620}
        h={330}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={146}
        y={124}
        dy={50}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: ClipboardList,
                  text: "IF→THEN rules written by human experts",
                  color: CYAN,
                },
                {
                  icon: Hospital,
                  text: "MYCIN (1976): diagnosed infections better than junior doctors",
                  color: RED,
                },
                {
                  icon: Coins,
                  text: "Billion-dollar industry in the 1980s",
                  color: GOLD,
                },
                {
                  icon: Bomb,
                  text: "Collapsed: too rigid, too expensive, couldn't learn",
                  color: RED,
                },
                {
                  icon: Snowflake,
                  text: "Their fall triggered the Second AI Winter",
                  color: BLUE,
                },
                {
                  icon: Lightbulb,
                  text: "Key lesson: hand-coded rules don't scale",
                  color: GREEN,
                },
              ]
            : [
                {
                  icon: ClipboardList,
                  text: "Reglas SI→ENTONCES escritas por expertos humanos",
                  color: CYAN,
                },
                {
                  icon: Hospital,
                  text: "MYCIN (1976): diagnosticaba mejor que médicos juniors",
                  color: RED,
                },
                {
                  icon: Coins,
                  text: "Industria de miles de millones en los años 80",
                  color: GOLD,
                },
                {
                  icon: Bomb,
                  text: "Colapsaron: muy rígidos, muy caros, no aprendían",
                  color: RED,
                },
                {
                  icon: Snowflake,
                  text: "Su caída desencadenó el Segundo Invierno de IA",
                  color: BLUE,
                },
                {
                  icon: Lightbulb,
                  text: "Lección clave: las reglas manuales no escalan",
                  color: GREEN,
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
