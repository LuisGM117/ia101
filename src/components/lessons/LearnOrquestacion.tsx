import { m } from "./kit/motion";
import {
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Gavel,
  Handshake,
  Link2,
  MessageCircle,
  Music2,
  Palette,
  PenLine,
  Puzzle,
  RefreshCw,
  Rocket,
  Scale,
  Search,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  ChatBubble,
  CompleteCTA,
  ConceptList,
  DrawLine,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  Robot,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const PURPLE = "hsl(270,60%,66%)";
const RED = "hsl(0,65%,60%)";

export function LearnOrquestacion() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Orchestration" : "Orquestación"}
      subtitle={en ? "Multiple agents debating to solve problems" : "Múltiples agentes debatiendo para resolver problemas"}
      hue={25}
      sat={80}
      slides={[WhatSlide, TeamSlide, SequentialSlide, HierarchySlide, DebateSlide, FrameworksSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. An orchestrator directs three specialists ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const agents: { x: number; y: number; icon: LucideIcon; label: string; color: string }[] = [
    { x: 160, y: 250, icon: Search, label: en ? "Researcher" : "Investigador", color: BLUE },
    { x: 400, y: 280, icon: PenLine, label: en ? "Writer" : "Escritor", color: GOLD },
    { x: 640, y: 250, icon: CheckCircle2, label: en ? "Reviewer" : "Revisor", color: GREEN },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What is Orchestration?" : "¿Qué es la Orquestación?"}</SlideTitle>
      {agents.map((a, i) => (
        <g key={a.label}>
          <DrawLine x1={400} y1={150} x2={a.x} y2={a.y} stroke={tone(30)} strokeWidth="1.8" strokeDasharray="5 4" delay={0.6 + i * 0.2} duration={0.5} />
          <FlowDots path={`M400,150 L${a.x},${a.y}`} count={2} dur={1.4} r={3} color={c} delay={1.4 + i * 0.3} />
        </g>
      ))}
      {/* Work also passes sideways between agents */}
      <FlowDots path="M210,262 Q300,300 350,292" count={1} dur={1.4} r={3} color={BLUE} delay={2.4} />
      <FlowDots path="M450,292 Q540,300 590,262" count={1} dur={1.4} r={3} color={GOLD} delay={3} />
      <Card x={280} y={86} w={240} h={64} r={14} delay={0.2} stroke={tone(50)} fill={tone(12)} glow>
        <text x="400" y="124" textAnchor="middle" fill={tone(74)} fontSize="15" fontWeight="800">
          {en ? "Orchestrator" : "Orquestador"}
        </text>
      </Card>
      <m.g
        animate={reduced ? undefined : { rotate: [-10, 10, -10] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 100%" }}
      >
        <Music2 x={298} y={104} width={24} height={24} color={c} />
      </m.g>
      {agents.map((a, i) => (
        <g key={a.label}>
          <Card x={a.x - 80} y={a.y} w={160} h={60} r={12} delay={0.8 + i * 0.25} stroke={a.color} />
          <IconBadge icon={a.icon} x={a.x - 48} y={a.y + 30} size={32} color={a.color} delay={0.9 + i * 0.25} ripple={false} />
          <FadeText x={a.x - 24} y={a.y + 35} fill={INK.text} fontSize="13" fontWeight="700" delay={1 + i * 0.25}>
            {a.label}
          </FadeText>
        </g>
      ))}
      <ConceptList
        x={180}
        y={388}
        dy={46}
        delay={1.8}
        items={[
          { icon: Users, text: en ? "Each agent has a specialized role" : "Cada agente tiene un rol especializado", color: c },
          { icon: MessageCircle, text: en ? "They communicate with each other to solve problems" : "Se comunican entre sí para resolver problemas", color: BLUE },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. A research team passes the report along ───────────── */

function TeamSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const team: { icon: LucideIcon; color: string; label: string }[] = [
    { icon: Search, color: BLUE, label: en ? "Research" : "Investiga" },
    { icon: PenLine, color: GOLD, label: en ? "Write" : "Redacta" },
    { icon: CheckCircle2, color: GREEN, label: en ? "Review" : "Revisa" },
    { icon: Palette, color: PURPLE, label: en ? "Edit" : "Edita" },
  ];
  const xs = [190, 330, 470, 610];
  return (
    <g>
      <SlideTitle>{en ? "Research Team Example" : "Ejemplo: Equipo de Investigación"}</SlideTitle>
      <DrawLine x1={190} y1={112} x2={610} y2={112} stroke={tone(28)} strokeWidth="2" strokeDasharray="4 5" delay={0.3} duration={1} />
      {team.map((t, i) => (
        <g key={t.label}>
          <IconBadge icon={t.icon} x={xs[i]} y={112} size={44} color={t.color} delay={0.3 + i * 0.2} ripple={false} />
          <FadeText x={xs[i]} y="156" textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={0.5 + i * 0.2}>
            {t.label}
          </FadeText>
        </g>
      ))}
      {/* The document hops from agent to agent and grows */}
      {!reduced && (
        <m.g
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: [0, 0, 140, 140, 280, 280, 420, 420], opacity: [0, 1, 1, 1, 1, 1, 1, 0] }}
          transition={{ duration: 5.6, times: [0, 0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 1], repeat: Infinity, delay: 1.4, ease: "easeInOut" }}
        >
          <FileText x={178} y={63} width={24} height={24} color={INK.text} />
        </m.g>
      )}
      <Reveal delay={1.6} from="scale" spring>
        <BarChart3 x={662} y={98} width={28} height={28} color={c} />
        <text x="676" y="146" textAnchor="middle" fill={c} fontSize="11" fontWeight="700">
          {en ? "Report" : "Informe"}
        </text>
      </Reveal>
      <ConceptList
        x={110}
        y={202}
        dy={44}
        delay={0.9}
        fontSize={14}
        badge={30}
        items={[
          { icon: Search, text: en ? "Agent 1 (Researcher): searches info on the web" : "Agente 1 (Investigador): busca info en la web", color: BLUE },
          { icon: PenLine, text: en ? "Agent 2 (Writer): drafts the report" : "Agente 2 (Escritor): redacta el informe", color: GOLD },
          { icon: CheckCircle2, text: en ? "Agent 3 (Reviewer): verifies facts and corrects" : "Agente 3 (Revisor): verifica hechos y corrige", color: GREEN },
          { icon: Palette, text: en ? "Agent 4 (Editor): final format and graphics" : "Agente 4 (Editor): formato final y gráficos", color: PURPLE },
          { icon: Handshake, text: en ? "They pass work between each other automatically" : "Se pasan el trabajo entre ellos automáticamente", color: c },
          { icon: BarChart3, text: en ? "Result: professional quality report" : "Resultado: informe de calidad profesional", color: c },
        ]}
      />
    </g>
  );
}

/* ───────────── 2. Sequential: one after another, the clock keeps running ───────────── */

function SequentialSlide() {
  const { en, tone, reduced, ids } = useDeck();
  const c = tone(62);
  const steps = [
    { label: "A", desc: en ? "Research" : "Investigar" },
    { label: "B", desc: en ? "Write" : "Escribir" },
    { label: "C", desc: en ? "Review" : "Revisar" },
    { label: "✓", desc: en ? "Result" : "Resultado" },
  ];
  const dur = 6;
  return (
    <g>
      <SlideTitle>{en ? "Sequential Pattern" : "Patrón Secuencial"}</SlideTitle>
      {steps.map((s, i) => {
        const x = 60 + i * 175;
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.label}>
            <Card x={x} y={96} w={150} h={66} r={12} delay={d} stroke={tone(36)} fill={tone(8)}>
              <text x={x + 75} y={124} textAnchor="middle" fill={i === 3 ? GREEN : tone(70)} fontSize="18" fontWeight="900">
                {s.label}
              </text>
              <text x={x + 75} y={146} textAnchor="middle" fill={INK.muted} fontSize="11.5">
                {s.desc}
              </text>
            </Card>
            {i < 3 && <FlowDots path={`M${x + 152},129 L${x + 173},129`} count={1} dur={0.7} r={3} color={c} delay={d + 0.6} />}
            {/* Each agent lights up only while it is working */}
            {!reduced && (
              <m.rect
                x={x - 2}
                y={94}
                width={154}
                height={70}
                rx={13}
                fill="none"
                stroke={i === 3 ? GREEN : c}
                strokeWidth="2.5"
                filter={`url(#${ids.glow})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: dur / 4, times: [0, 0.15, 0.85, 1], repeat: Infinity, repeatDelay: dur - dur / 4, delay: 1.5 + (i * dur) / 4 }}
              />
            )}
          </g>
        );
      })}
      {/* Elapsed time grows with every hand-off */}
      <Clock x={60} y={186} width={18} height={18} color={INK.muted} />
      <rect x={88} y={191} width={612} height={8} rx={4} fill={INK.panelHi} />
      <m.rect
        x={88}
        y={191}
        height={8}
        rx={4}
        fill={GOLD}
        initial={{ width: 0 }}
        animate={reduced ? { width: 612 } : { width: [0, 612, 612] }}
        transition={reduced ? { delay: 1.5 } : { duration: dur, times: [0, 0.98, 1], repeat: Infinity, delay: 1.5, ease: "linear" }}
      />
      <ConceptList
        x={150}
        y={262}
        dy={56}
        delay={1.2}
        fontSize={15}
        items={[
          { icon: Link2, text: en ? "Each agent receives the previous one's output" : "Cada agente recibe el output del anterior", color: c },
          { icon: CheckCircle2, text: en ? "Simple and predictable" : "Simple y predecible", color: GREEN },
          { icon: Clock, text: en ? "Slow: one waits for the other" : "Lento: uno espera al otro", color: GOLD },
        ]}
      />
    </g>
  );
}

/* ───────────── 3. Hierarchical: a manager fans work out in parallel ───────────── */

function HierarchySlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const xs = [120, 300, 480, 660];
  return (
    <g>
      <SlideTitle>{en ? "Hierarchical Pattern" : "Patrón Jerárquico"}</SlideTitle>
      {xs.map((x, i) => (
        <g key={x}>
          <DrawLine x1={400} y1={140} x2={x} y2={200} stroke={tone(30)} strokeWidth="1.8" delay={0.5 + i * 0.1} duration={0.4} />
          <FlowDots path={`M400,140 L${x},200`} count={1} dur={1} r={3} color={c} delay={1.2} />
          <FlowDots path={`M${x},200 L400,140`} count={1} dur={1} r={3} color={GREEN} delay={2.6} />
        </g>
      ))}
      <Card x={290} y={86} w={220} h={54} r={12} delay={0.2} stroke={tone(50)} fill={tone(12)} glow>
        <Briefcase x={318} y={101} width={22} height={22} color={c} />
        <text x="352" y="118" fill={tone(74)} fontSize="14" fontWeight="800">
          Manager
        </text>
      </Card>
      {xs.map((x, i) => (
        <g key={x}>
          <Card x={x - 65} y={200} w={130} h={62} r={10} delay={0.7 + i * 0.15} stroke={tone(28)}>
            <Bot x={x - 50} y={210} width={20} height={20} color={tone(66)} />
            <text x={x - 24} y={225} fill={INK.body} fontSize="11.5">
              {en ? `Worker ${i + 1}` : `Agente ${i + 1}`}
            </text>
          </Card>
          {/* All workers progress at the same time */}
          <rect x={x - 50} y={240} width={100} height={6} rx={3} fill={INK.panelHi} />
          <m.rect
            x={x - 50}
            y={240}
            height={6}
            rx={3}
            fill={GREEN}
            initial={{ width: 0 }}
            animate={reduced ? { width: 100 } : { width: [0, 100, 100, 0] }}
            transition={reduced ? { delay: 1.4 } : { duration: 3.6, times: [0, 0.4 + i * 0.05, 0.9, 1], repeat: Infinity, delay: 1.4 }}
          />
        </g>
      ))}
      <ConceptList
        x={150}
        y={318}
        dy={52}
        delay={1.4}
        fontSize={15}
        items={[
          { icon: Briefcase, text: en ? "Manager assigns tasks and collects results" : "Manager asigna tareas y recopila resultados", color: c },
          { icon: Zap, text: en ? "Agents work in parallel" : "Agentes trabajan en paralelo", color: GOLD },
          { icon: Target, text: en ? "Faster than sequential" : "Más rápido que secuencial", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Debate: two agents argue, a judge decides ───────────── */

function DebateSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle>{en ? "Debate Pattern" : "Patrón de Debate"}</SlideTitle>
      <Robot x={110} y={140} s={0.85} color={BLUE} delay={0.2} />
      <Robot x={690} y={140} s={0.85} color={PURPLE} delay={0.3} />
      <ChatBubble x={160} y={80} w={170} text={en ? "I propose A" : "Propongo A"} color="hsl(220,55%,38%)" delay={0.8} />
      <ChatBubble x={640} y={80} w={170} side="right" text={en ? "Objection: B" : "Objeción: B"} color="hsl(270,40%,40%)" delay={1.8} />
      <ChatBubble x={160} y={134} w={170} text={en ? "A covers B's case" : "A cubre el caso B"} color="hsl(220,55%,38%)" delay={2.8} />
      <IconBadge icon={Gavel} x={400} y={150} size={44} color={GOLD} delay={3.4} />
      <Reveal delay={3.9} from="scale" spring>
        <rect x="335" y="184" width="130" height="28" rx="14" fill="hsl(140,40%,10%)" stroke={GREEN} />
        <text x="400" y="203" textAnchor="middle" fill={GREEN} fontSize="12.5" fontWeight="800">
          {en ? "Consensus ✓" : "Consenso ✓"}
        </text>
      </Reveal>
      <ConceptList
        x={110}
        y={250}
        dy={40}
        delay={0.6}
        fontSize={13.5}
        badge={28}
        stagger={0.12}
        items={[
          { icon: MessageCircle, text: en ? "Agents discuss until reaching consensus" : "Agentes discuten hasta llegar a consenso", color: c },
          { icon: RefreshCw, text: en ? "Rounds of arguments and counter-arguments" : "Rondas de argumentos y contra-argumentos", color: BLUE },
          { icon: Scale, text: en ? "A judge decides when there's consensus" : "Un juez decide cuándo hay consenso", color: GOLD },
          { icon: Target, text: en ? "Reduces errors: multiple perspectives" : "Reduce errores: múltiples perspectivas", color: GREEN },
          { icon: TrendingUp, text: en ? "Quality over speed" : "Calidad sobre velocidad", color: PURPLE },
          { icon: Brain, text: en ? "Simulates human critical thinking" : "Simula pensamiento crítico humano", color: RED },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Frameworks, each with its signature topology ───────────── */

function FrameworksSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  // Mini graphs drawn on the right of each card: cycle, team, chat, chain
  const shapes: { nodes: [number, number][]; path: string }[] = [
    { nodes: [[620, 0], [680, -12], [700, 12], [640, 14]], path: "M620,0 L680,-12 L700,12 L640,14 Z" },
    { nodes: [[660, 0], [620, -12], [700, -12], [620, 12], [700, 12]], path: "M660,0 L620,-12 M660,0 L700,-12 M660,0 L620,12 M660,0 L700,12" },
    { nodes: [[630, 0], [690, 0]], path: "M630,-4 C650,-16 670,-16 690,-4 M690,4 C670,16 650,16 630,4" },
    { nodes: [[602, 0], [638, 0], [674, 0], [710, 0]], path: "M602,0 L710,0" },
  ];
  const rows: { icon: LucideIcon; name: string; desc: string }[] = [
    { icon: Workflow, name: "LangGraph", desc: en ? "Agent graphs with state and cycles" : "Grafos de agentes con estado y ciclos" },
    { icon: Users, name: "CrewAI", desc: en ? "Agent teams with defined roles" : "Equipos de agentes con roles definidos" },
    { icon: Bot, name: "AutoGen", desc: en ? "Microsoft. Multi-agent conversations" : "Microsoft. Conversaciones multi-agente" },
    { icon: Puzzle, name: "Semantic Kernel", desc: en ? "Microsoft. Enterprise orchestration" : "Microsoft. Orquestación enterprise" },
  ];
  return (
    <g>
      <SlideTitle>Frameworks</SlideTitle>
      {rows.map((r, i) => {
        const y = 86 + i * 88;
        const cy = y + 33;
        const d = 0.2 + i * 0.25;
        const s = shapes[i];
        return (
          <g key={r.name}>
            <Card x={60} y={y} w={680} h={66} r={12} delay={d} stroke={tone(25)} />
            <Pulse scale={1.1} duration={2.2} delay={i * 0.4}>
              <r.icon x={82} y={cy - 13} width={26} height={26} color={c} />
            </Pulse>
            <FadeText x="126" y={cy - 3} fill={tone(72)} fontSize="15" fontWeight="800" delay={d + 0.1}>
              {r.name}
            </FadeText>
            <FadeText x="126" y={cy + 17} fill={INK.body} fontSize="12.5" delay={d + 0.15}>
              {r.desc}
            </FadeText>
            <g transform={`translate(0,${cy})`}>
              <path d={s.path} fill="none" stroke={tone(36)} strokeWidth="1.5" />
              <FlowDots path={s.path.split(" M")[0]} count={1} dur={1.6} r={2.6} color={c} delay={d + 0.6} />
              {s.nodes.map(([nx, ny], k) => (
                <Reveal key={k} delay={d + 0.4 + k * 0.08} from="scale" spring>
                  <circle cx={nx} cy={ny} r="5" fill={INK.panelHi} stroke={c} strokeWidth="1.5" />
                </Reveal>
              ))}
            </g>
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
          { icon: Music2, text: en ? "Coordinate multiple specialized AI agents" : "Coordinar múltiples agentes IA especializados", color: c },
          { icon: Link2, text: en ? "Sequential, hierarchical, debate or iterative" : "Secuencial, jerárquico, debate o iterativo", color: BLUE },
          { icon: Users, text: en ? "Each agent has a role and skill" : "Cada agente tiene un rol y habilidad", color: GOLD },
          { icon: Workflow, text: en ? "LangGraph, CrewAI, AutoGen" : "LangGraph, CrewAI, AutoGen", color: PURPLE },
          { icon: Rocket, text: en ? "The future of productive AI" : "El futuro de la IA productiva", color: GREEN },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
