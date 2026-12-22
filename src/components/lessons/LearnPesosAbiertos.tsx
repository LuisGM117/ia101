import { useId } from "react";
import { m } from "./kit/motion";
import {
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  Check,
  CheckCircle2,
  Code2,
  Cog,
  Database,
  Globe,
  Lock,
  LockOpen,
  Microscope,
  RefreshCw,
  Scale,
  ScrollText,
  Search,
  Shield,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  FadeText,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  useDeck,
} from "./kit";

const RED = "hsl(0,65%,60%)";
const GOLD = "hsl(45,85%,58%)";
const ORANGE = "hsl(22,75%,58%)";
const BLUE = "hsl(205,70%,62%)";

export function LearnPesosAbiertos() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={
        en ? "Open Weights vs Open Source" : "Pesos Abiertos vs Código Abierto"
      }
      subtitle={
        en
          ? 'Are "free" models really Open Source?'
          : '¿Son realmente "Open Source" los modelos libres?'
      }
      hue={140}
      sat={60}
      slides={[
        SharedSlide,
        SpectrumSlide,
        LayersSlide,
        LicensesSlide,
        MattersSlide,
        TrendSlide,
        SummarySlide,
      ]}
    />
  );
}

/** A box whose lid lifts off to reveal what's inside. (x, y) is the center of the box front. */
function OpenBox({
  x,
  y,
  color,
  delay = 0,
  contents,
}: {
  x: number;
  y: number;
  color: string;
  delay?: number;
  contents: { icon: LucideIcon; color: string }[];
}) {
  return (
    <g>
      {contents.map((c, i) => {
        const dx = (i - (contents.length - 1) / 2) * 30;
        return (
          <m.g
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 14,
              delay: delay + 0.6 + i * 0.15,
            }}
          >
            <c.icon
              x={x + dx - 11}
              y={y - 50}
              width={22}
              height={22}
              color={c.color}
            />
          </m.g>
        );
      })}
      <Reveal from="up" delay={delay}>
        <rect
          x={x - 70}
          y={y - 22}
          width="140"
          height="50"
          rx="6"
          fill={INK.panelHi}
          stroke={color}
          strokeWidth="2"
        />
        <line
          x1={x - 70}
          y1={y - 8}
          x2={x + 70}
          y2={y - 8}
          stroke={color}
          strokeOpacity="0.4"
        />
      </Reveal>
      {/* The lid lifts straight up and hovers above the contents (a swinging lid would cross them) */}
      <m.rect
        x={x - 74}
        y={y - 30}
        width="148"
        height="10"
        rx="4"
        fill={color}
        fillOpacity="0.85"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: -38, opacity: 1 }}
        transition={{
          opacity: { delay },
          y: {
            type: "spring",
            stiffness: 120,
            damping: 10,
            delay: delay + 0.4,
          },
        }}
      />
    </g>
  );
}

/* ───────────── 0. What gets shared? ───────────── */

