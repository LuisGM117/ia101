import { m } from "motion/react";
import {
  Bot,
  Brain,
  Cloud,
  Coins,
  Cpu,
  FileText,
  Gem,
  GitBranch,
  Hammer,
  RefreshCw,
  Shuffle,
  Tag,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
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

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,60%)";
const PURPLE = "hsl(270,60%,66%)";

export function LearnAgenteRouter() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Router Agent" : "Agente Enrutador (Router)"}
      subtitle={en ? "AI that decides which specialist to send your question to" : "Una IA que decide a qué especialista enviar tu pregunta"}
      hue={25}
      sat={80}
      slides={[WhatSlide, VersusSlide, ClassifySlide, CostSlide, MultiLevelSlide, RealSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. Questions enter the router and leave for the right model ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const targets = [
    { x: 160, label: "Simple", model: en ? "Small model" : "Modelo pequeño", color: GREEN, s: 0.75 },
    { x: 400, label: en ? "Medium" : "Media", model: en ? "Mid-size model" : "Modelo mediano", color: GOLD, s: 0.95 },
    { x: 640, label: en ? "Complex" : "Compleja", model: en ? "Large model" : "Modelo grande", color: RED, s: 1.15 },
  ];
  const ty = 290;
  // Each question takes a different route: simple → complex → medium, in a loop.
  const order = [0, 2, 1];
  return (
    <g>
      <SlideTitle>{en ? "What is a Router?" : "¿Qué es un Router?"}</SlideTitle>
      {targets.map((t, i) => (
        <DrawPath key={t.x} d={`M400,180 C400,230 ${t.x},230 ${t.x},${ty - 4}`} stroke={tone(30)} strokeWidth="1.8" strokeDasharray="5 4" delay={0.6 + i * 0.2} duration={0.6} />
      ))}
      <Card x={300} y={110} w={200} h={70} r={14} delay={0.2} stroke={tone(50)} fill={tone(12)} glow>
        <Shuffle x={320} y={128} width={22} height={22} color={c} />
        <text x="352" y="144" fill={tone(74)} fontSize="15" fontWeight="800">
          Router
        </text>
        <text x="400" y="168" textAnchor="middle" fill={INK.muted} fontSize="11">
          {en ? "Fast, cheap model" : "Modelo rápido y barato"}
        </text>
      </Card>
      {targets.map((t, i) => (
        <g key={t.label}>
          <Card x={t.x - 85} y={ty} w={170} h={72} r={12} delay={0.8 + i * 0.25} stroke={t.color} />
          <IconBadge icon={Cpu} x={t.x - 52} y={ty + 36} size={26 + t.s * 14} color={t.color} delay={1 + i * 0.25} ripple={false} />
          <FadeText x={t.x - 24} y={ty + 32} fill={t.color} fontSize="13" fontWeight="800" delay={1.05 + i * 0.25}>
            {t.label}
          </FadeText>
          <FadeText x={t.x - 24} y={ty + 51} fill={INK.muted} fontSize="11" delay={1.1 + i * 0.25}>
            {t.model}
          </FadeText>
        </g>
      ))}
      {!reduced &&
        order.map((ti, k) => {
          const t = targets[ti];
          return (
            <m.circle
              key={k}
              r="7"
              fill={t.color}
              initial={{ cx: 400, cy: 70, opacity: 0 }}
              animate={{ cx: [400, 400, 400, 400, t.x, t.x], cy: [70, 98, 110, 184, 236, ty - 6], opacity: [0, 1, 0, 0, 1, 0] }}
              transition={{ duration: 2.2, times: [0, 0.2, 0.28, 0.45, 0.75, 1], repeat: Infinity, repeatDelay: 4.4, delay: 1.8 + k * 2.2, ease: "easeInOut" }}
            />
          );
        })}
      <FadeText x="400" y="420" textAnchor="middle" fill={c} fontSize="15" fontWeight="700" delay={1.8}>
        {en ? "Each question goes to the optimal model" : "Cada pregunta va al modelo óptimo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Simple vs complex: speed and cost race ───────────── */

function VersusSlide() {
  const { en, reduced } = useDeck();
  const sides = [
    {
      x: 60,
      title: en ? "Simple question" : "Pregunta simple",
      q: en ? '"What is 2+2?"' : '"¿Cuánto es 2+2?"',
      model: en ? "Small model (fast, cheap)" : "Modelo pequeño (rápido, barato)",
      meta: en ? "Fraction of a cent | <1s" : "Fracción de centavo | <1s",
      color: GREEN,
      fill: "hsl(140,25%,7%)",
      dur: 0.8,
    },
    {
      x: 420,
      title: en ? "Complex question" : "Pregunta compleja",
      q: en ? '"Write a complex legal analysis"' : '"Escribe un análisis legal complejo"',
      model: en ? "Large model (powerful)" : "Modelo grande (potente)",
      meta: en ? "Cents | seconds" : "Centavos | segundos",
      color: RED,
      fill: "hsl(0,25%,7%)",
      dur: 3.2,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Simple vs Complex" : "Simple vs Complejo"}</SlideTitle>
      {sides.map((s, i) => {
        const cx = s.x + 160;
        const d = 0.2 + i * 0.4;
        return (
          <g key={s.x}>
            <Card x={s.x} y={86} w={320} h={190} r={14} delay={d} stroke={s.color} fill={s.fill} />
            <FadeText x={cx} y="116" textAnchor="middle" fill={s.color} fontSize="15" fontWeight="800" delay={d + 0.1}>
              {s.title}
            </FadeText>
            <Typewriter x={cx} y={148} textAnchor="middle" fill={INK.text} fontSize="13" text={s.q} delay={d + 0.4} />
            <FadeText x={cx} y="180" textAnchor="middle" fill={s.color} fontSize="12.5" delay={d + 1.2}>
              → {s.model}
            </FadeText>
            <FadeText x={cx} y="204" textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={d + 1.3}>
              {s.meta}
            </FadeText>
            {/* Response time track */}
            <rect x={s.x + 40} y={234} width={240} height={8} rx={4} fill={INK.panelHi} />
            <m.rect
              x={s.x + 40}
              y={234}
              height={8}
              rx={4}
              fill={s.color}
              initial={{ width: 0 }}
              animate={reduced ? { width: 240 } : { width: [0, 240, 240] }}
              transition={reduced ? { delay: d + 1.4 } : { duration: s.dur + 1.2, times: [0, s.dur / (s.dur + 1.2), 1], repeat: Infinity, delay: d + 1.4, ease: "linear" }}
            />
            <FadeText x={s.x + 40} y="260" fill={INK.dim} fontSize="10.5" delay={d + 1.4}>
              {en ? "response time" : "tiempo de respuesta"}
            </FadeText>
          </g>
        );
      })}
      <ConceptList
        x={150}
        y={330}
        dy={54}
        delay={2.2}
        fontSize={15}
        items={[
          { icon: Coins, text: en ? "Up to 80% cost savings" : "Hasta 80% de ahorro en costos", color: GOLD },
          { icon: Zap, text: en ? "Simple questions are answered faster" : "Preguntas simples se responden más rápido", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 2. Classification logic: queries get a tag ───────────── */

function ClassifySlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const tags = [
    { text: "simple", color: GREEN },
    { text: en ? "medium" : "medio", color: GOLD },
    { text: en ? "complex" : "complejo", color: RED },
    { text: en ? "specialized" : "especializado", color: PURPLE },
  ];
  const n = tags.length;
  const cycle = 8;
  return (
    <g>
      <SlideTitle>{en ? "Classification Logic" : "Lógica de Clasificación"}</SlideTitle>
      <ConceptList
        x={66}
        y={112}
        dy={58}
        delay={0.3}
        fontSize={13.5}
        items={[
          { icon: FileText, text: en ? "Router analyzes: complexity, domain, urgency" : "El router analiza: complejidad, dominio, urgencia", color: c },
          { icon: Tag, text: en ? "Classifies: simple, medium, complex, specialized" : "Clasifica: simple, medio, complejo, especializado", color: GOLD },
          { icon: Brain, text: en ? "Uses a small, cheap model as classifier" : "Usa un modelo pequeño y barato como clasificador", color: BLUE },
          { icon: Zap, text: en ? "Classifying is fast compared to the answer" : "Clasificar es rápido comparado con la respuesta", color: GREEN },
          { icon: Target, text: en ? "Key: measure how often the router gets it right" : "Clave: medir qué tan bien acierta el router", color: PURPLE },
          { icon: RefreshCw, text: en ? "Fallback: if fails, sends to most capable model" : "Fallback: si falla, envía al modelo más capaz", color: c },
        ]}
      />
      {/* A classifier stamps a tag on each incoming query */}
      <Card x={560} y={90} w={200} h={340} r={16} delay={0.6} stroke={tone(30)} />
      {!reduced &&
        tags.map((_, k) => (
          <m.g
            key={k}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, 70, 70, 70] }}
            transition={{ duration: cycle / n, times: [0, 0.4, 0.8, 1], repeat: Infinity, repeatDelay: cycle - cycle / n, delay: 1.2 + (k * cycle) / n }}
          >
            <FileText x={646} y={104} width={28} height={28} color={INK.body} />
          </m.g>
        ))}
      <IconBadge icon={Brain} x={660} y={230} size={56} color={c} delay={0.9} />
      <FadeText x="660" y="280" textAnchor="middle" fill={INK.muted} fontSize="11" delay={1}>
        {en ? "classifier" : "clasificador"}
      </FadeText>
      {tags.map((t, k) => (
        <m.g
          key={t.text}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={reduced ? { opacity: 1, scale: 1, y: k * 30 - 20 } : { opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 1] }}
          transition={reduced ? { delay: 1 + k * 0.1 } : { duration: cycle / n, times: [0, 0.2, 0.85, 1], repeat: Infinity, repeatDelay: cycle - cycle / n, delay: 1.2 + (k * cycle) / n + 0.6 }}
          style={{ transformOrigin: "50% 50%" }}
        >
          <rect x={600} y={330} width={120} height={30} rx={15} fill={INK.panelHi} stroke={t.color} strokeWidth="1.5" />
          <text x="660" y="350" textAnchor="middle" fill={t.color} fontSize="13" fontWeight="800">
            {t.text}
          </text>
        </m.g>
      ))}
    </g>
  );
}

/* ───────────── 3. Cost comparison ───────────── */

function CostSlide() {
  const { en } = useDeck();
  const bars = [
    { label: en ? "No router" : "Sin router", cost: 100, w: 500, color: RED },
    { label: en ? "With Router" : "Con Router", cost: 20, w: 100, color: GREEN },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Cost Comparison" : "Comparativa de Costos"}</SlideTitle>
      {bars.map((b, i) => {
        const y = 150 + i * 120;
        const d = 0.3 + i * 0.5;
        return (
          <g key={b.label}>
            <FadeText x="140" y={y + 23} textAnchor="end" fill={INK.text} fontSize="14" fontWeight="700" delay={d}>
              {b.label}
            </FadeText>
            <GrowBar x={150} y={y} w={b.w} h={36} r={8} fill={b.color} delay={d + 0.1} duration={1.3} />
            <CountUp x={166 + b.w} y={y + 24} fill={INK.text} fontSize="17" fontWeight="800" to={b.cost} prefix="$" suffix={en ? "/month" : "/mes"} delay={d + 0.1} duration={1.3} />
            {/* Coins dropping in proportion to the cost */}
            {Array.from({ length: b.cost / 20 }).map((_, k) => (
              <Reveal key={k} delay={d + 1.2 + k * 0.12} from="down" spring>
                <Coins x={160 + k * 30} y={y + 46} width={20} height={20} color={GOLD} />
              </Reveal>
            ))}
          </g>
        );
      })}
      <Reveal delay={2} from="scale" spring>
        <Pulse scale={1.06} duration={2}>
          <rect x="190" y="398" width="420" height="44" rx="22" fill="hsl(140,40%,10%)" stroke={GREEN} />
          <TrendingUp x={210} y={409} width={22} height={22} color={GREEN} />
          <text x="420" y="426" textAnchor="middle" fill={GREEN} fontSize="15" fontWeight="800">
            80% {en ? "savings (illustrative example)" : "ahorro (ejemplo ilustrativo)"}
          </text>
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 4. Multi-level routing: a decision chain ───────────── */

function MultiLevelSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const levels = [
    { q: en ? "Needs tools?" : "¿Necesita herramientas?", out: en ? "Agent with tools" : "Agente con tools", color: GREEN },
    { q: en ? "Creative or analytical?" : "¿Creativo o analítico?", out: en ? "Appropriate model" : "Modelo apropiado", color: GOLD },
    { q: en ? "What language?" : "¿Qué idioma?", out: en ? "Specialized model" : "Modelo especializado", color: PURPLE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Multi-level Routing" : "Routing Multi-nivel"}</SlideTitle>
      {levels.map((l, i) => {
        const x = 40 + i * 250;
        const d = 0.2 + i * 0.35;
        return (
          <g key={l.q}>
            <Card x={x} y={80} w={220} h={70} r={12} delay={d} stroke={tone(40)} fill={tone(8)}>
              <text x={x + 16} y={104} fill={c} fontSize="11" fontWeight="800">
                {en ? `LEVEL ${i + 1}` : `NIVEL ${i + 1}`}
              </text>
              <text x={x + 16} y={130} fill={INK.text} fontSize="13.5" fontWeight="700">
                {l.q}
              </text>
            </Card>
            {i < 2 && <FlowDots path={`M${x + 222},115 L${x + 248},115`} count={1} dur={0.8} r={3} color={c} delay={d + 0.6} />}
            <DrawPath d={`M${x + 110},150 L${x + 110},190`} stroke={l.color} strokeWidth="2" delay={d + 0.4} duration={0.4} />
            <Reveal delay={d + 0.6} from="down">
              <rect x={x + 11} y={192} width={198} height={34} rx={17} fill={INK.panelHi} stroke={l.color} />
              <text x={x + 110} y={214} textAnchor="middle" fill={l.color} fontSize="12.5" fontWeight="700">
                → {l.out}
              </text>
            </Reveal>
          </g>
        );
      })}
      <ConceptList
        x={130}
        y={290}
        dy={56}
        delay={1.4}
        fontSize={14.5}
        items={[
          { icon: GitBranch, text: en ? "Decision tree: each level refines the selection" : "Árbol de decisión: cada nivel refina la selección", color: c },
          { icon: TrendingUp, text: en ? "Scalable: adding new specialists is trivial" : "Escalable: añadir nuevos especialistas es trivial", color: GREEN },
          { icon: Cloud, text: en ? "Production: OpenRouter, Martian, Not Diamond" : "Producción: OpenRouter, Martian, Not Diamond", color: BLUE },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Real implementations ───────────── */

function RealSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows: { icon: LucideIcon; name: string; desc: string }[] = [
    { icon: Bot, name: "ChatGPT (GPT-5, 2025)", desc: en ? "a router decides whether to reason" : "un router decide si razonar" },
    { icon: Cloud, name: "AWS Bedrock", desc: en ? "intelligent routing between models" : "routing inteligente entre modelos" },
    { icon: Shuffle, name: "Martian", desc: en ? "optimizes cost/quality in real-time" : "optimiza costo/calidad en tiempo real" },
    { icon: Gem, name: "Not Diamond", desc: en ? "ML to choose best model per query" : "ML para elegir el mejor modelo por query" },
    { icon: Hammer, name: "Custom", desc: en ? "build your own router with LangChain/LlamaIndex" : "tu propio router con LangChain/LlamaIndex" },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Real Implementations" : "Implementaciones Reales"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 72;
        const d = 0.2 + i * 0.2;
        return (
          <g key={r.name}>
            <Card x={50} y={y} w={700} h={58} r={12} delay={d} stroke={tone(25)} />
            <IconBadge icon={r.icon} x={84} y={y + 29} size={34} color={c} delay={d + 0.1} ripple={false} />
            <FadeText x="116" y={y + 34} fill={INK.text} fontSize="14" fontWeight="800" delay={d + 0.1}>
              {r.name}
            </FadeText>
            <FadeText x="330" y={y + 34} fill={INK.body} fontSize="13.5" delay={d + 0.2}>
              {r.desc}
            </FadeText>
          </g>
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
      <Card x={60} y={74} w={680} h={350} r={20} delay={0.1} fill={tone(6, 0.85)} />
      <ConceptList
        x={108}
        y={124}
        dy={60}
        delay={0.4}
        fontSize={15}
        items={[
          { icon: Shuffle, text: en ? "AI that classifies and routes requests" : "IA que clasifica y enruta peticiones", color: c },
          { icon: Coins, text: en ? "Reduces costs by up to 80%" : "Reduce costos hasta 80%", color: GOLD },
          { icon: Zap, text: en ? "Sends to optimal model by complexity" : "Envía al modelo óptimo según complejidad", color: GREEN },
          { icon: GitBranch, text: en ? "Multi-level routing for refined decisions" : "Routing multi-nivel para decisiones refinadas", color: PURPLE },
          { icon: TrendingUp, text: en ? "Essential for AI in production" : "Esencial para IA en producción", color: BLUE },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
