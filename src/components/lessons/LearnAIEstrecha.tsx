import { useId } from "react";
import { m } from "./kit/motion";
import {
  AlertTriangle,
  Ban,
  BookLock,
  Brain,
  Car,
  Check,
  Crown,
  Drama,
  FlaskConical,
  Gamepad2,
  Globe,
  History,
  Lock,
  MailX,
  MapPin,
  MessageSquare,
  Mic,
  Music,
  Palette,
  ScanFace,
  Search,
  Sparkles,
  Target,
  Telescope,
  Trophy,
  Unlink,
  X,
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
  Neuron,
  Pulse,
  Reveal,
  Robot,
  SlideTitle,
  useDeck,
} from "./kit";

const RED = "hsl(0,65%,60%)";
const GREY = "hsl(0,0%,55%)";

export function LearnAIEstrecha() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Narrow AI (ANI)" : "IA Estrecha (ANI)"}
      subtitle={
        en
          ? "The only type of AI that exists today"
          : "El único tipo de IA que existe hoy"
      }
      hue={25}
      sat={90}
      slides={[
        WhatSlide,
        ExamplesSlide,
        LevelsSlide,
        VersusSlide,
        ChatGPTSlide,
        SpectrumSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. What is Narrow AI? One brain, one beam, one task ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const others: { icon: LucideIcon; x: number; y: number }[] = [
    { icon: Music, x: 240, y: 150 },
    { icon: Car, x: 240, y: 236 },
    { icon: Palette, x: 560, y: 150 },
    { icon: Globe, x: 560, y: 236 },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Artificial Narrow Intelligence (ANI)"
            : "Inteligencia Artificial Estrecha (ANI)"
        }
      >
        {en ? "What Is Narrow AI?" : "¿Qué es la IA Estrecha?"}
      </SlideTitle>

      {/* Other tasks it can't reach: dashed, cut links */}
      {others.map((o, i) => {
        const d = 1 + i * 0.15;
        const mx = (400 + o.x) / 2;
        const my = (192 + o.y) / 2;
        return (
          <g key={i}>
            <DrawLine
              x1={400}
              y1={192}
              x2={o.x}
              y2={o.y}
              stroke={INK.dim}
              strokeWidth="1.5"
              strokeDasharray="4 5"
              delay={d}
              duration={0.5}
            />
            <IconBadge
              icon={o.icon}
              x={o.x}
              y={o.y}
              size={40}
              color={GREY}
              delay={d + 0.2}
              ripple={false}
            />
            <m.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 12,
                delay: d + 0.5,
              }}
            >
              <circle
                cx={mx}
                cy={my}
                r="10"
                fill={INK.bg}
                stroke={RED}
                strokeWidth="1.5"
              />
              <X
                x={mx - 7}
                y={my - 7}
                width={14}
                height={14}
                color={RED}
                strokeWidth={3}
              />
            </m.g>
          </g>
        );
      })}

      <Neuron x={400} y={192} r={56} delay={0.2}>
        <Brain x={374} y={166} width={52} height={52} color={tone(70)} />
      </Neuron>

      {/* The single beam down to the single task */}
      <DrawLine
        x1={400}
        y1={252}
        x2={400}
        y2={312}
        stroke={tone(55)}
        strokeWidth="3"
        delay={0.7}
        duration={0.5}
      />
      <FlowDots
        path="M400,252 L400,312"
        count={3}
        dur={1.2}
        r={3.5}
        color={tone(70)}
        delay={1.1}
      />
      <Card
        x={270}
        y={314}
        w={260}
        h={56}
        r={14}
        delay={1}
        stroke={tone(55)}
        fill={tone(12)}
        glow
      >
        <Target x={290} y={330} width={24} height={24} color={tone(68)} />
        <text
          x="412"
          y="349"
          textAnchor="middle"
          fill={INK.text}
          fontSize="18"
          fontWeight="800"
        >
          {en ? "ONE Single Task" : "UNA Sola Tarea"}
        </text>
      </Card>

      <Card x={70} y={400} w={660} h={46} r={12} delay={1.8} stroke={tone(30)}>
        <text
          x="400"
          y="428"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "A system designed to do one specific thing extremely well"
            : "Un sistema diseñado para hacer una cosa específica extremadamente bien"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 1. Examples: eight experts, each locked in its own silo ───────────── */