function SharedSlide() {
  const { en, tone } = useDeck();
  const weights = [
    {
      ok: true,
      text: en ? "The final brain (weights)" : "El cerebro final (pesos)",
    },
    {
      ok: true,
      text: en ? "You can use it locally" : "Puedes usarlo localmente",
    },
    {
      ok: false,
      text: en ? "NOT the training code" : "NO el código de entrenamiento",
    },
    {
      ok: false,
      text: en ? "NOT the training data" : "NO los datos de entrenamiento",
    },
    {
      ok: false,
      text: en
        ? "Can NOT replicate the process"
        : "NO puedes replicar el proceso",
    },
  ];
  const real = [
    en ? "The brain (weights)" : "El cerebro (pesos)",
    en ? "Training code" : "Código de entrenamiento",
    en ? "Training dataset" : "Dataset de entrenamiento",
    en ? "Full instructions" : "Instrucciones completas",
    en ? "Fully reproducible" : "Totalmente reproducible",
  ].map((text) => ({ ok: true, text }));
  const list = (items: { ok: boolean; text: string }[], x: number, d: number) =>
    items.map((it, i) => {
      const y = 248 + i * 30;
      return (
        <g key={it.text}>
          <m.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 14,
              delay: d + i * 0.15,
            }}
          >
            <circle
              cx={x}
              cy={y - 5}
              r="10"
              fill={it.ok ? "hsl(130,40%,14%)" : "hsl(0,40%,14%)"}
            />
            {it.ok ? (
              <Check
                x={x - 7}
                y={y - 12}
                width={14}
                height={14}
                color={INK.good}
                strokeWidth={3}
              />
            ) : (
              <X
                x={x - 7}
                y={y - 12}
                width={14}
                height={14}
                color={RED}
                strokeWidth={3}
              />
            )}
          </m.g>
          <FadeText
            x={x + 20}
            y={y}
            fill={it.ok ? INK.body : INK.muted}
            fontSize="13"
            delay={d + i * 0.15 + 0.05}
          >
            {it.text}
          </FadeText>
        </g>
      );
    });
  return (
    <g>
      <SlideTitle>{en ? "What Gets Shared?" : "¿Qué se comparte?"}</SlideTitle>
      <Card
        x={50}
        y={76}
        w={330}
        h={334}
        r={16}
        delay={0.2}
        stroke={tone(50)}
        fill={tone(5)}
        glow
      >
        <text
          x="215"
          y="104"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "Open Weights" : "Pesos Abiertos"}
        </text>
        <text
          x="215"
          y="124"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "(what most do)" : "(lo que hace la mayoría)"}
        </text>
      </Card>
      <OpenBox
        x={215}
        y={200}
        color={tone(55)}
        delay={0.4}
        contents={[{ icon: Brain, color: tone(70) }]}
      />
      {list(weights, 92, 1.2)}

      <Card
        x={420}
        y={76}
        w={330}
        h={334}
        r={16}
        delay={0.4}
        stroke={INK.muted}
      >
        <text
          x="585"
          y="104"
          textAnchor="middle"
          fill={INK.text}
          fontSize="16"
          fontWeight="800"
        >
          {en ? "True Open Source" : "Open Source Real"}
        </text>
        <text
          x="585"
          y="124"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "(very rare)" : "(muy raro)"}
        </text>
      </Card>
      <OpenBox
        x={585}
        y={200}
        color={INK.muted}
        delay={0.6}
        contents={[
          { icon: Brain, color: tone(70) },
          { icon: Code2, color: BLUE },
          { icon: Database, color: GOLD },
          { icon: BookOpen, color: ORANGE },
        ]}
      />
      {list(real, 462, 1.4)}

      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2.4}
      >
        {en
          ? 'Most "open source AIs" only share weights'
          : 'La mayoría de "IAs open source" solo comparten pesos'}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Openness spectrum ───────────── */

