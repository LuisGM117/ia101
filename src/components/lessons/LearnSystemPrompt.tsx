import { m } from "motion/react";
import {
  AlertTriangle,
  ArrowLeftRight,
  Braces,
  CheckCircle2,
  CircleHelp,
  ClipboardList,
  Cloud,
  Code2,
  Drama,
  EyeOff,
  FileText,
  KeyRound,
  Link2,
  Lock,
  MessageSquare,
  RefreshCw,
  ScrollText,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  Sparkles,
  XCircle,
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
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const RED = "hsl(0,62%,60%)";
const BLUE = "hsl(200,65%,62%)";
const PURPLE = "hsl(270,60%,68%)";

export function LearnSystemPrompt() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="System Prompt"
      subtitle={
        en
          ? "The invisible preconfigured rules"
          : "Las reglas invisibles preconfiguradas"
      }
      hue={45}
      sat={90}
      slides={[
        WhatSlide,
        ExamplesSlide,
        AnatomySlide,
        PrioritySlide,
        MistakesSlide,
        AdvancedSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. The hidden SYSTEM card, typed out behind a veil ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  return (
    <g>
      <SlideTitle>
        {en ? "What is a System Prompt?" : "¿Qué es un System Prompt?"}
      </SlideTitle>
      <Card
        x={100}
        y={86}
        w={600}
        h={136}
        r={14}
        delay={0.1}
        stroke={tone(38)}
        fill={tone(5)}
      />
      <m.rect
        x={100}
        y={86}
        width="600"
        height="136"
        rx="14"
        fill="none"
        stroke={c}
        strokeWidth="1.5"
        strokeDasharray="6 6"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.6 } : { opacity: [0.15, 0.8, 0.15] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
      />
      <ClipboardList x={354} y={102} width={18} height={18} color={c} />
      <FadeText
        x="412"
        y="116"
        textAnchor="middle"
        fill={c}
        fontSize="13"
        fontWeight="900"
        letterSpacing="1"
        delay={0.2}
      >
        SYSTEM
      </FadeText>
      <Typewriter
        x="400"
        y="150"
        textAnchor="middle"
        fill={INK.text}
        fontSize="14"
        fontStyle="italic"
        delay={0.5}
        speed={30}
        text={
          en
            ? '"You are a helpful AI assistant. Be concise.'
            : '"Eres un asistente de IA útil. Sé conciso.'
        }
      />
      <Typewriter
        x="400"
        y="174"
        textAnchor="middle"
        fill={INK.text}
        fontSize="14"
        fontStyle="italic"
        delay={1.9}
        speed={30}
        text={
          en
            ? 'Do not provide medical diagnoses."'
            : 'No des diagnósticos médicos."'
        }
      />
      <Reveal from="up" delay={2.8}>
        <EyeOff x={262} y={194} width={16} height={16} color={INK.muted} />
        <text
          x="410"
          y="206"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "User normally does NOT see this"
            : "El usuario normalmente NO ve esto"}
        </text>
      </Reveal>
      <ConceptList
        x={110}
        y={268}
        dy={48}
        delay={2.8}
        fontSize={14.5}
        items={[
          {
            icon: Drama,
            text: en
              ? "Defines personality, rules, limitations"
              : "Define personalidad, reglas, limitaciones",
            color: PURPLE,
          },
          {
            icon: Settings,
            text: en
              ? "Runs before any user message"
              : "Se ejecuta antes de cualquier mensaje del usuario",
            color: c,
          },
          {
            icon: KeyRound,
            text: en
              ? "Fundamental for any AI application"
              : "Fundamental para cualquier aplicación con IA",
            color: GREEN,
          },
          {
            icon: FileText,
            text: en
              ? "Can include examples of desired output"
              : "Puede incluir ejemplos del output deseado",
            color: BLUE,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Real examples ───────────── */

function ExamplesSlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
  const rows: {
    app: string;
    prompt: string;
    icon: LucideIcon;
    color: string;
  }[] = [
    {
      app: "ChatGPT",
      prompt: en
        ? '"You are a helpful assistant made by OpenAI..."'
        : '"Eres un asistente útil de OpenAI..."',
      icon: MessageSquare,
      color: GREEN,
    },
    {
      app: "Perplexity",
      prompt: en
        ? '"Cite sources, be concise, use search..."'
        : '"Cita fuentes, sé conciso, usa búsqueda..."',
      icon: Search,
      color: BLUE,
    },
    {
      app: "Copilot",
      prompt: en
        ? '"Generate code, don\'t explain unless asked..."'
        : '"Genera código, no expliques a menos que pidan..."',
      icon: Code2,
      color: c,
    },
    {
      app: "Claude",
      prompt: en
        ? '"Be helpful, harmless, and honest..."'
        : '"Sé útil, inofensivo y honesto..."',
      icon: Sparkles,
      color: PURPLE,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Real Examples" : "Ejemplos Reales"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 82 + i * 82;
        const d = 0.2 + i * 0.5;
        return (
          <g key={r.app}>
            <Card
              x={60}
              y={y}
              w={680}
              h={66}
              r={14}
              delay={d}
              stroke={tone(22)}
            />
            <IconBadge
              icon={r.icon}
              x={96}
              y={y + 33}
              size={36}
              color={r.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="130"
              y={y + 28}
              fill={r.color}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.app}
            </FadeText>
            <Typewriter
              x="130"
              y={y + 50}
              fill={INK.body}
              fontSize="13"
              fontStyle="italic"
              delay={d + 0.3}
              speed={45}
              text={r.prompt}
            />
          </g>
        );
      })}
      <Reveal from="up" delay={2.4}>
        <Shield x={186} y={437} width={20} height={20} color={RED} />
        <text x="412" y="452" textAnchor="middle" fill={INK.body} fontSize="14">
          {en
            ? 'All include: "Do not generate harmful content"'
            : 'Todos incluyen: "No generes contenido dañino"'}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. Anatomy: each part slots into the prompt document ───────────── */

function AnatomySlide() {
  const { en } = useDeck();
  const rows = [
    {
      section: en ? "Role" : "Rol",
      text: en
        ? '"You are a B2B marketing expert"'
        : '"Eres un experto en marketing B2B"',
      color: "hsl(200,65%,62%)",
    },
    {
      section: en ? "Rules" : "Reglas",
      text: en
        ? '"Respond in 3 paragraphs max"'
        : '"Responde en 3 párrafos máximo"',
      color: GREEN,
    },
    {
      section: en ? "Tone" : "Tono",
      text: en
        ? '"Be professional but friendly"'
        : '"Sé profesional pero amigable"',
      color: "hsl(45,85%,58%)",
    },
    {
      section: en ? "Limits" : "Límites",
      text: en
        ? "\"Don't make up data, say you don't know\""
        : '"No inventes datos, di que no sabes"',
      color: RED,
    },
    {
      section: en ? "Format" : "Formato",
      text: en
        ? '"Use bullet points and examples"'
        : '"Usa bullet points y ejemplos"',
      color: PURPLE,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "Anatomy of a Good System Prompt"
          : "Anatomía de un Buen System Prompt"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 68;
        const d = 0.2 + i * 0.35;
        return (
          <g key={r.section}>
            <Card
              x={40}
              y={y}
              w={520}
              h={54}
              r={12}
              delay={d}
              stroke={r.color}
            />
            <rect
              x="54"
              y={y + 15}
              width="86"
              height="24"
              rx="7"
              fill={r.color}
              fillOpacity="0.2"
              stroke={r.color}
            />
            <FadeText
              x="97"
              y={y + 32}
              textAnchor="middle"
              fill={r.color}
              fontSize="12.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.section}
            </FadeText>
            <FadeText
              x="154"
              y={y + 32}
              fill={INK.text}
              fontSize="13"
              fontStyle="italic"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            {/* The piece flies into the document */}
            <m.rect
              x={604}
              y={124 + i * 52}
              width="112"
              height="38"
              rx="6"
              fill={r.color}
              fillOpacity="0.25"
              stroke={r.color}
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 16,
                delay: d + 0.4,
              }}
            />
            <m.rect
              x={616}
              y={137 + i * 52}
              height="7"
              rx="3.5"
              fill={r.color}
              initial={{ width: 0 }}
              animate={{ width: 70 - (i % 2) * 20 }}
              transition={{ delay: d + 0.8, duration: 0.4 }}
            />
          </g>
        );
      })}
      <Card
        x={590}
        y={80}
        w={140}
        h={318}
        r={12}
        delay={0.1}
        stroke={INK.stroke}
        fill="none"
      />
      <ScrollText x={648} y={92} width={24} height={24} color={INK.muted} />
    </g>
  );
}

/* ───────────── 3. Priority order + a jailbreak attempt bouncing off ───────────── */

function PrioritySlide() {
  const { en, reduced } = useDeck();
  const layers = [
    {
      label: "System Prompt",
      priority: en ? "Highest priority" : "Mayor prioridad",
      color: RED,
      y: 96,
      h: 3,
    },
    {
      label: en ? "Conversation History" : "Historial de Conversación",
      priority: en ? "Context" : "Contexto",
      color: "hsl(45,85%,58%)",
      y: 186,
      h: 2,
    },
    {
      label: en ? "User Message" : "Mensaje del Usuario",
      priority: en ? "Current request" : "Request actual",
      color: GREEN,
      y: 276,
      h: 1,
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How the model processes instructions"
            : "Cómo el modelo procesa las instrucciones"
        }
      >
        {en ? "Priority Order" : "Orden de Prioridad"}
      </SlideTitle>
      {layers.map((l, i) => {
        const d = 0.2 + i * 0.35;
        return (
          <g key={l.label}>
            <m.g
              initial={{ x: 0 }}
              animate={
                i === 0 && !reduced ? { x: [0, 0, -4, 4, -2, 0, 0] } : { x: 0 }
              }
              transition={{
                duration: 3,
                times: [0, 0.55, 0.6, 0.65, 0.7, 0.75, 1],
                repeat: Infinity,
                delay: 2,
              }}
            >
              <Card
                x={200}
                y={l.y}
                w={400}
                h={64}
                r={14}
                delay={d}
                stroke={l.color}
                glow={i === 0}
              />
              <FadeText
                x="400"
                y={l.y + 29}
                textAnchor="middle"
                fill={INK.text}
                fontSize="15.5"
                fontWeight="800"
                delay={d + 0.1}
              >
                {l.label}
              </FadeText>
              <FadeText
                x="400"
                y={l.y + 50}
                textAnchor="middle"
                fill={l.color}
                fontSize="12.5"
                fontWeight="700"
                delay={d + 0.15}
              >
                {l.priority}
              </FadeText>
            </m.g>
            {/* Priority gauge to the left */}
            {[0, 1, 2].map((k) => (
              <m.rect
                key={k}
                x={150}
                y={l.y + 46 - k * 18}
                width="24"
                height="14"
                rx="3"
                fill={k < l.h ? l.color : INK.panelHi}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: d + 0.3 + k * 0.1 }}
                style={{ transformOrigin: "50% 100%" }}
              />
            ))}
            {i < 2 && (
              <FlowDots
                path={`M400,${l.y + 66} L400,${l.y + 88}`}
                count={2}
                dur={0.8}
                r={3}
                color={l.color}
                delay={d + 0.4}
              />
            )}
          </g>
        );
      })}
      {/* A jailbreak dot climbs from the user message and bounces off the system prompt */}
      {!reduced && (
        <m.circle
          cx={630}
          cy={308}
          r="7"
          fill={RED}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 1, 0], y: [0, -90, -170, -140, -120] }}
          transition={{
            duration: 3,
            times: [0, 0.25, 0.55, 0.7, 1],
            repeat: Infinity,
            delay: 2,
          }}
        />
      )}
      <Reveal from="scale" delay={2}>
        <ShieldAlert x={620} y={104} width={24} height={24} color={RED} />
      </Reveal>
      <FadeText
        x="400"
        y="400"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13.5"
        delay={1.6}
      >
        {en
          ? "System prompt can be overridden by clever user prompts (jailbreaks)"
          : "El system prompt puede ser anulado por prompts inteligentes (jailbreaks)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Common mistakes, each with a tiny symptom ───────────── */

function MistakesSlide() {
  const { en, tone, reduced } = useDeck();
  const rows: { text: string; icon: LucideIcon; ok?: boolean }[] = [
    {
      text: en
        ? "Too vague: 'Be helpful' (doesn't say how)"
        : "Demasiado vago: 'Sé útil' (no dice cómo)",
      icon: Cloud,
    },
    {
      text: en
        ? "Too long: model loses info from the middle"
        : "Demasiado largo: el modelo pierde info del medio",
      icon: ScrollText,
    },
    {
      text: en
        ? "Contradictory: 'Be concise. Give detailed explanations.'"
        : "Contradictorio: 'Sé conciso. Da explicaciones detalladas.'",
      icon: ArrowLeftRight,
    },
    {
      text: en
        ? "No examples: model doesn't know expected format"
        : "Sin ejemplos: el modelo no sabe el formato esperado",
      icon: CircleHelp,
    },
    {
      text: en
        ? "Relying only on system prompt for security"
        : "Confiar solo en el system prompt para seguridad",
      icon: ShieldAlert,
    },
    {
      text: en
        ? "Tip: iterate, test, and constantly refine"
        : "Tip: iterar, probar, y refinar constantemente",
      icon: RefreshCw,
      ok: true,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Common Mistakes" : "Errores Comunes"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 58;
        const d = 0.2 + i * 0.18;
        const col = r.ok ? GREEN : RED;
        return (
          <g key={r.text}>
            <Card
              x={40}
              y={y}
              w={720}
              h={46}
              r={10}
              delay={d}
              stroke={r.ok ? "hsl(140,40%,26%)" : "hsl(0,40%,26%)"}
              fill={r.ok ? "hsl(140,30%,6%)" : "hsl(0,30%,6%)"}
            />
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 12,
                delay: d + 0.1,
              }}
              style={{ transformOrigin: "50% 50%" }}
            >
              {r.ok ? (
                <CheckCircle2
                  x={56}
                  y={y + 12}
                  width={22}
                  height={22}
                  color={col}
                />
              ) : (
                <XCircle x={56} y={y + 12} width={22} height={22} color={col} />
              )}
            </m.g>
            <FadeText
              x="92"
              y={y + 28}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={
                reduced
                  ? { opacity: 1 }
                  : r.ok
                    ? { opacity: 1, rotate: 360 }
                    : { opacity: [0.4, 1, 0.4] }
              }
              transition={
                reduced
                  ? { delay: d }
                  : r.ok
                    ? {
                        opacity: { delay: d },
                        rotate: {
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                        },
                      }
                    : { duration: 2, repeat: Infinity, delay: d + 0.4 }
              }
              style={{ transformOrigin: "50% 50%" }}
            >
              <r.icon
                x={716}
                y={y + 11}
                width={24}
                height={24}
                color={r.ok ? GREEN : tone(60)}
              />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Advanced techniques ───────────── */

function AdvancedSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(60);
  const rows: { icon: LucideIcon; label: string; desc: string }[] = [
    {
      icon: ClipboardList,
      label: en ? "Few-shot examples" : "Ejemplos few-shot",
      desc: en
        ? "Include 2-3 input→output examples"
        : "Incluir 2-3 ejemplos input→output",
    },
    {
      icon: Drama,
      label: "Persona",
      desc: en
        ? "Define detailed personality"
        : "Definir personalidad detallada",
    },
    {
      icon: FileText,
      label: en ? "Output schema" : "Esquema de output",
      desc: en
        ? "Specify JSON, markdown, exact format"
        : "Especificar JSON, markdown, formato exacto",
    },
    {
      icon: Lock,
      label: "Guardrails",
      desc: en
        ? "Include explicit safety rules"
        : "Incluir reglas de seguridad explícitas",
    },
    {
      icon: Link2,
      label: en ? "Chain prompts" : "Cadena de prompts",
      desc: en
        ? "Use system prompt that calls other prompts"
        : "Usar system prompt que llama a otros prompts",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Advanced Techniques" : "Técnicas Avanzadas"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 70;
        const d = 0.2 + i * 0.2;
        const cy = y + 28;
        return (
          <g key={r.label}>
            <Card
              x={40}
              y={y}
              w={720}
              h={56}
              r={12}
              delay={d}
              stroke={tone(25)}
            />
            <IconBadge
              icon={r.icon}
              x={72}
              y={cy}
              size={32}
              color={c}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="102"
              y={y + 24}
              fill={c}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.label}
            </FadeText>
            <FadeText
              x="102"
              y={y + 45}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.desc}
            </FadeText>
            <m.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d + 0.4 }}
            >
              {i === 0 &&
                [0, 1, 2].map((k) => (
                  <g key={k}>
                    <rect
                      x={616}
                      y={cy - 16 + k * 11}
                      width="34"
                      height="7"
                      rx="3.5"
                      fill={INK.dim}
                    />
                    <FlowDots
                      path={`M654,${cy - 12 + k * 11} L680,${cy - 12 + k * 11}`}
                      count={1}
                      dur={1}
                      r={2}
                      color={c}
                      delay={d + 0.5 + k * 0.3}
                    />
                    <rect
                      x={686}
                      y={cy - 16 + k * 11}
                      width="40"
                      height="7"
                      rx="3.5"
                      fill={c}
                    />
                  </g>
                ))}
              {i === 1 && (
                <Pulse scale={1.15} duration={1.6} delay={d + 0.4}>
                  <Drama
                    x={674}
                    y={cy - 13}
                    width={26}
                    height={26}
                    color={PURPLE}
                  />
                </Pulse>
              )}
              {i === 2 && (
                <g>
                  <Braces
                    x={640}
                    y={cy - 12}
                    width={24}
                    height={24}
                    color={c}
                  />
                  <m.rect
                    x={670}
                    y={cy - 4}
                    height="8"
                    rx="4"
                    fill={GREEN}
                    initial={{ width: 0 }}
                    animate={reduced ? { width: 50 } : { width: [0, 50, 50] }}
                    transition={
                      reduced
                        ? { delay: d }
                        : {
                            duration: 2.4,
                            times: [0, 0.5, 1],
                            repeat: Infinity,
                            delay: d + 0.5,
                          }
                    }
                  />
                </g>
              )}
              {i === 3 && (
                <Pulse scale={1.12} duration={1.6} delay={d + 0.4}>
                  <Lock
                    x={674}
                    y={cy - 13}
                    width={26}
                    height={26}
                    color={RED}
                  />
                </Pulse>
              )}
              {i === 4 && (
                <g>
                  {[0, 1, 2].map((k) => (
                    <rect
                      key={k}
                      x={624 + k * 40}
                      y={cy - 9}
                      width="24"
                      height="18"
                      rx="4"
                      fill={INK.panelHi}
                      stroke={c}
                    />
                  ))}
                  <FlowDots
                    path={`M648,${cy} L664,${cy} M688,${cy} L704,${cy}`}
                    count={2}
                    dur={1.2}
                    r={2.5}
                    color={c}
                    delay={d + 0.5}
                  />
                </g>
              )}
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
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
        fill={tone(5, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={[
          {
            icon: ClipboardList,
            text: en
              ? "Hidden instructions that control the AI"
              : "Instrucciones ocultas que controlan la IA",
            color: c,
          },
          {
            icon: Drama,
            text: en
              ? "Defines role, rules, tone, format, limits"
              : "Define rol, reglas, tono, formato, límites",
            color: PURPLE,
          },
          {
            icon: Settings,
            text: en
              ? "Runs before the user's message"
              : "Se ejecuta antes del mensaje del usuario",
            color: BLUE,
          },
          {
            icon: FileText,
            text: en
              ? "Including few-shot examples improves results"
              : "Incluir ejemplos few-shot mejora el resultado",
            color: GREEN,
          },
          {
            icon: AlertTriangle,
            text: en
              ? "Don't rely only on system prompt for security"
              : "No confiar solo en el system prompt para seguridad",
            color: RED,
          },
          {
            icon: KeyRound,
            text: en
              ? "Fundamental for any AI application"
              : "Fundamental para cualquier aplicación con IA",
            color: c,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