function ExamplesSlide() {
  const { en, tone } = useDeck();
  const items = (
    en
      ? [
          {
            icon: Crown,
            label: "Chess",
            sub: "Deep Blue",
            desc: "Beats world champion",
          },
          {
            icon: Search,
            label: "Search",
            sub: "Google",
            desc: "Indexes all the web",
          },
          {
            icon: Music,
            label: "Music",
            sub: "Spotify",
            desc: "Recommends songs",
          },
          {
            icon: ScanFace,
            label: "Vision",
            sub: "Face ID",
            desc: "Unlocks your phone",
          },
          {
            icon: Mic,
            label: "Voice",
            sub: "Siri / Alexa",
            desc: "Understands speech",
          },
          {
            icon: MailX,
            label: "Spam",
            sub: "Gmail Filter",
            desc: "Filters junk mail",
          },
          {
            icon: Car,
            label: "Driving",
            sub: "Tesla AP",
            desc: "Lane keeping",
          },
          {
            icon: MessageSquare,
            label: "Chat",
            sub: "ChatGPT",
            desc: "Text generation",
          },
        ]
      : [
          {
            icon: Crown,
            label: "Ajedrez",
            sub: "Deep Blue",
            desc: "Vence campeones",
          },
          {
            icon: Search,
            label: "Búsqueda",
            sub: "Google",
            desc: "Indexa toda la web",
          },
          {
            icon: Music,
            label: "Música",
            sub: "Spotify",
            desc: "Recomienda canciones",
          },
          {
            icon: ScanFace,
            label: "Visión",
            sub: "Face ID",
            desc: "Desbloquea tu celular",
          },
          {
            icon: Mic,
            label: "Voz",
            sub: "Siri / Alexa",
            desc: "Entiende el habla",
          },
          {
            icon: MailX,
            label: "Spam",
            sub: "Gmail Filter",
            desc: "Filtra correo basura",
          },
          {
            icon: Car,
            label: "Conducción",
            sub: "Tesla AP",
            desc: "Mantiene el carril",
          },
          {
            icon: MessageSquare,
            label: "Chat",
            sub: "ChatGPT",
            desc: "Genera texto",
          },
        ]
  ).map((it, i) => ({ ...it, x: 115 + (i % 4) * 190, y: i < 4 ? 98 : 248 }));
  const warning = en ? "None of them can do the others' job" : "Ninguno puede hacer el trabajo de los demás";
  // Icon + gap + text, centred as one group (monospaced font: 0.6em per glyph at 14px)
  const warnX = 400 - (26 + warning.length * 14 * 0.6) / 2;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Each one is an expert at ONE single thing"
            : "Cada uno es un experto en UNA sola cosa"
        }
      >
        {en ? "Examples of Narrow AI" : "Ejemplos de IA Estrecha"}
      </SlideTitle>
      {items.map((it, i) => {
        const d = 0.2 + i * 0.12;
        return (
          <g key={it.label}>
            <Card
              x={it.x - 85}
              y={it.y}
              w={170}
              h={128}
              r={14}
              delay={d}
              stroke={tone(30)}
              fill={tone(8)}
            >
              <text
                x={it.x}
                y={it.y + 74}
                textAnchor="middle"
                fill={tone(72)}
                fontSize="14"
                fontWeight="800"
              >
                {it.label}
              </text>
              <text
                x={it.x}
                y={it.y + 94}
                textAnchor="middle"
                fill={INK.body}
                fontSize="12.5"
              >
                {it.sub}
              </text>
              <text
                x={it.x}
                y={it.y + 113}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {it.desc}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.2}>
              <Pulse scale={1.12} duration={2.2} delay={i * 0.27}>
                <circle
                  cx={it.x}
                  cy={it.y + 34}
                  r="22"
                  fill={tone(14)}
                  stroke={tone(45)}
                />
                <it.icon
                  x={it.x - 12}
                  y={it.y + 22}
                  width={24}
                  height={24}
                  color={tone(70)}
                />
              </Pulse>
            </Reveal>
          </g>
        );
      })}
      {/* Walls between the silos */}
      {[210, 400, 590].map((x, i) => (
        <g key={x}>
          <DrawLine
            x1={x}
            y1={98}
            x2={x}
            y2={376}
            stroke={RED}
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="5 5"
            delay={1.4 + i * 0.1}
            duration={0.7}
          />
          <m.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 12,
              delay: 2 + i * 0.1,
            }}
          >
            <circle
              cx={x}
              cy={237}
              r="11"
              fill={INK.bg}
              stroke={RED}
              strokeWidth="1.5"
            />
            <Lock x={x - 6} y={231} width={12} height={12} color={RED} />
          </m.g>
        </g>
      ))}
      <Reveal from="up" delay={2.3}>
        <AlertTriangle
          x={warnX}
          y={446}
          width={18}
          height={18}
          color={tone(62)}
        />
        <text
          x={warnX + 26}
          y="460"
          fill={tone(66)}
          fontSize="14"
          fontWeight="700"
        >
          {warning}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. The 3 levels: only the base of the pyramid is solid ───────────── */

