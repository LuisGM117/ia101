import { m } from "motion/react";
import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  CalendarClock,
  CheckCircle2,
  Clock,
  Coins,
  FileText,
  GitBranch,
  Languages,
  ListOrdered,
  Lock,
  MessageCircleQuestion,
  MessageSquare,
  Microscope,
  PenLine,
  Puzzle,
  RefreshCw,
  Search,
  Sparkles,
  Target,
  Timer,
  XCircle,
  type LucideIcon,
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
  IconCardGrid,
  INK,
  LessonDeck,
  NumberedSteps,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";
const RED = "hsl(0,65%,60%)";

export function LearnNavegacionWeb() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Recursive Web Navigation" : "Navegación Web Recursiva"}
      subtitle={en ? "Deep Research: AI investigates the internet on its own" : "Deep Research: la IA investiga internet por su cuenta"}
      hue={280}
      sat={60}
      slides={[WhatSlide, StepsSlide, CompareSlide, StrategySlide, ProductsSlide, LimitsSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. The research loop: search → read → find gaps → search again ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cx = 400;
  const cy = 215;
  const R = 95;
  const loop = `M${cx},${cy - R} A${R},${R} 0 1,1 ${cx - 0.1},${cy - R}`;
  const stations: { x: number; y: number; icon: LucideIcon; label: string; lx: number; ly: number; anchor: "start" | "end"; color: string }[] = [
    { x: cx, y: cy - R, icon: Search, label: en ? "Search Google" : "Buscar en Google", lx: cx + 34, ly: cy - R - 8, anchor: "start", color: BLUE },
    { x: cx + R, y: cy, icon: BookOpen, label: en ? "Read articles" : "Leer artículos", lx: cx + R + 34, ly: cy + 5, anchor: "start", color: GREEN },
    { x: cx, y: cy + R, icon: Puzzle, label: en ? "Find gaps" : "Detectar vacíos", lx: cx + 34, ly: cy + R + 17, anchor: "start", color: GOLD },
    { x: cx - R, y: cy, icon: RefreshCw, label: en ? "New search" : "Nueva búsqueda", lx: cx - R - 34, ly: cy + 5, anchor: "end", color: c },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What is Deep Research?" : "¿Qué es Deep Research?"}</SlideTitle>
      <m.circle
        cx={cx}
        cy={cy}
        r={R}
        fill="none"
        stroke={tone(34)}
        strokeWidth="2"
        strokeDasharray="8 6"
        initial={{ opacity: 0, rotate: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={{ opacity: { duration: 0.6, delay: 0.2 }, rotate: { duration: 30, repeat: Infinity, ease: "linear" } }}
        style={{ transformOrigin: "50% 50%" }}
      />
      <FlowDots path={loop} count={3} dur={6} r={5} color={tone(70)} delay={1.4} />
      <FadeText x={cx} y={cy - 8} textAnchor="middle" fill={tone(72)} fontSize="16" fontWeight="800" delay={0.4}>
        {en ? "Recursive" : "Recursivo"}
      </FadeText>
      <FadeText x={cx} y={cy + 12} textAnchor="middle" fill={INK.muted} fontSize="10" delay={0.5}>
        {en ? "Search → Read →" : "Buscar → Leer →"}
      </FadeText>
      <FadeText x={cx} y={cy + 26} textAnchor="middle" fill={INK.muted} fontSize="10" delay={0.55}>
        {en ? "New search" : "Nueva búsqueda"}
      </FadeText>
      {stations.map((s, i) => (
        <g key={s.label}>
          <IconBadge icon={s.icon} x={s.x} y={s.y} size={40} color={s.color} delay={0.5 + i * 0.25} ripple={false} />
          <FadeText x={s.lx} y={s.ly} textAnchor={s.anchor} fill={INK.text} fontSize="13" fontWeight="700" delay={0.7 + i * 0.25}>
            {s.label}
          </FadeText>
        </g>
      ))}
      <ConceptList
        x={200}
        y={388}
        dy={48}
        delay={1.6}
        items={[
          { icon: Clock, text: en ? "Can take minutes (vs seconds of normal chat)" : "Puede tomar minutos (vs segundos de chat normal)", color: GOLD },
          { icon: BookOpen, text: en ? "Compiles all information into a report" : "Compila toda la información en un informe", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Step by step, while the report fills in ───────────── */

function StepsSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const widths = [130, 110, 124, 96, 130, 118, 0, 104, 126, 90];
  const gap = 6;
  return (
    <g>
      <SlideTitle>{en ? "Step by Step" : "Paso a Paso"}</SlideTitle>
      <NumberedSteps
        x={30}
        y={86}
        w={520}
        dy={72}
        fontSize={12}
        items={[
          { icon: MessageCircleQuestion, text: en ? "'Research the EV market in Latam'" : "'Investiga el mercado de EVs en Latam'" },
          { icon: Search, text: en ? "Searches: 'electric vehicles Latin America 2024'" : "Busca: 'electric vehicles Latin America 2024'" },
          { icon: BookOpen, text: en ? "Reads 5 articles, extracts key data" : "Lee 5 artículos, extrae datos clave" },
          { icon: Puzzle, text: en ? "Detects gaps: 'missing Brazil info' → new search" : "Detecta gaps: 'falta info de Brasil' → nueva búsqueda" },
          { icon: BarChart3, text: en ? "Repeats until report is complete" : "Repite hasta tener un informe completo" },
        ]}
      />
      {/* The report being written */}
      <Card x={580} y={86} w={180} h={340} r={14} delay={0.4} stroke={tone(36)} fill={INK.panel}>
        <FileText x={596} y={100} width={20} height={20} color={c} />
        <text x="624" y="115" fill={INK.text} fontSize="12.5" fontWeight="800">
          {en ? "Report" : "Informe"}
        </text>
      </Card>
      {widths.map((w, k) => {
        const y = 140 + k * 26;
        const d = 1 + k * 0.22;
        if (k === gap) {
          return (
            <g key={k}>
              <Reveal delay={d}>
                <rect x={598} y={y} width={130} height={10} rx={3} fill="none" stroke={RED} strokeDasharray="3 3" />
                <text x={736} y={y + 9} fill={RED} fontSize="10" fontWeight="700">
                  ?
                </text>
              </Reveal>
              <GrowBar x={598} y={y} w={130} h={10} r={3} fill={GREEN} delay={d + 1.8} duration={0.8} />
              <FadeText x={598} y={y + 24} fill={GREEN} fontSize="10" delay={d + 2.4}>
                {en ? "Brazil ✓" : "Brasil ✓"}
              </FadeText>
            </g>
          );
        }
        return <GrowBar key={k} x={598} y={y + (k > gap ? 14 : 0)} w={w} h={8} r={3} fill={k % 4 === 0 ? tone(40) : INK.stroke} delay={d} duration={0.5} />;
      })}
    </g>
  );
}

/* ───────────── 2. Chat vs Deep Research table ───────────── */

function CompareSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const rows = [
    { dim: en ? "Speed" : "Velocidad", chat: en ? "Seconds" : "Segundos", deep: "5-30 min" },
    { dim: en ? "Sources" : "Fuentes", chat: en ? "Internal knowledge" : "Conocimiento interno", deep: en ? "Dozens of web pages" : "Decenas de páginas web" },
    { dim: en ? "Length" : "Extensión", chat: en ? "~500 words" : "~500 palabras", deep: en ? "5,000+ words" : "5,000+ palabras" },
    { dim: en ? "Citations" : "Citas", chat: "", deep: en ? "with URLs" : "con URLs" },
    { dim: en ? "Cost" : "Costo", chat: en ? "Low" : "Bajo", deep: en ? "Much higher" : "Mucho mayor" },
  ];
  return (
    <g>
      <SlideTitle>Chat vs Deep Research</SlideTitle>
      <Reveal delay={0.2}>
        <MessageSquare x={318} y={78} width={18} height={18} color={INK.muted} />
        <text x="344" y="92" fill={INK.muted} fontSize="13.5" fontWeight="700">
          Chat
        </text>
        <Microscope x={520} y={78} width={18} height={18} color={c} />
        <text x="546" y="92" fill={c} fontSize="13.5" fontWeight="700">
          Deep Research
        </text>
      </Reveal>
      {rows.map((r, i) => {
        const y = 110 + i * 66;
        const d = 0.3 + i * 0.2;
        return (
          <g key={r.dim}>
            <FadeText x="140" y={y + 22} fill={tone(70)} fontSize="13.5" fontWeight="700" delay={d}>
              {r.dim}
            </FadeText>
            <Card x={260} y={y} w={200} h={34} r={8} delay={d} stroke={INK.stroke} />
            <Card x={490} y={y} w={200} h={34} r={8} delay={d + 0.1} stroke={tone(30)} fill={tone(8)} />
            {i === 3 ? (
              <g>
                <Reveal delay={d + 0.3} from="scale" spring>
                  <XCircle x={350} y={y + 7} width={20} height={20} color={RED} />
                </Reveal>
                <Reveal delay={d + 0.4} from="scale" spring>
                  <CheckCircle2 x={548} y={y + 7} width={20} height={20} color={GREEN} />
                  <text x="574" y={y + 22} fill={tone(74)} fontSize="12.5">
                    {r.deep}
                  </text>
                </Reveal>
              </g>
            ) : (
              <g>
                <FadeText x="360" y={y + 22} textAnchor="middle" fill={INK.body} fontSize="12.5" delay={d + 0.3}>
                  {r.chat}
                </FadeText>
                <FadeText x="590" y={y + 22} textAnchor="middle" fill={tone(74)} fontSize="12.5" delay={d + 0.4}>
                  {r.deep}
                </FadeText>
              </g>
            )}
          </g>
        );
      })}
      {!reduced && (
        <m.rect
          x={486}
          y={106}
          width={208}
          height={42}
          rx={10}
          fill="none"
          stroke={c}
          strokeWidth="2"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, 0, 66, 66, 132, 132, 198, 198, 264, 264], opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1.6, ease: "easeInOut" }}
        />
      )}
      <FadeText x="400" y="460" textAnchor="middle" fill={INK.muted} fontSize="13" delay={1.6}>
        {en ? "Chat for quick answers; Deep Research for in-depth investigation" : "Chat para respuestas rápidas; Deep Research para investigar a fondo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Search strategy: a tree that branches, backtracks and converges ───────────── */

function StrategySlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const root = { x: 640, y: 100 };
  const lvl1 = [
    { x: 560, y: 180 },
    { x: 640, y: 180 },
    { x: 720, y: 180 },
  ];
  const leaves = [
    { x: 530, y: 260, from: 0 },
    { x: 590, y: 260, from: 0 },
    { x: 720, y: 260, from: 2 },
  ];
  const report = { x: 640, y: 360 };
  return (
    <g>
      <SlideTitle>{en ? "Search Strategy" : "Estrategia de Búsqueda"}</SlideTitle>
      <ConceptList
        x={60}
        y={110}
        dy={58}
        delay={0.3}
        fontSize={13.5}
        items={[
          { icon: GitBranch, text: en ? "Search tree: each branch explores a subtopic" : "Árbol de búsqueda: cada rama explora un subtema", color: c },
          { icon: ListOrdered, text: en ? "Prioritization: most relevant topics first" : "Priorización: temas más relevantes primero", color: BLUE },
          { icon: RefreshCw, text: en ? "Backtracking: go back if a branch isn't useful" : "Backtracking: volver si una rama no es útil", color: RED },
          { icon: Timer, text: en ? "Time budget: limit search depth" : "Budget de tiempo: limitar profundidad de búsqueda", color: GOLD },
          { icon: Target, text: en ? "Convergence: stop when there's enough info" : "Convergencia: detenerse cuando hay suficiente info", color: GREEN },
          { icon: PenLine, text: en ? "Synthesis: combine everything into coherent narrative" : "Síntesis: combinar todo en narrativa coherente", color: ORANGE },
        ]}
      />
      {lvl1.map((n, i) => (
        <DrawLine key={i} x1={root.x} y1={root.y} x2={n.x} y2={n.y} stroke={i === 1 ? RED : tone(40)} strokeWidth="2" strokeDasharray={i === 1 ? "4 4" : undefined} delay={0.6 + i * 0.15} duration={0.4} />
      ))}
      {leaves.map((l, i) => (
        <DrawLine key={i} x1={lvl1[l.from].x} y1={lvl1[l.from].y} x2={l.x} y2={l.y} stroke={tone(40)} strokeWidth="2" delay={1.3 + i * 0.15} duration={0.4} />
      ))}
      {leaves.map((l, i) => (
        <g key={i}>
          <DrawPath d={`M${l.x},${l.y} Q${l.x},${report.y - 30} ${report.x},${report.y}`} stroke={GREEN} strokeWidth="1.8" delay={2.4 + i * 0.1} duration={0.6} />
          <FlowDots path={`M${l.x},${l.y} Q${l.x},${report.y - 30} ${report.x},${report.y}`} count={1} dur={1.4} r={3} color={GREEN} delay={3 + i * 0.2} />
        </g>
      ))}
      <IconBadge icon={Search} x={root.x} y={root.y} size={36} color={c} delay={0.4} ripple={false} />
      {lvl1.map((n, i) => (
        <Reveal key={i} delay={0.9 + i * 0.15} from="scale" spring>
          <circle cx={n.x} cy={n.y} r="12" fill={INK.panelHi} stroke={i === 1 ? RED : c} strokeWidth="2" />
        </Reveal>
      ))}
      <Reveal delay={1.8} from="scale" spring>
        <XCircle x={630} y={170} width={20} height={20} color={RED} />
      </Reveal>
      {leaves.map((l, i) => (
        <Reveal key={i} delay={1.6 + i * 0.15} from="scale" spring>
          <circle cx={l.x} cy={l.y} r="10" fill={INK.panelHi} stroke={GREEN} strokeWidth="2" />
        </Reveal>
      ))}
      <IconBadge icon={FileText} x={report.x} y={report.y} size={44} color={GREEN} delay={2.8} />
      <FadeText x={report.x} y={report.y + 42} textAnchor="middle" fill={GREEN} fontSize="12" fontWeight="700" delay={3}>
        {en ? "Report" : "Informe"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Products using it ───────────── */

function ProductsSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const rows: { icon: LucideIcon; name: string; desc: string }[] = [
    { icon: Sparkles, name: "Gemini Deep Research", desc: en ? "Google. Researches with Google's entire index" : "Google. Investiga con todo el índice de Google" },
    { icon: Bot, name: "ChatGPT Deep Research", desc: en ? "OpenAI. Browses web and synthesizes reports" : "OpenAI. Navega web y sintetiza informes" },
    { icon: Search, name: "Perplexity Pro", desc: en ? "Deep search with real-time citations" : "Búsqueda profunda con citas en tiempo real" },
    { icon: Brain, name: "Claude Research", desc: en ? "Anthropic. Research with long reasoning" : "Anthropic. Investigación con razonamiento largo" },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Products Using It" : "Productos que lo Usan"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 90 + i * 88;
        const cy = y + 32;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.name}>
            <Card x={60} y={y} w={680} h={64} r={12} delay={d} stroke={tone(25)} />
            <Pulse scale={1.1} duration={2.2} delay={i * 0.4}>
              <r.icon x={82} y={cy - 13} width={26} height={26} color={c} />
            </Pulse>
            <FadeText x="126" y={cy - 3} fill={tone(74)} fontSize="14.5" fontWeight="800" delay={d + 0.1}>
              {r.name}
            </FadeText>
            <FadeText x="126" y={cy + 17} fill={INK.body} fontSize="12.5" delay={d + 0.15}>
              {r.desc}
            </FadeText>
            {/* Pages being read, one after another */}
            {[0, 1, 2].map((k) => (
              <m.g
                key={k}
                initial={{ opacity: 0.35 }}
                animate={reduced ? { opacity: 0.8 } : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: d + 0.6 + k * 0.5 + i * 0.2 }}
              >
                <FileText x={620 + k * 32} y={cy - 12} width={24} height={24} color={k === 2 ? c : INK.muted} />
              </m.g>
            ))}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Limitations ───────────── */

function LimitsSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Limitations" : "Limitaciones"}</SlideTitle>
      <IconCardGrid
        x={50}
        y={80}
        h={104}
        items={[
          { icon: Clock, title: en ? "Slow" : "Lento", text: en ? "Minutes to half an hour per research" : "De minutos a media hora por investigación", color: GOLD },
          { icon: Coins, title: en ? "Expensive" : "Costoso", text: en ? "Many API calls + tokens" : "Muchas llamadas API + tokens", color: ORANGE },
          { icon: Lock, title: "Paywalls", text: en ? "Can't read paid content" : "No puede leer contenido de pago", color: RED },
          { icon: CalendarClock, title: en ? "Temporal bias" : "Sesgo temporal", text: en ? "Favors recent results" : "Favorece resultados recientes", color: BLUE },
          { icon: Languages, title: en ? "Language" : "Idioma", text: en ? "Better in English, limited in others" : "Mejor en inglés, limitado en otros", color: "hsl(280,60%,66%)" },
          { icon: BadgeCheck, title: en ? "Tip" : "Consejo", text: en ? "Always verify cited sources" : "Siempre verificar las fuentes citadas", color: GREEN },
        ]}
      />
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
          { icon: Search, text: en ? "AI navigates the internet recursively" : "La IA navega internet recursivamente", color: c },
          { icon: RefreshCw, text: en ? "Each result generates new searches" : "Cada resultado genera nuevas búsquedas", color: BLUE },
          { icon: BookOpen, text: en ? "Produces extensive reports with sources" : "Produce informes extensos con fuentes", color: GREEN },
          { icon: Clock, text: en ? "Minutes vs seconds, but much more complete" : "Minutos vs segundos, pero mucho más completo", color: GOLD },
          { icon: Sparkles, text: en ? "Gemini, ChatGPT, Perplexity offer it" : "Gemini, ChatGPT, Perplexity lo ofrecen", color: ORANGE },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
