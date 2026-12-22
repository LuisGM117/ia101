import { m } from "./kit/motion";
import {
  Brain,
  Calculator,
  Coins,
  Cpu,
  Database,
  FastForward,
  Frown,
  Hourglass,
  Lightbulb,
  Megaphone,
  RefreshCw,
  Rewind,
  Scale,
  Snowflake,
  Sun,
  XCircle,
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
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(150,55%,50%)";
const RED = "hsl(0,60%,58%)";
const BLUE = "hsl(205,70%,58%)";
const PURPLE = "hsl(280,55%,64%)";
const GOLD = "hsl(42,90%,58%)";

export function LearnOptimismoIngenuo() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Naïve Optimism" : "Optimismo Ingenuo"}
      subtitle={
        en
          ? "They believed they could solve AI in one summer"
          : "Creían que en un verano resolverían la IA"
      }
      hue={36}
      sat={88}
      slides={[
        ClaimSlide,
        PredictionsSlide,
        GapSlide,
        WhyWrongSlide,
        CycleSlide,
        TodaySlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. The bold claim ───────────── */

function ClaimSlide() {
  const { en, tone, ids, reduced } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What the Dartmouth proposal actually said"
            : "Lo que realmente decía la propuesta de Dartmouth"
        }
      >
        {en ? "The Bold Claim" : "La Promesa Audaz"}
      </SlideTitle>

      {/* A summer sun rising, rays turning */}
      <m.g
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <m.g
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={400 + 54 * Math.cos(a)}
                y1={160 + 54 * Math.sin(a)}
                x2={400 + 69 * Math.cos(a)}
                y2={160 + 69 * Math.sin(a)}
                stroke={GOLD}
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </m.g>
        <Pulse scale={1.05} duration={2.6}>
          <circle
            cx="400"
            cy="160"
            r="47"
            fill="hsl(42,80%,16%)"
            stroke={GOLD}
            strokeWidth="2.5"
            filter={`url(#${ids.glowLg})`}
          />
        </Pulse>
        <Sun x={384} y={129} width={32} height={32} color={GOLD} />
        <text
          x="400"
          y="180"
          textAnchor="middle"
          fill={GOLD}
          fontSize="10.5"
          fontWeight="800"
        >
          {en ? "SUMMER 1956" : "VERANO 1956"}
        </text>
      </m.g>

      <Card
        x={18}
        y={244}
        w={764}
        h={96}
        r={16}
        delay={0.9}
        stroke={tone(50)}
        fill={tone(7)}
      >
        <text
          x="34"
          y="282"
          fill={tone(70)}
          fontSize="38"
          fontWeight="900"
          opacity="0.6"
        >
          “
        </text>
        <text
          x="744"
          y="326"
          fill={tone(70)}
          fontSize="38"
          fontWeight="900"
          opacity="0.6"
        >
          ”
        </text>
      </Card>
      <Typewriter
        x="400"
        y="282"
        textAnchor="middle"
        fill={tone(80)}
        fontSize="13"
        fontWeight="600"
        fontStyle="italic"
        delay={1.2}
        speed={20}
        text={
          en
            ? "We propose that a 2-month, 10-person study of artificial intelligence"
            : "Proponemos que un estudio de 2 meses, con 10 personas, sobre inteligencia artificial"
        }
      />
      <Typewriter
        x="400"
        y="306"
        textAnchor="middle"
        fill={tone(80)}
        fontSize="13"
        fontWeight="600"
        fontStyle="italic"
        delay={2.9}
        speed={20}
        text={
          en
            ? "be carried out... a significant advance can be made"
            : "sea llevado a cabo... se puede lograr un avance significativo"
        }
      />

      <FadeText
        x="400"
        y="378"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={3.8}
      >
        {en
          ? "They genuinely believed 10 people and 8 weeks could crack intelligence"
          : "Genuinamente creían que 10 personas y 8 semanas podían descifrar la inteligencia"}
      </FadeText>

      <Card
        x={170}
        y={412}
        w={460}
        h={44}
        r={22}
        delay={4.2}
        stroke={RED}
        fill="hsl(0,40%,9%)"
      >
        <text
          x="420"
          y="439"
          textAnchor="middle"
          fill={RED}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "Spoiler: 70+ years later, still working on it"
            : "Spoiler: 70+ años después, aún trabajamos en ello"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={4.4}>
        <m.g
          animate={reduced ? undefined : { rotate: [0, 180, 180, 360] }}
          transition={{
            duration: 3,
            times: [0, 0.3, 0.7, 1],
            repeat: Infinity,
            delay: 4.6,
          }}
        >
          <Hourglass x={190} y={424} width={20} height={20} color={RED} />
        </m.g>
      </Reveal>
    </g>
  );
}

/* ───────────── 1. Bold predictions: promise vs reality bars ───────────── */

function PredictionsSlide() {
  const { en, tone } = useDeck();
  const unit = 4; // px per year
  const items = en
    ? [
        {
          year: "1957",
          who: "H. Simon",
          quote: '"AI will beat humans at chess in 10 years"',
          real: "Took 40 years (Deep Blue, 1997)",
          color: BLUE,
          promised: 10,
          took: 40,
        },
        {
          year: "1965",
          who: "H. Simon",
          quote: '"Machines will do any human work in 20 years"',
          real: "Still not achieved",
          color: PURPLE,
          promised: 20,
          took: 0,
        },
        {
          year: "1967",
          who: "Minsky",
          quote: '"In a generation, AI will be solved"',
          real: "Multiple AI winters followed",
          color: RED,
          promised: 25,
          took: 0,
        },
        {
          year: "1970",
          who: "Minsky",
          quote: '"In 3-8 years: general intelligence"',
          real: "AGI still doesn't exist",
          color: GOLD,
          promised: 8,
          took: 0,
        },
      ]
    : [
        {
          year: "1957",
          who: "H. Simon",
          quote: '"La IA vencerá en ajedrez en 10 años"',
          real: "Tomó 40 años (Deep Blue, 1997)",
          color: BLUE,
          promised: 10,
          took: 40,
        },
        {
          year: "1965",
          who: "H. Simon",
          quote: '"Máquinas harán cualquier trabajo en 20 años"',
          real: "Aún no se ha logrado",
          color: PURPLE,
          promised: 20,
          took: 0,
        },
        {
          year: "1967",
          who: "Minsky",
          quote: '"En una generación, la IA estará resuelta"',
          real: "Siguieron múltiples inviernos de IA",
          color: RED,
          promised: 25,
          took: 0,
        },
        {
          year: "1970",
          who: "Minsky",
          quote: '"En 3-8 años: inteligencia general"',
          real: "La AGI aún no existe",
          color: GOLD,
          promised: 8,
          took: 0,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What the pioneers promised would happen"
            : "Lo que los pioneros prometieron que pasaría"
        }
      >
        {en ? "Bold Predictions" : "Predicciones Audaces"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 94 + i * 92;
        const d = 0.2 + i * 0.35;
        const barX = 530;
        const promisedW = it.promised * unit;
        const realW = it.took ? it.took * unit : 180;
        return (
          <g key={it.year}>
            <Card
              x={60}
              y={y}
              w={680}
              h={80}
              r={14}
              delay={d}
              stroke={it.color}
            >
              <text
                x="84"
                y={y + 26}
                fill={it.color}
                fontSize="15"
                fontWeight="800"
              >
                {it.year}
              </text>
              <text
                x="134"
                y={y + 26}
                fill={INK.text}
                fontSize="13"
                fontWeight="700"
              >
                {it.who}:
              </text>
              <text
                x="84"
                y={y + 48}
                fill={GREEN}
                fontSize="13"
                fontStyle="italic"
              >
                {it.quote}
              </text>
            </Card>
            <Reveal from="left" delay={d + 1.2}>
              <XCircle x={82} y={y + 56} width={15} height={15} color={RED} />
              <text
                x="104"
                y={y + 68}
                fill={RED}
                fontSize="12.5"
                fontWeight="600"
              >
                {it.real}
              </text>
            </Reveal>
            {/* Promise (green) vs reality (red, running past the edge when never achieved) */}
            <rect
              x={barX}
              y={y + 22}
              width="180"
              height="12"
              rx="6"
              fill={INK.panelHi}
            />
            <GrowBar
              x={barX}
              y={y + 22}
              w={promisedW}
              h={12}
              r={6}
              fill={GREEN}
              delay={d + 0.4}
              duration={0.6}
            />
            <rect
              x={barX}
              y={y + 44}
              width="180"
              height="12"
              rx="6"
              fill={INK.panelHi}
            />
            <GrowBar
              x={barX}
              y={y + 44}
              w={realW}
              h={12}
              r={6}
              fill={RED}
              delay={d + 0.9}
              duration={1.4}
            />
            {!it.took && (
              <Pulse scale={1.25} duration={1.2} delay={d + 2}>
                <text
                  x={barX + 184}
                  y={y + 55}
                  fill={RED}
                  fontSize="15"
                  fontWeight="900"
                >
                  →
                </text>
              </Pulse>
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="470"
        textAnchor="middle"
        fill={tone(60)}
        fontSize="12.5"
        delay={2}
      >
        <tspan fill={GREEN}>▬ {en ? "Expected" : "Esperado"}</tspan>
        <tspan dx="24" fill={RED}>
          ▬ {en ? "Actual" : "Real"}
        </tspan>
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Expectation vs reality graph ───────────── */

function GapSlide() {
  const { en, tone } = useDeck();
  const actual =
    "M140,380 Q200,360 240,370 Q300,385 340,390 Q380,395 420,380 Q460,360 500,350 Q540,320 580,270 Q620,180 640,130";
  const gap =
    "M140,380 L640,120 L640,130 Q620,180 580,270 Q540,320 500,350 Q460,360 420,380 Q380,395 340,390 Q300,385 240,370 Q200,360 140,380 Z";
  return (
    <g>
      <SlideTitle>
        {en ? "Expectation vs. Reality" : "Expectativa vs. Realidad"}
      </SlideTitle>

      <DrawLine
        x1={120}
        y1={420}
        x2={710}
        y2={420}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      <DrawLine
        x1={120}
        y1={420}
        x2={120}
        y2={90}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {/* The rotation sits on a wrapper: motion overrides `transform` on animated text */}
      <g transform="rotate(-90,100,260)">
      <FadeText
        x="100"
        y="260"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.4}
      >
        {en ? "AI Capability" : "Capacidad de IA"}
      </FadeText>
      </g>
      <FadeText
        x="415"
        y="462"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.4}
      >
        {en ? "Time" : "Tiempo"}
      </FadeText>
      {["1956", "1970", "1985", "2000", "2015", "2024"].map((y, i) => (
        <FadeText
          key={y}
          x={140 + i * 100}
          y="440"
          textAnchor="middle"
          fill={INK.dim}
          fontSize="12"
          delay={0.5 + i * 0.05}
        >
          {y}
        </FadeText>
      ))}

      {/* The gap fills in once both lines are drawn */}
      <m.path
        d={gap}
        fill={GOLD}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.18, 0.1] }}
        transition={{ duration: 1.6, delay: 3 }}
      />

      <DrawPath
        d="M140,380 L640,120"
        stroke={GREEN}
        strokeWidth="2.5"
        strokeDasharray="7 5"
        delay={0.8}
        duration={1.2}
      />
      <FadeText
        x="652"
        y="116"
        fill={GREEN}
        fontSize="13"
        fontWeight="700"
        delay={1.8}
      >
        {en ? "Expected" : "Esperado"}
      </FadeText>
      <DrawPath
        d={actual}
        stroke={RED}
        strokeWidth="3"
        delay={1.6}
        duration={2}
      />
      <FlowDots path={actual} count={1} dur={4} r={5} color={RED} delay={3.6} />
      <FadeText
        x="652"
        y="142"
        fill={RED}
        fontSize="13"
        fontWeight="700"
        delay={3.4}
      >
        {en ? "Actual" : "Real"}
      </FadeText>

      {[
        { x: 304, y: 350, label: en ? "1st Winter" : "1er Invierno" },
        { x: 396, y: 312, label: en ? "2nd Winter" : "2do Invierno" },
      ].map((w, i) => (
        <Reveal key={w.x} from="down" spring delay={2.4 + i * 0.4}>
          <rect
            x={w.x - 62}
            y={w.y - 14}
            width="124"
            height="28"
            rx="8"
            fill="hsl(205,40%,12%)"
            stroke={BLUE}
            strokeOpacity="0.7"
          />
          <m.g
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Snowflake
              x={w.x - 53}
              y={w.y - 8}
              width={16}
              height={16}
              color={BLUE}
            />
          </m.g>
          <text
            x={w.x + 11}
            y={w.y + 4.5}
            textAnchor="middle"
            fill={BLUE}
            fontSize="12"
            fontWeight="700"
          >
            {w.label}
          </text>
        </Reveal>
      ))}

      <FadeText
        x="400"
        y="486"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
        delay={4}
      >
        {en
          ? "The gap between promise and reality defined AI's early decades"
          : "La brecha entre promesa y realidad definió las primeras décadas de la IA"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Why were they wrong? ───────────── */

function WhyWrongSlide() {
  const { en } = useDeck();
  const items = en
    ? [
        {
          icon: Cpu,
          title: "Hardware Power",
          desc: "Computers in 1956 had less power than a modern calculator",
          detail: "Moore's Law hadn't been formulated yet (1965)",
          color: BLUE,
        },
        {
          icon: Database,
          title: "Data Availability",
          desc: "No internet, no digital data — everything was analog",
          detail: "Big Data wouldn't exist for another 50 years",
          color: GREEN,
        },
        {
          icon: Calculator,
          title: "Algorithm Maturity",
          desc: "Neural networks existed in theory but couldn't train",
          detail: "Backpropagation wasn't practical until the 1980s",
          color: PURPLE,
        },
        {
          icon: Brain,
          title: "Complexity of Intelligence",
          desc: "They thought intelligence was a simple problem to formalize",
          detail: 'Even "common sense" remains unsolved today',
          color: RED,
        },
      ]
    : [
        {
          icon: Cpu,
          title: "Poder del Hardware",
          desc: "Computadoras de 1956: menos poder que una calculadora",
          detail: "La Ley de Moore ni se había formulado (1965)",
          color: BLUE,
        },
        {
          icon: Database,
          title: "Disponibilidad de Datos",
          desc: "No había internet ni datos digitales — todo era analógico",
          detail: "El Big Data no existiría por otros 50 años",
          color: GREEN,
        },
        {
          icon: Calculator,
          title: "Madurez de Algoritmos",
          desc: "Redes neuronales existían en teoría pero no se entrenaban",
          detail: "Backpropagation no fue práctico hasta los 80",
          color: PURPLE,
        },
        {
          icon: Brain,
          title: "Complejidad de la Inteligencia",
          desc: "Pensaron que la inteligencia era un problema simple",
          detail: 'El "sentido común" sigue sin resolverse hoy',
          color: RED,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Four critical things they underestimated"
            : "Cuatro cosas críticas que subestimaron"
        }
      >
        {en ? "Why Were They Wrong?" : "¿Por Qué Se Equivocaron?"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 96 + i * 92;
        const d = 0.2 + i * 0.3;
        return (
          <g key={it.title}>
            <Card
              x={60}
              y={y}
              w={680}
              h={80}
              r={14}
              delay={d}
              stroke={it.color}
            >
              <text
                x="146"
                y={y + 26}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {it.title}
              </text>
              <text x="146" y={y + 48} fill={INK.body} fontSize="12.5">
                {it.desc}
              </text>
              <text
                x="146"
                y={y + 67}
                fill={INK.muted}
                fontSize="12"
                fontStyle="italic"
              >
                {it.detail}
              </text>
            </Card>
            <IconBadge
              icon={it.icon}
              x={102}
              y={y + 40}
              size={46}
              color={it.color}
              delay={d + 0.2}
            />
            {/* What they assumed (tiny) vs what it really took (huge) */}
            <g opacity="0.95">
              <rect
                x="640"
                y={y + 14}
                width="12"
                height="52"
                rx="4"
                fill={INK.panelHi}
              />
              <m.rect
                x="640"
                width="12"
                rx="4"
                fill={INK.dim}
                initial={{ height: 0, y: y + 66 }}
                animate={{ height: 8, y: y + 58 }}
                transition={{ duration: 0.4, delay: d + 0.6 }}
              />
              <rect
                x="664"
                y={y + 14}
                width="12"
                height="52"
                rx="4"
                fill={INK.panelHi}
              />
              <m.rect
                x="664"
                width="12"
                rx="4"
                fill={it.color}
                initial={{ height: 0, y: y + 66 }}
                animate={{ height: 52, y: y + 14 }}
                transition={{
                  duration: 1.2,
                  delay: d + 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 4. The hype cycle, looping forever ───────────── */

function CycleSlide() {
  const { en, tone, ids } = useDeck();
  const nodes = en
    ? [
        {
          icon: Megaphone,
          label: "Hype",
          desc: "Bold predictions attract attention",
          color: GREEN,
        },
        {
          icon: Coins,
          label: "Funding",
          desc: "Companies invest heavily",
          color: GOLD,
        },
        {
          icon: Frown,
          label: "Letdown",
          desc: "Results fall short",
          color: RED,
        },
        {
          icon: Snowflake,
          label: "AI Winter",
          desc: "Funding dries up",
          color: BLUE,
        },
        {
          icon: RefreshCw,
          label: "Revival",
          desc: "New breakthroughs",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: Megaphone,
          label: "Hype",
          desc: "Predicciones audaces",
          color: GREEN,
        },
        {
          icon: Coins,
          label: "Fondos",
          desc: "Empresas invierten fuerte",
          color: GOLD,
        },
        {
          icon: Frown,
          label: "Decepción",
          desc: "Resultados insuficientes",
          color: RED,
        },
        {
          icon: Snowflake,
          label: "Invierno",
          desc: "Se secan los fondos",
          color: BLUE,
        },
        {
          icon: RefreshCw,
          label: "Renacer",
          desc: "Nuevos avances",
          color: PURPLE,
        },
      ];
  const cx = 400;
  const cy = 272;
  const rx = 215;
  const ry = 128;
  const ring = `M${cx},${cy - ry} A${rx},${ry} 0 0,1 ${cx},${cy + ry} A${rx},${ry} 0 0,1 ${cx},${cy - ry} Z`;
  const period = 10;
  const start = 1.6;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Overpromising led to a destructive cycle"
            : "Prometer de más llevó a un ciclo destructivo"
        }
      >
        {en ? "The Consequences" : "Las Consecuencias"}
      </SlideTitle>

      <DrawPath
        d={ring}
        stroke={tone(35)}
        strokeWidth="2"
        strokeDasharray="5 6"
        delay={0.3}
        duration={1.2}
      />
      <FlowDots
        path={ring}
        count={1}
        dur={period}
        r={7}
        color={tone(75)}
        delay={start}
      />

      {nodes.map((n, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const x = cx + rx * Math.cos(a);
        const y = cy + ry * Math.sin(a);
        const d = 0.4 + i * 0.2;
        return (
          <g key={n.label}>
            <Reveal from="scale" spring delay={d}>
              <m.g
                animate={{ scale: [1, 1.16, 1, 1] }}
                transition={{
                  duration: period,
                  times: [0, 0.04, 0.12, 1],
                  repeat: Infinity,
                  delay: start + (i * period) / 5,
                }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r="42"
                  fill={INK.panel}
                  stroke={n.color}
                  strokeWidth="2.5"
                  filter={`url(#${ids.glow})`}
                />
                <n.icon
                  x={x - 14}
                  y={y - 25}
                  width={28}
                  height={28}
                  color={n.color}
                />
                <text
                  x={x}
                  y={y + 18}
                  textAnchor="middle"
                  fill={n.color}
                  fontSize="11.5"
                  fontWeight="800"
                >
                  {n.label}
                </text>
              </m.g>
            </Reveal>
            {/* The side nodes put their text outside the ring, which runs right below them */}
            {(i === 1 || i === 4 ? n.desc.split(/ (.+)/, 2) : [n.desc]).map(
              (line, k) => (
                <FadeText
                  key={line}
                  x={i === 1 ? x + 52 : i === 4 ? x - 52 : x}
                  y={i === 1 || i === 4 ? y - 3 + k * 16 : y + 60}
                  textAnchor={i === 1 ? "start" : i === 4 ? "end" : "middle"}
                  fill={INK.muted}
                  fontSize="12"
                  delay={d + 0.3}
                >
                  {line}
                </FadeText>
              )
            )}
          </g>
        );
      })}

      <Reveal from="scale" delay={1.4}>
        <m.g
          animate={{ rotate: 360 }}
          transition={{ duration: period, repeat: Infinity, ease: "linear" }}
        >
          <RefreshCw
            x={cx - 22}
            y={cy - 22}
            width={44}
            height={44}
            color={tone(45)}
            strokeWidth={1.5}
          />
        </m.g>
      </Reveal>

      <FadeText
        x="400"
        y="478"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "This cycle repeated multiple times in AI's history"
          : "Este ciclo se repitió múltiples veces en la historia de la IA"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. The lesson for today: then vs now ───────────── */

function TodaySlide() {
  const { en, tone } = useDeck();
  const then = en
    ? [
        '"AI in 20 years"',
        '"Machines will do any human work"',
        '"A generation to solve AI"',
        "Result: AI Winters",
      ]
    : [
        '"IA en 20 años"',
        '"Las máquinas harán cualquier trabajo"',
        '"Una generación para resolver la IA"',
        "Resultado: Inviernos de IA",
      ];
  const now = en
    ? [
        '"AGI by 2027"',
        '"AI will replace all jobs"',
        '"This time is different"',
        "Result: ???",
      ]
    : [
        '"AGI para 2027"',
        '"La IA reemplazará todos los trabajos"',
        '"Esta vez es diferente"',
        "Resultado: ???",
      ];
  const panels = [
    {
      x: 28,
      color: RED,
      fill: "hsl(0,25%,6%)",
      icon: Rewind,
      title: en ? "Then (1956–1970)" : "Antes (1956–1970)",
      lines: then,
    },
    {
      x: 432,
      color: GOLD,
      fill: "hsl(42,25%,6%)",
      icon: FastForward,
      title: en ? "Now (2023+)" : "Ahora (2023+)",
      lines: now,
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Are we repeating history with modern AI?"
            : "¿Estamos repitiendo la historia con la IA moderna?"
        }
      >
        {en ? "The Lesson for Today" : "La Lección para Hoy"}
      </SlideTitle>
      {panels.map((p, pi) => {
        const d = 0.2 + pi * 0.5;
        return (
          <g key={p.title}>
            <Card
              x={p.x}
              y={94}
              w={340}
              h={262}
              r={16}
              delay={d}
              stroke={p.color}
              fill={p.fill}
            >
              <text
                x={p.x + 182}
                y="124"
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
              x={p.x + 40}
              y={119}
              size={30}
              color={p.color}
              delay={d + 0.2}
              ripple={false}
            />
            {p.lines.map((t, i) => {
              const last = i === p.lines.length - 1;
              return (
                <Reveal key={t} from="left" delay={d + 0.5 + i * 0.25}>
                  {last && (
                    <line
                      x1={p.x + 22}
                      y1={152 + i * 46}
                      x2={p.x + 318}
                      y2={152 + i * 46}
                      stroke={p.color}
                      strokeOpacity="0.3"
                    />
                  )}
                  <text
                    x={p.x + 24}
                    y={180 + i * 46}
                    fill={last ? p.color : INK.body}
                    fontSize={last ? 14 : 13}
                    fontWeight={last ? 800 : 400}
                    fontStyle={last ? "normal" : "italic"}
                  >
                    {t}
                  </text>
                </Reveal>
              );
            })}
          </g>
        );
      })}
      {/* History repeats: an echo travels from then to now */}
      <DrawPath
        d="M370,170 C400,140 400,140 430,170"
        stroke={tone(55)}
        strokeWidth="2"
        delay={1.2}
      />
      <FlowDots
        path="M370,170 C400,140 400,140 430,170"
        count={2}
        dur={1.6}
        r={3.5}
        color={tone(75)}
        delay={1.6}
      />
      <Pulse scale={1.2} duration={1.4} delay={2.8}>
        <text
          x="700"
          y="318"
          textAnchor="middle"
          fill={GOLD}
          fontSize="18"
          fontWeight="900"
        >
          ?
        </text>
      </Pulse>

      <Card
        x={110}
        y={380}
        w={580}
        h={74}
        r={16}
        delay={2.2}
        stroke={tone(50)}
        fill={tone(7)}
        glow
      >
        <text
          x="425"
          y="410"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="14.5"
          fontWeight="800"
        >
          {en
            ? "Critical thinking is essential"
            : "El pensamiento crítico es esencial"}
        </text>
        <text
          x="425"
          y="436"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Real progress is happening, but timelines are often exaggerated"
            : "El progreso real ocurre, pero los plazos suelen exagerarse"}
        </text>
      </Card>
      <IconBadge
        icon={Lightbulb}
        x={150}
        y={417}
        size={36}
        color={GOLD}
        delay={2.5}
      />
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
        y={76}
        w={620}
        h={354}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={150}
        y={112}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Sun,
                  text: "They believed AI could be solved in one summer (1956)",
                  color: GOLD,
                },
                {
                  icon: Megaphone,
                  text: "Bold predictions: human-level AI in 10–20 years",
                  color: GREEN,
                },
                {
                  icon: XCircle,
                  text: "Every prediction was off by decades or more",
                  color: RED,
                },
                {
                  icon: Cpu,
                  text: "Missing: hardware, data, algorithms, and humility",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "Led to a cycle: hype → funding → disappointment → winter",
                  color: PURPLE,
                },
                {
                  icon: Scale,
                  text: "Today's AI hype echoes the same patterns",
                  color: tone(66),
                },
                {
                  icon: Lightbulb,
                  text: "Lesson: progress is real, but timelines are unreliable",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: Sun,
                  text: "Creían resolver la IA en un verano (1956)",
                  color: GOLD,
                },
                {
                  icon: Megaphone,
                  text: "Predicciones audaces: IA humana en 10–20 años",
                  color: GREEN,
                },
                {
                  icon: XCircle,
                  text: "Cada predicción falló por décadas o más",
                  color: RED,
                },
                {
                  icon: Cpu,
                  text: "Faltaba: hardware, datos, algoritmos y humildad",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "Llevó a un ciclo: hype → fondos → decepción → invierno",
                  color: PURPLE,
                },
                {
                  icon: Scale,
                  text: "El hype actual de la IA repite los mismos patrones",
                  color: tone(66),
                },
                {
                  icon: Lightbulb,
                  text: "Lección: el progreso es real, los plazos no son fiables",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA />
    </g>
  );
}