function SpectrumSlide() {
  const { en } = useDeck();
  const gid = `spec-${useId().replace(/:/g, "")}`;
  const closed = en ? "Closed" : "Cerrado";
  const openW = en ? "Open weights" : "Pesos abiertos";
  const models = [
    { name: "GPT-4 (OpenAI)", level: closed, pos: 110, icon: Lock, color: RED },
    {
      name: "Claude (Anthropic)",
      level: closed,
      pos: 130,
      icon: Lock,
      color: RED,
    },
    {
      name: "Llama 3 (Meta)",
      level: openW,
      pos: 400,
      icon: LockOpen,
      color: GOLD,
    },
    {
      name: "Mistral (Mistral AI)",
      level: openW,
      pos: 420,
      icon: LockOpen,
      color: GOLD,
    },
    {
      name: "OLMo (AI2)",
      level: en ? "True open source" : "Open source real",
      pos: 680,
      icon: CheckCircle2,
      color: INK.good,
    },
  ];
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={RED} />
          <stop offset="50%" stopColor={GOLD} />
          <stop offset="100%" stopColor={INK.good} />
        </linearGradient>
      </defs>
      <SlideTitle>
        {en ? "Openness Spectrum" : "Espectro de Apertura"}
      </SlideTitle>
      <FadeText
        x="100"
        y="80"
        fill={RED}
        fontSize="12.5"
        fontWeight="800"
        delay={0.2}
      >
        {en ? "CLOSED" : "CERRADO"}
      </FadeText>
      <FadeText
        x="700"
        y="80"
        textAnchor="end"
        fill={INK.good}
        fontSize="12.5"
        fontWeight="800"
        delay={0.2}
      >
        {en ? "OPEN" : "ABIERTO"}
      </FadeText>
      <rect x="100" y="90" width="600" height="14" rx="7" fill={INK.panelHi} />
      <GrowBar
        x={100}
        y={90}
        w={600}
        h={14}
        r={7}
        fill={`url(#${gid})`}
        delay={0.3}
        duration={1.2}
      />
      {models.map((md, i) => {
        const y = 130 + i * 64;
        const d = 0.8 + i * 0.25;
        return (
          <g key={md.name}>
            <FadeText
              x="100"
              y={y + 4}
              fill={INK.text}
              fontSize="14"
              fontWeight="700"
              delay={d}
            >
              {md.name}
            </FadeText>
            <rect
              x="100"
              y={y + 18}
              width="600"
              height="4"
              rx="2"
              fill={INK.panel}
            />
            <GrowBar
              x={100}
              y={y + 18}
              w={md.pos - 100}
              h={4}
              r={2}
              fill={md.color}
              delay={d + 0.2}
              duration={1}
            />
            <m.circle
              cx={md.pos}
              cy={y + 20}
              r="8"
              fill={md.color}
              stroke={INK.bg}
              strokeWidth="2"
              initial={{ x: 100 - md.pos, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 1,
                delay: d + 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <Reveal from="fade" delay={d + 0.9}>
              <md.icon
                x={100}
                y={y + 30}
                width={14}
                height={14}
                color={md.color}
              />
              <text
                x="120"
                y={y + 42}
                fill={md.color}
                fontSize="12.5"
                fontWeight="600"
              >
                {md.level}
              </text>
            </Reveal>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 2. Layers of an AI model ───────────── */

function LayersSlide() {
  const { en, tone } = useDeck();
  const layers = [
    {
      label: en ? "Model Weights" : "Pesos del Modelo",
      desc: en ? "The trained brain itself" : "El cerebro entrenado",
      shared: en ? "Most share" : "La mayoría comparte",
      icon: Brain,
      color: tone(55),
      share: 0.85,
    },
    {
      label: en ? "Training Code" : "Código de Entrenamiento",
      desc: en ? "How it was trained" : "Cómo fue entrenado",
      shared: en ? "Some share" : "Algunos comparten",
      icon: Code2,
      color: GOLD,
      share: 0.5,
    },
    {
      label: en ? "Training Data" : "Datos de Entrenamiento",
      desc: en ? "What it learned from" : "De qué aprendió",
      shared: en ? "Rarely shared" : "Raramente comparten",
      icon: BarChart3,
      color: ORANGE,
      share: 0.2,
    },
    {
      label: en ? "Full Pipeline" : "Pipeline Completo",
      desc: en ? "Reproduce everything" : "Reproducir todo",
      shared: en ? "Almost nobody" : "Casi nadie",
      icon: RefreshCw,
      color: RED,
      share: 0.05,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Layers of an AI Model" : "Capas de un Modelo de IA"}
      </SlideTitle>
      {layers.map((l, i) => {
        const y = 82 + i * 76;
        const d = 0.2 + i * 0.3;
        return (
          <g key={l.label}>
            <m.g
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: d }}
            >
              <Card
                x={50 + i * 12}
                y={y}
                w={700 - i * 24}
                h={62}
                r={12}
                delay={d}
                stroke={l.color}
              />
            </m.g>
            <IconBadge
              icon={l.icon}
              x={92 + i * 12}
              y={y + 31}
              size={38}
              color={l.color}
              delay={d + 0.15}
              ripple={false}
            />
            <FadeText
              x={126 + i * 12}
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.2}
            >
              {l.label}
            </FadeText>
            <FadeText
              x={126 + i * 12}
              y={y + 46}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.25}
            >
              {l.desc}
            </FadeText>
            <rect
              x="436"
              y={y + 26}
              width="130"
              height="10"
              rx="5"
              fill={INK.panelHi}
            />
            <GrowBar
              x={436}
              y={y + 26}
              w={Math.max(8, 130 * l.share)}
              h={10}
              r={5}
              fill={l.color}
              delay={d + 0.5}
              duration={1}
            />
            <FadeText
              x={724 - i * 12}
              y={y + 36}
              textAnchor="end"
              fill={l.color}
              fontSize="12.5"
              fontWeight="700"
              delay={d + 0.6}
            >
              {l.shared}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.8}
      >
        {en
          ? "Each layer adds more transparency"
          : "Cada capa agrega más transparencia"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Common licenses ───────────── */

function LicensesSlide() {
  const { en, tone } = useDeck();
  const licenses = [
    {
      name: "Llama 3.1",
      license: "Llama Community License",
      perm: {
        ok: true,
        t: en ? "Free if <700M users" : "Gratis si <700M usuarios",
      },
      restrict: {
        ok: false,
        t: en ? "Usage policy + attribution" : "Política de uso + atribución",
      },
      color: ORANGE,
    },
    {
      name: "Mistral 7B",
      license: "Apache 2.0",
      perm: { ok: true, t: en ? "Fully permissive" : "Totalmente permisiva" },
      restrict: { ok: true, t: en ? "Commercial use OK" : "Uso comercial OK" },
      color: BLUE,
    },
    {
      name: "Gemma 1-3",
      license: "Gemma Terms",
      perm: {
        ok: true,
        t: en ? "Free for most uses" : "Gratis para la mayoría",
      },
      restrict: {
        ok: true,
        t: en ? "Gemma 4: Apache 2.0" : "Gemma 4: Apache 2.0",
      },
      color: "hsl(215,75%,66%)",
    },
    {
      name: "GPT-4",
      license: en ? "Proprietary" : "Propietaria",
      perm: { ok: false, t: en ? "API only" : "Solo vía API" },
      restrict: {
        ok: false,
        t: en ? "Can't download model" : "No descargar modelo",
      },
      color: RED,
    },
  ];
  const mark = (ok: boolean, x: number, y: number, d: number) => (
    <m.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 14, delay: d }}
    >
      {ok ? (
        <Check
          x={x}
          y={y}
          width={15}
          height={15}
          color={INK.good}
          strokeWidth={3}
        />
      ) : (
        <X x={x} y={y} width={15} height={15} color={RED} strokeWidth={3} />
      )}
    </m.g>
  );
  return (
    <g>
      <SlideTitle>{en ? "Common Licenses" : "Licencias Comunes"}</SlideTitle>
      {licenses.map((l, i) => {
        const y = 76 + i * 84;
        const d = 0.2 + i * 0.3;
        return (
          <g key={l.name}>
            <Card x={60} y={y} w={680} h={72} r={12} delay={d} stroke={l.color}>
              <text
                x="88"
                y={y + 28}
                fill={l.color}
                fontSize="15"
                fontWeight="800"
              >
                {l.name}
              </text>
              <rect
                x="222"
                y={y + 11}
                width={l.license.length * 7.6 + 24}
                height="24"
                rx="12"
                fill={INK.panelHi}
                stroke={INK.stroke}
              />
              <text x="232" y={y + 28} fill={INK.body} fontSize="12.5">
                {l.license}
              </text>
              <text x="112" y={y + 56} fill={INK.body} fontSize="12.5">
                {l.perm.t}
              </text>
              <text x="412" y={y + 56} fill={INK.body} fontSize="12.5">
                {l.restrict.t}
              </text>
            </Card>
            {mark(l.perm.ok, 88, y + 44, d + 0.5)}
            {mark(l.restrict.ok, 388, y + 44, d + 0.65)}
            {/* The license document gets stamped */}
            <m.g
              initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.8,
              }}
            >
              <circle
                cx="700"
                cy={y + 36}
                r="20"
                fill={INK.panelHi}
                stroke={l.color}
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <ScrollText
                x={689}
                y={y + 25}
                width={22}
                height={22}
                color={l.color}
              />
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="438"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.8}
      >
        {en
          ? "Always read the license before using a model"
          : "Siempre lee la licencia antes de usar un modelo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Why does it matter? Black box vs glass box ───────────── */

function MattersSlide() {
  const { en, tone, reduced } = useDeck();
  const reasons: { icon: LucideIcon; text: string; color: string }[] = [
    {
      icon: Search,
      text: en
        ? "Without data/code, you can't audit biases"
        : "Sin datos/código, no puedes auditar sesgos",
      color: tone(62),
    },
    {
      icon: Microscope,
      text: en
        ? "Without reproducibility, it's not real science"
        : "Sin reproducibilidad, no es ciencia real",
      color: BLUE,
    },
    {
      icon: Building2,
      text: en
        ? 'Companies use "open source" as marketing'
        : 'Empresas usan "open source" como marketing',
      color: GOLD,
    },
    {
      icon: Scale,
      text: en
        ? "Debate: should full transparency be required?"
        : "Debate: ¿debería exigirse transparencia total?",
      color: "hsl(270,60%,68%)",
    },
    {
      icon: Shield,
      text: en
        ? "Security: opaque models can hide problems"
        : "Seguridad: modelos opacos pueden ocultar problemas",
      color: RED,
    },
    {
      icon: Globe,
      text: en
        ? "Real democratization requires full openness"
        : "Democratización real requiere apertura total",
      color: tone(62),
    },
  ];
  const box = { x: 70, y: 160, s: 150 };
  const spin = (dur: number, dir = 1) => ({
    animate: reduced ? undefined : { rotate: 360 * dir },
    transition: { duration: dur, repeat: Infinity, ease: "linear" as const },
  });
  return (
    <g>
      <SlideTitle>
        {en ? "Why Does It Matter?" : "¿Por qué importa?"}
      </SlideTitle>

      {/* Inside the box: the machinery */}
      <Reveal from="scale" delay={0.2}>
        <rect
          x={box.x}
          y={box.y}
          width={box.s}
          height={box.s}
          rx="14"
          fill={tone(6)}
          stroke={tone(45)}
          strokeWidth="2"
        />
        <m.g {...spin(6)}>
          <Cog
            x={box.x + 24}
            y={box.y + 26}
            width={48}
            height={48}
            color={tone(60)}
          />
        </m.g>
        <m.g {...spin(4, -1)}>
          <Cog
            x={box.x + 78}
            y={box.y + 70}
            width={40}
            height={40}
            color={GOLD}
          />
        </m.g>
        <Brain
          x={box.x + 30}
          y={box.y + 92}
          width={34}
          height={34}
          color={tone(72)}
        />
      </Reveal>
      {/* An opaque cover keeps lifting and falling: black box ↔ glass box */}
      <m.g
        initial={{ opacity: 1 }}
        animate={reduced ? { opacity: 0 } : { opacity: [1, 1, 0, 0, 1] }}
        transition={{
          duration: 5,
          times: [0, 0.3, 0.45, 0.85, 1],
          repeat: Infinity,
          delay: 0.8,
        }}
      >
        <rect
          x={box.x}
          y={box.y}
          width={box.s}
          height={box.s}
          rx="14"
          fill="hsl(0,0%,8%)"
          stroke={INK.stroke}
          strokeWidth="2"
        />
        <text
          x={box.x + box.s / 2}
          y={box.y + box.s / 2 + 20}
          textAnchor="middle"
          fill={INK.dim}
          fontSize="60"
          fontWeight="900"
        >
          ?
        </text>
      </m.g>

      {reasons.map((r, i) => {
        const y = 78 + i * 60;
        const d = 0.4 + i * 0.18;
        return (
          <g key={r.text}>
            <Card
              x={260}
              y={y}
              w={500}
              h={48}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <IconBadge
              icon={r.icon}
              x={290}
              y={y + 24}
              size={32}
              color={r.color}
              delay={d + 0.12}
              ripple={false}
            />
            <FadeText
              x="318"
              y={y + 29}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. The trend toward openness ───────────── */

function TrendSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>
        {en ? "The Trend Toward Openness" : "La Tendencia Hacia la Apertura"}
      </SlideTitle>
      <Timeline
        x={110}
        y={108}
        dy={64}
        delay={0.2}
        stagger={0.4}
        titleSize={14}
        items={[
          {
            year: "2020",
            title: en ? "GPT-3: closed API only" : "GPT-3: solo API cerrada",
            color: RED,
            icon: Lock,
          },
          {
            year: "2023",
            title: en
              ? "Llama 2: open weights revolution"
              : "Llama 2: revolución pesos abiertos",
            color: GOLD,
            icon: LockOpen,
          },
          {
            year: "2024",
            title: en
              ? "Llama 3, Mistral, Qwen: open ecosystem"
              : "Llama 3, Mistral, Qwen: ecosistema abierto",
            color: "hsl(80,60%,55%)",
            icon: Globe,
          },
          {
            year: "2024",
            title: en
              ? "OLMo (AI2): weights, data and code"
              : "OLMo (AI2): pesos, datos y código",
            color: INK.good,
            icon: CheckCircle2,
          },
          {
            year: "2025",
            title: en
              ? "gpt-oss: OpenAI also opens weights"
              : "gpt-oss: OpenAI también abre pesos",
            color: "hsl(80,60%,55%)",
            icon: LockOpen,
          },
        ]}
      />
      {/* Openness gauge filling up as time passes */}
      <rect
        x="690"
        y="100"
        width="28"
        height="260"
        rx="14"
        fill={INK.panelHi}
        stroke={INK.stroke}
      />
      <m.rect
        x="690"
        y="100"
        width="28"
        height="260"
        rx="14"
        fill={tone(50)}
        style={{ transformOrigin: "50% 100%" }}
        initial={{ scaleY: 0.08 }}
        animate={{ scaleY: [0.08, 0.35, 0.6, 0.85] }}
        transition={{ duration: 1.8, delay: 0.5, times: [0, 0.33, 0.66, 1] }}
      />
      <Pulse scale={1.15} duration={1.8} delay={2.4}>
        <LockOpen x={692} y={64} width={24} height={24} color={tone(65)} />
      </Pulse>
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "The industry is slowly moving toward more openness"
          : "La industria se mueve lentamente hacia más apertura"}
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
                  icon: LockOpen,
                  text: "Open weights: you can use the model, not replicate it",
                  color: GOLD,
                },
                {
                  icon: CheckCircle2,
                  text: "True open source: everything available and reproducible",
                  color: INK.good,
                },
                {
                  icon: BarChart3,
                  text: "Most (Llama, Mistral) only share weights",
                  color: ORANGE,
                },
                {
                  icon: Search,
                  text: "No data or code = no real audit",
                  color: BLUE,
                },
                {
                  icon: ScrollText,
                  text: "Always read the license before using",
                  color: tone(65),
                },
                {
                  icon: Globe,
                  text: "Trend: increasing openness",
                  color: tone(65),
                },
              ]
            : [
                {
                  icon: LockOpen,
                  text: "Pesos abiertos: puedes usar el modelo, no replicarlo",
                  color: GOLD,
                },
                {
                  icon: CheckCircle2,
                  text: "Open source real: todo disponible y reproducible",
                  color: INK.good,
                },
                {
                  icon: BarChart3,
                  text: "La mayoría (Llama, Mistral) solo abren pesos",
                  color: ORANGE,
                },
                {
                  icon: Search,
                  text: "Sin datos ni código = sin auditoría real",
                  color: BLUE,
                },
                {
                  icon: ScrollText,
                  text: "Siempre lee la licencia antes de usar",
                  color: tone(65),
                },
                {
                  icon: Globe,
                  text: "Tendencia: cada vez más apertura",
                  color: tone(65),
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