function LevelsSlide() {
  const { en, tone, reduced } = useDeck();
  const levels = en
    ? [
        {
          label: "ANI",
          sub: "Narrow Intelligence",
          desc: "One specific task — all AI today",
          status: "EXISTS",
          ok: true,
        },
        {
          label: "AGI",
          sub: "General Intelligence",
          desc: "Any cognitive task like a human",
          status: "Theoretical",
          ok: false,
        },
        {
          label: "ASI",
          sub: "Superintelligence",
          desc: "Surpasses all human intellect",
          status: "Sci-Fi",
          ok: false,
        },
      ]
    : [
        {
          label: "ANI",
          sub: "Inteligencia Estrecha",
          desc: "Una tarea específica — toda la IA hoy",
          status: "EXISTE",
          ok: true,
        },
        {
          label: "AGI",
          sub: "Inteligencia General",
          desc: "Cualquier tarea cognitiva como humano",
          status: "Teórica",
          ok: false,
        },
        {
          label: "ASI",
          sub: "Superinteligencia",
          desc: "Supera todo intelecto humano",
          status: "Ciencia ficción",
          ok: false,
        },
      ];
  const geo = [
    { y: 300, w: 550, h: 90, color: tone(62) },
    { y: 205, w: 350, h: 80, color: GREY },
    { y: 110, w: 244, h: 80, color: RED },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Only ANI exists — the other two are theoretical"
            : "Solo ANI existe — los otros dos son teóricos"
        }
      >
        {en ? "The 3 Levels of AI" : "Los 3 Niveles de la IA"}
      </SlideTitle>
      {levels.map((l, i) => {
        const g = geo[i];
        const d = 0.3 + i * 0.45;
        const left = 400 - g.w / 2;
        const right = 400 + g.w / 2;
        const body = (
          <>
            <rect
              x={left}
              y={g.y}
              width={g.w}
              height={g.h}
              rx="12"
              fill={l.ok ? tone(14) : INK.panel}
              stroke={g.color}
              strokeWidth={l.ok ? 2.5 : 1.5}
              strokeDasharray={l.ok ? undefined : "6 5"}
            />
            <text
              x="400"
              y={g.y + 28}
              textAnchor="middle"
              fill={g.color}
              fontSize="18"
              fontWeight="900"
            >
              {l.label}
            </text>
            <text
              x="400"
              y={g.y + 48}
              textAnchor="middle"
              fill={INK.body}
              fontSize="13"
            >
              {l.sub}
            </text>
            <text
              x="400"
              y={g.y + 67}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12.5"
            >
              {l.desc}
            </text>
          </>
        );
        return (
          <g key={l.label}>
            <m.g
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 14,
                delay: d,
              }}
            >
              {/* Theoretical levels shimmer like a mirage */}
              <m.g
                animate={
                  l.ok || reduced ? undefined : { opacity: [0.95, 0.5, 0.95] }
                }
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: d + 0.6,
                }}
              >
                {body}
              </m.g>
            </m.g>
            <Reveal from="left" delay={d + 0.4}>
              {l.ok ? (
                <Check
                  x={right + 14}
                  y={g.y + g.h / 2 - 9}
                  width={18}
                  height={18}
                  color={INK.good}
                  strokeWidth={3}
                />
              ) : (
                <X
                  x={right + 14}
                  y={g.y + g.h / 2 - 9}
                  width={18}
                  height={18}
                  color={RED}
                  strokeWidth={3}
                />
              )}
              <text
                x={right + 38}
                y={g.y + g.h / 2 + 5}
                fill={l.ok ? INK.good : g.color}
                fontSize="13"
                fontWeight="800"
              >
                {l.status}
              </text>
            </Reveal>
          </g>
        );
      })}
      {/* "You are here" pin bouncing next to ANI */}
      <m.g
        initial={{ opacity: 0, y: -30 }}
        animate={reduced ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -8, 0] }}
        transition={
          reduced
            ? { delay: 1.8 }
            : {
                opacity: { delay: 1.8 },
                y: {
                  delay: 1.8,
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
      >
        <MapPin
          x={84}
          y={326}
          width={36}
          height={36}
          color={tone(65)}
          fill={tone(20)}
        />
      </m.g>
      <FadeText
        x="400"
        y="450"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2}
      >
        {en
          ? "We are here → ANI. The rest is still a dream."
          : "Estamos aquí → ANI. El resto sigue siendo un sueño."}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. ANI vs AGI: a debate, row by row ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const rows = en
    ? [
        { ani: "One specific task", agi: "Any cognitive task" },
        { ani: "Trained on limited data", agi: "Learns from everything" },
        { ani: "Cannot transfer knowledge", agi: "Transfers across domains" },
        { ani: "Surpasses humans in its area", agi: "Reasons like a human" },
        { ani: "No self-awareness", agi: "Potentially self-aware" },
        { ani: "Siri, GPS, Face ID, GPT", agi: "Sci-fi: Jarvis, HAL 9000" },
        { ani: "Billions in revenue today", agi: "Trillions (if ever built)" },
      ]
    : [
        { ani: "Una tarea específica", agi: "Cualquier tarea cognitiva" },
        { ani: "Entrenada con datos limitados", agi: "Aprende de todo" },
        { ani: "No transfiere conocimiento", agi: "Transfiere entre dominios" },
        { ani: "Supera humanos en su área", agi: "Razona como un humano" },
        { ani: "Sin autoconciencia", agi: "Potencialmente autoconsciente" },
        {
          ani: "Siri, GPS, Face ID, GPT",
          agi: "Ciencia ficción: Jarvis, HAL 9000",
        },
        { ani: "Billones en ingresos hoy", agi: "Trillones (si se construye)" },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "ANI vs AGI: Head to Head" : "ANI vs AGI: Cara a Cara"}
      </SlideTitle>
      <Card
        x={50}
        y={72}
        w={330}
        h={356}
        r={16}
        delay={0.1}
        stroke={tone(50)}
        fill={tone(7)}
        glow
      />
      <m.g
        animate={reduced ? undefined : { opacity: [1, 0.6, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Card
          x={420}
          y={72}
          w={330}
          h={356}
          r={16}
          delay={0.2}
          stroke={INK.muted}
        />
        <rect
          x="420"
          y="72"
          width="330"
          height="356"
          rx="16"
          fill="none"
          stroke={INK.bg}
          strokeWidth="3"
          strokeDasharray="8 6"
        />
      </m.g>

      <IconBadge
        icon={Target}
        x={215}
        y={106}
        size={40}
        color={tone(62)}
        delay={0.3}
      />
      <text
        x="215"
        y="150"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="17"
        fontWeight="900"
      >
        ANI — {en ? "Narrow" : "Estrecha"}
      </text>
      <FadeText
        x="215"
        y="170"
        textAnchor="middle"
        fill={INK.good}
        fontSize="12.5"
        fontWeight="700"
        delay={0.5}
      >
        {en ? "Exists today" : "Existe hoy"}
      </FadeText>

      <IconBadge
        icon={Telescope}
        x={585}
        y={106}
        size={40}
        color={GREY}
        delay={0.4}
        ripple={false}
      />
      <text
        x="585"
        y="150"
        textAnchor="middle"
        fill={INK.body}
        fontSize="17"
        fontWeight="900"
      >
        AGI — General
      </text>
      <FadeText
        x="585"
        y="170"
        textAnchor="middle"
        fill={RED}
        fontSize="12.5"
        fontWeight="700"
        delay={0.6}
      >
        {en ? "Doesn't exist" : "No existe"}
      </FadeText>

      <m.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.6 }}
      >
        <Pulse scale={1.12} duration={1.6}>
          <circle
            cx="400"
            cy="250"
            r="18"
            fill={tone(16)}
            stroke={tone(55)}
            strokeWidth="2"
          />
          <text
            x="400"
            y="255"
            textAnchor="middle"
            fill={tone(75)}
            fontSize="13"
            fontWeight="900"
          >
            VS
          </text>
        </Pulse>
      </m.g>

      {rows.map((r, i) => {
        const y = 204 + i * 31;
        const d = 0.8 + i * 0.22;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d }}
            >
              <circle cx="74" cy={y - 4} r="3" fill={tone(60)} />
              <text x="86" y={y} fill={INK.text} fontSize="12.5">
                {r.ani}
              </text>
            </m.g>
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: d + 0.11 }}
            >
              <circle cx="444" cy={y - 4} r="3" fill={INK.dim} />
              <text x="456" y={y} fill={INK.muted} fontSize="12.5">
                {r.agi}
              </text>
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={2.6}
      >
        {en
          ? "Even ChatGPT is ANI — very capable, but still narrow"
          : "Incluso ChatGPT es ANI — muy capaz, pero sigue siendo estrecha"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Why is ChatGPT still ANI? A next-token machine ───────────── */

function ChatGPTSlide() {
  const { en, tone } = useDeck();
  const reasons = en
    ? [
        {
          icon: Drama,
          title: "It simulates understanding",
          desc: "It predicts the next token, doesn't truly 'understand'",
          color: RED,
        },
        {
          icon: BookLock,
          title: "Fixed training data",
          desc: "Cannot learn after training — no real-time learning",
          color: "hsl(30,80%,60%)",
        },
        {
          icon: History,
          title: "No memory across sessions",
          desc: "Each conversation starts from scratch",
          color: "hsl(200,65%,62%)",
        },
        {
          icon: Ban,
          title: "No agency or goals",
          desc: "Doesn't want anything — only responds to prompts",
          color: "hsl(280,60%,68%)",
        },
        {
          icon: FlaskConical,
          title: "Fails on novel reasoning",
          desc: "Struggles with problems outside training distribution",
          color: "hsl(150,55%,55%)",
        },
      ]
    : [
        {
          icon: Drama,
          title: "Simula comprensión",
          desc: "Predice el siguiente token, no 'entiende' realmente",
          color: RED,
        },
        {
          icon: BookLock,
          title: "Datos de entrenamiento fijos",
          desc: "No puede aprender después del entrenamiento",
          color: "hsl(30,80%,60%)",
        },
        {
          icon: History,
          title: "Sin memoria entre sesiones",
          desc: "Cada conversación empieza desde cero",
          color: "hsl(200,65%,62%)",
        },
        {
          icon: Ban,
          title: "Sin agencia ni metas",
          desc: "No quiere nada — solo responde a prompts",
          color: "hsl(280,60%,68%)",
        },
        {
          icon: FlaskConical,
          title: "Falla en razonamiento nuevo",
          desc: "Lucha con problemas fuera de su distribución de entrenamiento",
          color: "hsl(150,55%,55%)",
        },
      ];
  const guesses = [
    { word: en ? "cat" : "gato", p: 62 },
    { word: en ? "dog" : "perro", p: 21 },
    { word: en ? "car" : "auto", p: 9 },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "It seems general, but it isn't — here's why:"
            : "Parece general, pero no lo es — esto es por qué:"
        }
      >
        {en
          ? "Why Is ChatGPT Still ANI?"
          : "¿Por qué ChatGPT sigue siendo ANI?"}
      </SlideTitle>
      <Robot x={130} y={170} s={1.5} delay={0.2} />
      {/* What's really going on inside: probabilities for the next word */}
      <Card x={34} y={262} w={196} h={128} r={12} delay={0.6} stroke={tone(35)}>
        <text
          x="132"
          y="284"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "“The …”" : "“El …”"}
        </text>
      </Card>
      {guesses.map((g, i) => {
        const y = 298 + i * 30;
        const d = 0.9 + i * 0.2;
        return (
          <g key={g.word}>
            <FadeText
              x="48"
              y={y + 13}
              fill={i === 0 ? tone(72) : INK.body}
              fontSize="12.5"
              fontWeight={i === 0 ? 800 : 500}
              delay={d}
            >
              {g.word}
            </FadeText>
            <rect
              x="96"
              y={y + 3}
              width="90"
              height="12"
              rx="6"
              fill={INK.panelHi}
            />
            <GrowBar
              x={96}
              y={y + 3}
              w={(90 * g.p) / 100}
              h={12}
              r={6}
              fill={i === 0 ? tone(60) : INK.dim}
              delay={d + 0.1}
              duration={0.9}
            />
            <CountUp
              x="218"
              y={y + 13}
              textAnchor="end"
              fill={i === 0 ? tone(72) : INK.muted}
              fontSize="12"
              fontWeight="700"
              to={g.p}
              suffix="%"
              delay={d + 0.1}
              duration={0.9}
            />
          </g>
        );
      })}

      {reasons.map((r, i) => {
        const y = 96 + i * 68;
        const d = 0.4 + i * 0.2;
        return (
          <g key={r.title}>
            <Card
              x={244}
              y={y}
              w={530}
              h={58}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <IconBadge
              icon={r.icon}
              x={274}
              y={y + 29}
              size={36}
              color={r.color}
              delay={d + 0.12}
              ripple={false}
            />
            <FadeText
              x="300"
              y={y + 24}
              fill={r.color}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {r.title}
            </FadeText>
            <FadeText
              x="300"
              y={y + 44}
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.2}
            >
              {r.desc}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.8}
      >
        {en
          ? "Impressive ≠ General Intelligence"
          : "Impresionante ≠ Inteligencia General"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. The ANI spectrum: everything sits under one bracket ───────────── */

function SpectrumSlide() {
  const { en, tone } = useDeck();
  const gid = `ani-${useId().replace(/:/g, "")}`;
  const items: { icon: LucideIcon; label: string; level: string }[] = en
    ? [
        { icon: MailX, label: "Spam Filter", level: "Simple rules" },
        { icon: Search, label: "Google Search", level: "Pattern matching" },
        { icon: ScanFace, label: "Face ID", level: "Deep Learning" },
        { icon: Gamepad2, label: "AlphaGo", level: "Reinforcement" },
        { icon: MessageSquare, label: "GPT-4", level: "Foundation Model" },
      ]
    : [
        { icon: MailX, label: "Filtro Spam", level: "Reglas simples" },
        { icon: Search, label: "Google Search", level: "Patrones" },
        { icon: ScanFace, label: "Face ID", level: "Deep Learning" },
        { icon: Gamepad2, label: "AlphaGo", level: "Refuerzo" },
        { icon: MessageSquare, label: "GPT-4", level: "Foundation Model" },
      ];
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={tone(30)} />
          <stop offset="100%" stopColor={tone(62)} />
        </linearGradient>
      </defs>
      <SlideTitle
        sub={
          en
            ? "From simple rules to powerful models — all still ANI"
            : "De reglas simples a modelos poderosos — todo sigue siendo ANI"
        }
      >
        {en ? "The ANI Spectrum" : "El Espectro de ANI"}
      </SlideTitle>
      <FadeText x="100" y="108" fill={INK.muted} fontSize="12.5" delay={0.2}>
        Simple
      </FadeText>
      <FadeText
        x="700"
        y="108"
        textAnchor="end"
        fill={tone(66)}
        fontSize="12.5"
        fontWeight="700"
        delay={0.2}
      >
        {en ? "Complex" : "Complejo"}
      </FadeText>
      <rect
        x="100"
        y="118"
        width="600"
        height="16"
        rx="8"
        fill={INK.panelHi}
        stroke={tone(25)}
      />
      <GrowBar
        x={100}
        y={118}
        w={600}
        h={16}
        r={8}
        fill={`url(#${gid})`}
        delay={0.3}
        duration={1.6}
      />
      {items.map((it, i) => {
        const x = 140 + i * 130;
        const d = 0.5 + i * 0.3;
        return (
          <g key={it.label}>
            <m.circle
              cx={x}
              cy={126}
              r="7"
              fill={tone(70)}
              stroke={INK.bg}
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: d,
              }}
            />
            <DrawLine
              x1={x}
              y1={136}
              x2={x}
              y2={164}
              stroke={INK.dim}
              strokeDasharray="3 3"
              delay={d + 0.1}
              duration={0.3}
            />
            <m.g
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 15,
                delay: d + 0.2,
              }}
            >
              <rect
                x={x - 62}
                y={166}
                width="124"
                height="100"
                rx="12"
                fill={tone(8)}
                stroke={tone(30)}
              />
              <it.icon
                x={x - 13}
                y={180}
                width={26}
                height={26}
                color={tone(55 + i * 5)}
              />
              <text
                x={x}
                y={230}
                textAnchor="middle"
                fill={tone(74)}
                fontSize="13"
                fontWeight="800"
              >
                {it.label}
              </text>
              <text
                x={x}
                y={250}
                textAnchor="middle"
                fill={INK.muted}
                fontSize="11.5"
              >
                {it.level}
              </text>
            </m.g>
          </g>
        );
      })}
      {/* One bracket over all of them: they're all ANI */}
      <DrawPath
        d="M78,280 L78,292 L722,292 L722,280"
        fill="none"
        stroke={tone(55)}
        strokeWidth="2.5"
        delay={2.1}
        duration={0.9}
      />
      <DrawLine
        x1={400}
        y1={292}
        x2={400}
        y2={302}
        stroke={tone(55)}
        strokeWidth="2.5"
        delay={2.6}
        duration={0.2}
      />
      <m.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 12, delay: 2.8 }}
      >
        <rect
          x="366"
          y="302"
          width="68"
          height="26"
          rx="13"
          fill={tone(16)}
          stroke={tone(55)}
        />
        <text
          x="400"
          y="320"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="14"
          fontWeight="900"
        >
          ANI
        </text>
      </m.g>

      <Card
        x={70}
        y={348}
        w={660}
        h={78}
        r={14}
        delay={3}
        stroke={tone(40)}
        fill={tone(7)}
      >
        <Sparkles x={300} y={360} width={18} height={18} color={tone(66)} />
        <text
          x="410"
          y="375"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14.5"
          fontWeight="800"
        >
          {en ? "Key insight:" : "Punto clave:"}
        </text>
        <text
          x="400"
          y="404"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "GPT-4 is incredibly capable, but it's still ANI — just very advanced ANI"
            : "GPT-4 es increíblemente capaz, pero sigue siendo ANI — solo ANI muy avanzada"}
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
                  icon: Target,
                  text: "ANI = AI designed for ONE specific task",
                  color: c,
                },
                {
                  icon: Globe,
                  text: "ALL AI that exists today is Narrow AI",
                  color: c,
                },
                {
                  icon: Trophy,
                  text: "ANI can surpass humans — but only in its domain",
                  color: "hsl(45,85%,60%)",
                },
                {
                  icon: Unlink,
                  text: "Cannot transfer knowledge between tasks",
                  color: RED,
                },
                {
                  icon: MessageSquare,
                  text: "Even ChatGPT is ANI (advanced, but still narrow)",
                  color: "hsl(200,65%,62%)",
                },
                {
                  icon: Telescope,
                  text: "AGI and ASI remain theoretical — no timeline",
                  color: "hsl(280,60%,68%)",
                },
              ]
            : [
                {
                  icon: Target,
                  text: "ANI = IA diseñada para UNA tarea específica",
                  color: c,
                },
                {
                  icon: Globe,
                  text: "TODA la IA que existe hoy es Estrecha",
                  color: c,
                },
                {
                  icon: Trophy,
                  text: "ANI puede superar humanos — pero solo en su dominio",
                  color: "hsl(45,85%,60%)",
                },
                {
                  icon: Unlink,
                  text: "No puede transferir conocimiento entre tareas",
                  color: RED,
                },
                {
                  icon: MessageSquare,
                  text: "Incluso ChatGPT es ANI (avanzada, pero estrecha)",
                  color: "hsl(200,65%,62%)",
                },
                {
                  icon: Telescope,
                  text: "AGI y ASI siguen siendo teóricas — sin fecha",
                  color: "hsl(280,60%,68%)",
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
