import { m } from "motion/react";
import {
  Activity,
  Ban,
  Bot,
  Brain,
  Building2,
  Code2,
  Copyright,
  EyeOff,
  Gavel,
  Hash,
  Inbox,
  Layers,
  Lock,
  MessageCircle,
  Pill,
  Ruler,
  Scale,
  ScrollText,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Swords,
  User,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";

export function LearnGuardrails() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Guardrails" : "Guardrails (Barandillas)"}
      subtitle={
        en
          ? "Systems that filter dangerous content"
          : "Sistemas que filtran contenido peligroso"
      }
      hue={0}
      sat={70}
      slides={[
        WhatSlide,
        TypesSlide,
        FilterSlide,
        ToolsSlide,
        ErrorsSlide,
        LayersSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. Input → guard → LLM → guard; a bad message bounces ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const red = tone(60);
  const nodes: { x: number; icon: LucideIcon; label: string; color: string }[] =
    [
      {
        x: 130,
        icon: User,
        label: en ? "User Input" : "Input Usuario",
        color: GREEN,
      },
      {
        x: 300,
        icon: Shield,
        label: en ? "Input Guard" : "Guard Input",
        color: red,
      },
      { x: 470, icon: Bot, label: "LLM", color: BLUE },
      {
        x: 640,
        icon: Shield,
        label: en ? "Output Guard" : "Guard Output",
        color: red,
      },
    ];
  return (
    <g>
      <SlideTitle>
        {en ? "What Are Guardrails?" : "¿Qué son los Guardrails?"}
      </SlideTitle>
      {nodes.map((n, i) => {
        const d = 0.2 + i * 0.25;
        return (
          <g key={n.label}>
            <Card
              x={n.x - 62}
              y={86}
              w={124}
              h={82}
              r={14}
              delay={d}
              stroke={n.color}
            />
            <IconBadge
              icon={n.icon}
              x={n.x}
              y={116}
              size={36}
              color={n.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x={n.x}
              y="156"
              textAnchor="middle"
              fill={INK.text}
              fontSize="12.5"
              fontWeight="700"
              delay={d + 0.15}
            >
              {n.label}
            </FadeText>
            {i < 3 && (
              <FlowDots
                path={`M${n.x + 64},127 L${n.x + 106},127`}
                count={2}
                dur={0.9}
                r={3.5}
                color={GREEN}
                delay={d + 0.5}
              />
            )}
          </g>
        );
      })}
      {/* A harmful message runs into the input guard and is blocked */}
      {!reduced && (
        <m.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [0, 60, 60, 60] }}
          transition={{
            duration: 3,
            times: [0, 0.35, 0.7, 1],
            repeat: Infinity,
            delay: 1.6,
          }}
        >
          <circle cx="178" cy="190" r="7" fill={red} />
          <Ban x={226} y={180} width={20} height={20} color={red} />
        </m.g>
      )}
      <ConceptList
        x={110}
        y={226}
        dy={48}
        delay={1.2}
        fontSize={14}
        items={[
          {
            icon: Search,
            text: en
              ? "Detect: violence, hate, personal info, etc."
              : "Detectan: violencia, odio, info personal, etc.",
            color: GOLD,
          },
          {
            icon: Ban,
            text: en
              ? "Block the message if violations found"
              : "Bloquean el mensaje si hay violaciones",
            color: red,
          },
          {
            icon: Settings,
            text: en
              ? "Work OUTSIDE the main model"
              : "Funcionan FUERA del modelo principal",
            color: BLUE,
          },
          {
            icon: Zap,
            text: en
              ? "They add a little latency (ms to seconds)"
              : "Añaden poca latencia (ms a segundos)",
            color: ORANGE,
          },
          {
            icon: Building2,
            text: en
              ? "Companies customize them per their policies"
              : "Empresas los personalizan según sus políticas",
            color: GREEN,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Types of guardrails, with a latency race ───────────── */

function TypesSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const rows: {
    type: string;
    desc: string;
    speed: string;
    icon: LucideIcon;
    t: number;
  }[] = [
    {
      type: en ? "Rule-based" : "Basados en reglas",
      desc: en
        ? "Regex, blacklists, keywords"
        : "Regex, listas negras, keywords",
      speed: en ? "Ultra fast" : "Ultra rápido",
      icon: Ruler,
      t: 0.25,
    },
    {
      type: en ? "ML Classifiers" : "Clasificadores ML",
      desc: en
        ? "Models trained to detect toxicity"
        : "Modelos entrenados para detectar toxicidad",
      speed: "~50ms",
      icon: Brain,
      t: 0.6,
    },
    {
      type: en ? "LLM-as-Judge" : "LLM como Juez",
      desc: en
        ? "Another LLM evaluates if content is safe"
        : "Otro LLM evalúa si el contenido es seguro",
      speed: "~500ms",
      icon: Gavel,
      t: 2.6,
    },
    {
      type: en ? "Embedding-based" : "Basados en embeddings",
      desc: en
        ? "Semantic similarity with prohibited content"
        : "Similitud semántica con contenido prohibido",
      speed: "~100ms",
      icon: Hash,
      t: 0.9,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Types of Guardrails" : "Tipos de Guardrails"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 84 + i * 86;
        const d = 0.2 + i * 0.25;
        const cy = y + 34;
        return (
          <g key={r.type}>
            <Card
              x={40}
              y={y}
              w={720}
              h={68}
              r={14}
              delay={d}
              stroke={tone(25)}
            />
            <IconBadge
              icon={r.icon}
              x={74}
              y={cy}
              size={36}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="106"
              y={y + 28}
              fill={c}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.type}
            </FadeText>
            <FadeText
              x="106"
              y={y + 50}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            {/* Latency track: the dot crosses faster or slower */}
            {/* Track ends at 640 (dot reaches 646): clear of the right-aligned label, which starts at ~658 for "Ultra rápido" */}
            <rect
              x="540"
              y={cy - 3}
              width="100"
              height="6"
              rx="3"
              fill={INK.panelHi}
            />
            <m.circle
              cx={540}
              cy={cy}
              r="6"
              fill={c}
              initial={{ x: 0 }}
              animate={reduced ? { x: 100 } : { x: [0, 100, 100] }}
              transition={
                reduced
                  ? { delay: d }
                  : {
                      duration: r.t + 0.8,
                      times: [0, r.t / (r.t + 0.8), 1],
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: d + 0.5,
                    }
              }
            />
            <FadeText
              x="744"
              y={cy + 5}
              textAnchor="end"
              fill={INK.muted}
              fontSize="12"
              fontWeight="700"
              delay={d + 0.2}
            >
              {r.speed}
            </FadeText>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 2. What gets filtered: a scanner stamps each row ───────────── */

function FilterSlide() {
  const { en, tone, reduced } = useDeck();
  const red = tone(60);
  const rows: { icon: LucideIcon; text: string }[] = [
    {
      icon: Swords,
      text: en ? "Violent or weapons content" : "Contenido violento o de armas",
    },
    {
      icon: Pill,
      text: en
        ? "Dangerous medical/legal advice"
        : "Consejos médicos/legales peligrosos",
    },
    {
      icon: Lock,
      text: en
        ? "Personal info (SSN, credit cards)"
        : "Información personal (SSN, tarjetas)",
    },
    {
      icon: Code2,
      text: en
        ? "Malware or exploit generation"
        : "Generación de malware o exploits",
    },
    {
      icon: Copyright,
      text: en
        ? "Copyright and protected content"
        : "Copyright y contenido protegido",
    },
    {
      icon: EyeOff,
      text: en
        ? "Unsolicited adult content"
        : "Contenido para adultos no solicitado",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What Do They Filter?" : "¿Qué filtran?"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 58;
        const d = 0.2 + i * 0.15;
        return (
          <g key={r.text}>
            <Card
              x={100}
              y={y}
              w={600}
              h={46}
              r={10}
              delay={d}
              stroke="hsl(0,45%,24%)"
              fill="hsl(0,40%,6%)"
            />
            <IconBadge
              icon={r.icon}
              x={134}
              y={y + 23}
              size={30}
              color={red}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="164"
              y={y + 28}
              fill={INK.text}
              fontSize="14.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            {/* Blocked stamp appears as the scanner passes */}
            <m.g
              initial={{ opacity: 0, scale: 1.25 }}
              animate={
                reduced
                  ? { opacity: 1, scale: 1 }
                  : // Hidden until the scanner reaches this row; a 1.25x stamp (30px) still fits the 46px card
                    { opacity: [0, 0, 1, 1, 0], scale: [1.25, 1.25, 1, 1, 1] }
              }
              transition={
                reduced
                  ? { delay: 1.4 }
                  : {
                      duration: 4,
                      times: [0, 0.05 + i * 0.1, 0.1 + i * 0.1, 0.9, 1],
                      repeat: Infinity,
                      delay: 1.4,
                    }
              }
              style={{ transformOrigin: "50% 50%" }}
            >
              <Ban x={654} y={y + 11} width={24} height={24} color={red} />
            </m.g>
          </g>
        );
      })}
      {!reduced && (
        <m.rect
          x={100}
          width="600"
          height="4"
          rx="2"
          fill={red}
          opacity={0.5}
          initial={{ y: 80 }}
          animate={{ y: [80, 418, 418] }}
          transition={{
            duration: 4,
            times: [0, 0.65, 1],
            repeat: Infinity,
            ease: "linear",
            delay: 1.4,
          }}
        />
      )}
    </g>
  );
}

/* ───────────── 3. Popular tools ───────────── */

function ToolsSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows = [
    {
      name: "NeMo Guardrails",
      company: "NVIDIA",
      desc: en
        ? "Complete framework, open source"
        : "Framework completo, open source",
    },
    {
      name: "Guardrails AI",
      company: "Guardrails AI",
      desc: en
        ? "Output validation with Pydantic"
        : "Validación de output con Pydantic",
    },
    {
      name: "Lakera Guard",
      company: "Lakera",
      desc: en
        ? "Protection against prompt injection"
        : "Protección contra prompt injection",
    },
    {
      name: "Azure AI Content Safety",
      company: "Microsoft",
      desc: en
        ? "Cloud service for content filtering"
        : "Servicio cloud para filtrar contenido",
    },
    {
      name: "Llama Guard",
      company: "Meta",
      desc: en
        ? "Open source model for safety classification"
        : "Modelo open source para clasificar seguridad",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Popular Tools" : "Herramientas Populares"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        return (
          <g key={r.name}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={tone(25)}
            />
            <Pulse scale={1.12} duration={2} delay={d + i * 0.3}>
              <ShieldCheck x={58} y={y + 15} width={26} height={26} color={c} />
            </Pulse>
            <FadeText
              x="98"
              y={y + 25}
              fill={INK.text}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.name}
            </FadeText>
            <FadeText
              x="98"
              y={y + 44}
              fill={INK.muted}
              fontSize="12"
              delay={d + 0.15}
            >
              {r.company}
            </FadeText>
            <FadeText
              x="330"
              y={y + 33}
              fill={INK.body}
              fontSize="13"
              delay={d + 0.2}
            >
              {r.desc}
            </FadeText>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 4. False positives vs false negatives: a moving threshold ───────────── */

function ErrorsSlide() {
  const { en, tone, reduced } = useDeck();
  const red = tone(60);
  // Legit content (top row) and harmful content (bottom row) along a risk axis
  const legit = [160, 220, 280, 340, 400, 470];
  const harmful = [360, 430, 500, 560, 610, 660];
  const ths = [340, 480, 630]; // strict → balanced → lax
  const blocked = (x: number) => ths.map((t) => x > t);
  const times = [0, 0.3, 0.36, 0.63, 0.69, 0.96, 1];
  const seq = <T,>(a: T, b: T, c: T) => [a, a, b, b, c, c, a];
  return (
    <g>
      <SlideTitle>
        {en
          ? "False Positives vs False Negatives"
          : "Falsos Positivos vs Falsos Negativos"}
      </SlideTitle>
      <Card
        x={110}
        y={78}
        w={580}
        h={128}
        r={14}
        delay={0.1}
        stroke={INK.stroke}
      />
      <MessageCircle x={118} y={105} width={18} height={18} color={GREEN} />
      <line
        x1="146"
        y1="114"
        x2="670"
        y2="114"
        stroke={INK.dim}
        strokeDasharray="3 5"
      />
      <Swords x={118} y={161} width={18} height={18} color={red} />
      <line
        x1="146"
        y1="170"
        x2="670"
        y2="170"
        stroke={INK.dim}
        strokeDasharray="3 5"
      />
      {legit.map((x, k) => {
        const b = blocked(x);
        return (
          <m.circle
            key={`l${k}`}
            cx={x}
            cy={114}
            r="9"
            stroke={GREEN}
            strokeWidth="2"
            initial={{ fill: GREEN, opacity: 0 }}
            animate={
              reduced
                ? { opacity: 1, fill: b[1] ? red : GREEN }
                : {
                    opacity: 1,
                    fill: seq(
                      b[0] ? red : GREEN,
                      b[1] ? red : GREEN,
                      b[2] ? red : GREEN,
                    ),
                  }
            }
            transition={
              reduced
                ? { delay: 0.3 }
                : {
                    opacity: { delay: 0.3 + k * 0.05 },
                    fill: { duration: 7.5, times, repeat: Infinity, delay: 1 },
                  }
            }
          />
        );
      })}
      {harmful.map((x, k) => {
        const b = blocked(x);
        return (
          <m.rect
            key={`h${k}`}
            x={x - 8}
            y={162}
            width="16"
            height="16"
            rx="3"
            stroke={red}
            strokeWidth="2"
            initial={{ fill: red, opacity: 0 }}
            animate={
              reduced
                ? { opacity: 1, fill: b[1] ? red : GREEN }
                : {
                    opacity: 1,
                    fill: seq(
                      b[0] ? red : GREEN,
                      b[1] ? red : GREEN,
                      b[2] ? red : GREEN,
                    ),
                  }
            }
            transition={
              reduced
                ? { delay: 0.4 }
                : {
                    opacity: { delay: 0.4 + k * 0.05 },
                    fill: { duration: 7.5, times, repeat: Infinity, delay: 1 },
                  }
            }
          />
        );
      })}
      <m.g
        initial={{ x: ths[1] - 400 }}
        animate={
          reduced
            ? { x: ths[1] - 400 }
            : { x: seq(ths[0] - 400, ths[1] - 400, ths[2] - 400) }
        }
        transition={{ duration: 7.5, times, repeat: Infinity, delay: 1 }}
      >
        <line
          x1="400"
          y1="92"
          x2="400"
          y2="194"
          stroke={GOLD}
          strokeWidth="2.5"
        />
        <Scale x={390} y={82} width={20} height={20} color={GOLD} />
      </m.g>
      <ConceptList
        x={110}
        y={244}
        dy={46}
        delay={0.8}
        fontSize={14}
        items={[
          {
            icon: Ban,
            text: en
              ? "False positive: blocks legitimate content"
              : "Falso positivo: bloquea contenido legítimo",
            color: red,
          },
          {
            icon: Inbox,
            text: en
              ? "False negative: lets dangerous content through"
              : "Falso negativo: deja pasar contenido peligroso",
            color: ORANGE,
          },
          {
            icon: Scale,
            text: en
              ? "Balance: too strict = bad UX, too lax = risk"
              : "Balance: muy estricto = mala UX, muy laxo = riesgo",
            color: GOLD,
          },
          {
            icon: Wrench,
            text: en
              ? "Each company calibrates per their risk tolerance"
              : "Cada empresa calibra según su tolerancia al riesgo",
            color: BLUE,
          },
          {
            icon: Activity,
            text: en
              ? "Lowering the threshold cuts false positives but raises risk"
              : "Bajar el umbral reduce falsos positivos, pero sube el riesgo",
            color: GREEN,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Layered defense: attacks get stopped at different depths ───────────── */

function LayersSlide() {
  const { en, reduced } = useDeck();
  const layers = [
    {
      label: "System Prompt",
      desc: en
        ? "First line: safety instructions"
        : "Primera línea: instrucciones de seguridad",
      color: "hsl(45,80%,55%)",
    },
    {
      label: en ? "Input Guardrails" : "Guardrails de Input",
      desc: en
        ? "Filter dangerous prompts before LLM"
        : "Filtrar prompts peligrosos antes del LLM",
      color: "hsl(30,75%,58%)",
    },
    {
      label: en ? "RLHF Alignment" : "Alineación RLHF",
      desc: en
        ? "The model itself rejects requests"
        : "El modelo mismo rechaza requests",
      color: "hsl(15,75%,58%)",
    },
    {
      label: en ? "Output Guardrails" : "Guardrails de Output",
      desc: en
        ? "Review response before showing"
        : "Revisar la respuesta antes de mostrar",
      color: "hsl(0,70%,60%)",
    },
    {
      label: en ? "Monitoring" : "Monitoreo",
      desc: en ? "Real-time logs and alerts" : "Logs y alertas en tiempo real",
      color: "hsl(350,75%,62%)",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Layered Defense" : "Defensa en Capas"}</SlideTitle>
      {layers.map((l, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.22;
        const cy = y + 28;
        return (
          <g key={l.label}>
            <Card
              x={40}
              y={y}
              w={560}
              h={56}
              r={12}
              delay={d}
              stroke={l.color}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <circle
                cx="72"
                cy={cy}
                r="15"
                fill={l.color}
                fillOpacity="0.2"
                stroke={l.color}
              />
              <text
                x="72"
                y={cy + 5}
                textAnchor="middle"
                fill={l.color}
                fontSize="13.5"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <FadeText
              x="102"
              y={y + 24}
              fill={INK.text}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.15}
            >
              {l.label}
            </FadeText>
            <FadeText
              x="102"
              y={y + 44}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {l.desc}
            </FadeText>
            {/* The wall on the right */}
            <m.rect
              x={630}
              y={cy - 6}
              width="110"
              height="12"
              rx="6"
              fill={l.color}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: d + 0.3 }}
              style={{ transformOrigin: "50% 50%" }}
            />
          </g>
        );
      })}
      <Layers x={673} y={436} width={24} height={24} color={INK.muted} />
      {/* Five attacks fall; each is stopped by a different layer */}
      {!reduced &&
        [0, 1, 2, 3, 4].map((k) => {
          const stopY = 108 + k * 70 - 14;
          return (
            <m.circle
              key={k}
              cx={645 + k * 20}
              cy={66}
              r="6"
              fill="hsl(0,85%,65%)"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [0, stopY - 66, stopY - 66, stopY - 66],
              }}
              transition={{
                duration: 3.2,
                times: [0, 0.45, 0.7, 0.85],
                repeat: Infinity,
                delay: 1.6 + k * 0.5,
                ease: "easeIn",
              }}
            />
          );
        })}
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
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
        fill={tone(6, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={[
          {
            icon: Shield,
            text: en
              ? "Parallel systems that filter content"
              : "Sistemas paralelos que filtran contenido",
            color: c,
          },
          {
            icon: Inbox,
            text: en
              ? "Review model input and output"
              : "Revisan input y output del modelo",
            color: BLUE,
          },
          {
            icon: Ban,
            text: en
              ? "Block policy violations"
              : "Bloquean violaciones de políticas",
            color: c,
          },
          {
            icon: Scale,
            text: en
              ? "Balance: security vs user experience"
              : "Balance: seguridad vs experiencia de usuario",
            color: GOLD,
          },
          {
            icon: Layers,
            text: en
              ? "Layered defense: 5 levels of protection"
              : "Defensa en capas: 5 niveles de protección",
            color: ORANGE,
          },
          {
            icon: ScrollText,
            text: en
              ? "NeMo, Lakera, Llama Guard are popular options"
              : "NeMo, Lakera, Llama Guard son opciones populares",
            color: GREEN,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
