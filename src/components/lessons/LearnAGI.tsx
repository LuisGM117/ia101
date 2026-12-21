import { m } from "motion/react";
import {
  AlertTriangle,
  Brain,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Code2,
  Crown,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Languages,
  Lock,
  Microscope,
  Music,
  Palette,
  Puzzle,
  RefreshCw,
  Rocket,
  Scale,
  ScrollText,
  Stethoscope,
  Target,
  TrendingUp,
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
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  SPRING,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";
const RED = "hsl(0,65%,60%)";
const PURPLE = "hsl(270,60%,66%)";

export function LearnAGI() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="AGI"
      subtitle={en ? "Artificial General Intelligence" : "Inteligencia Artificial General"}
      hue={200}
      sat={70}
      slides={[WhatSlide, VersusSlide, CloseSlide, LevelsSlide, ScalingSlide, SafetySlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. A (not yet real) core that would connect every domain ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cx = 630;
  const cy = 270;
  const R = 108;
  const domains: LucideIcon[] = [Calculator, Languages, Stethoscope, Code2, Palette, Music];
  const orbit = `M${cx},${cy - R} A${R},${R} 0 1,1 ${cx - 0.1},${cy - R}`;
  return (
    <g>
      <SlideTitle>{en ? "What is AGI?" : "¿Qué es AGI?"}</SlideTitle>
      <ConceptList
        x={70}
        y={122}
        dy={62}
        delay={0.3}
        fontSize={14}
        items={[
          { icon: Brain, text: "Artificial General Intelligence", color: c },
          { icon: Globe, text: en ? "AI capable of any human intellectual task" : "IA capaz de cualquier tarea intelectual humana", color: GREEN },
          { icon: RefreshCw, text: en ? "Transfers knowledge between domains" : "Transfiere conocimiento entre dominios", color: GOLD },
          { icon: XCircle, text: en ? "Does NOT exist yet" : "NO existe todavía", color: RED },
          { icon: HelpCircle, text: en ? "Predictions: 2030-2050 (highly debated)" : "Predicciones: 2030-2050 (muy debatido)", color: PURPLE },
        ]}
      />
      <m.circle
        cx={cx}
        cy={cy}
        r={R}
        fill="none"
        stroke={tone(30)}
        strokeWidth="1.5"
        strokeDasharray="4 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      />
      {/* Knowledge transferring between domains */}
      <FlowDots path={orbit} count={4} dur={8} r={3.5} color={tone(70)} delay={1.6} />
      {domains.map((Icon, i) => {
        const a = ((-90 + i * 60) * Math.PI) / 180;
        const x = cx + Math.cos(a) * R;
        const y = cy + Math.sin(a) * R;
        return (
          <g key={i}>
            <DrawLine x1={cx} y1={cy} x2={x} y2={y} stroke={tone(25)} strokeWidth="1" strokeDasharray="2 4" delay={0.9 + i * 0.08} duration={0.4} />
            <IconBadge icon={Icon} x={x} y={y} size={36} color={c} delay={0.8 + i * 0.12} ripple={false} />
          </g>
        );
      })}
      {/* The core is dashed: it does not exist yet */}
      <m.circle
        cx={cx}
        cy={cy}
        r={36}
        fill={tone(10)}
        stroke={c}
        strokeWidth="2"
        strokeDasharray="6 5"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={reduced ? { delay: 1 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ transformOrigin: "50% 50%" }}
      />
      <FadeText x={cx} y={cy + 6} textAnchor="middle" fill={tone(76)} fontSize="16" fontWeight="900" delay={1.1}>
        AGI?
      </FadeText>
    </g>
  );
}

/* ───────────── 1. AGI vs ANI: one specialist light vs all lights ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const tasks: LucideIcon[] = [Crown, Languages, ImageIcon, Stethoscope, Code2, Music, Calculator, Palette];
  const n = tasks.length;
  const cycle = 8;
  return (
    <g>
      <SlideTitle>AGI vs ANI</SlideTitle>
      <Card x={50} y={80} w={330} h={176} r={14} delay={0.2} stroke="hsl(40,55%,35%)" />
      <FadeText x="215" y="110" textAnchor="middle" fill={GOLD} fontSize="15" fontWeight="800" delay={0.3}>
        ANI ({en ? "what we have" : "lo que tenemos"})
      </FadeText>
      {[en ? "Expert in ONE task" : "Experto en UNA tarea", en ? "Needs specific training" : "Necesita entrenamiento específico", en ? "Chess, translation, images" : "Ajedrez, traducción, imágenes"].map((t, i) => (
        <Reveal key={t} delay={0.5 + i * 0.2} from="left">
          <Target x={76} y={136 + i * 34} width={16} height={16} color={GOLD} />
          <text x="102" y={149 + i * 34} fill={INK.body} fontSize="12">
            {t}
          </text>
        </Reveal>
      ))}
      <Card x={410} y={80} w={340} h={176} r={14} delay={0.5} stroke={tone(40)} fill={tone(7)} />
      <FadeText x="580" y="110" textAnchor="middle" fill={c} fontSize="15" fontWeight="800" delay={0.6}>
        AGI ({en ? "the goal" : "la meta"})
      </FadeText>
      {[en ? "Competent in ALL tasks" : "Competente en TODAS las tareas", en ? "Learns like a human" : "Aprende como un humano", en ? "Reasoning, creativity, common sense" : "Razona, crea y tiene sentido común"].map((t, i) => (
        <Reveal key={t} delay={1.1 + i * 0.2} from="left">
          <Globe x={436} y={136 + i * 34} width={16} height={16} color={c} />
          <text x="462" y={149 + i * 34} fill={INK.body} fontSize="12">
            {t}
          </text>
        </Reveal>
      ))}
      {/* Capability strip: ANI lights one task at a time, AGI lights them all */}
      {(["ANI", "AGI"] as const).map((label, row) => {
        const y = 310 + row * 64;
        return (
          <g key={label}>
            <FadeText x="120" y={y + 5} textAnchor="end" fill={row ? c : GOLD} fontSize="14" fontWeight="900" delay={1.6 + row * 0.2}>
              {label}
            </FadeText>
            {tasks.map((Icon, k) => {
              const x = 170 + k * 72;
              const lit = row === 1;
              return (
                <g key={k}>
                  <Reveal delay={1.7 + row * 0.2 + k * 0.05} from="scale">
                    <rect x={x - 22} y={y - 22} width="44" height="44" rx="11" fill={INK.panel} stroke={INK.stroke} />
                    <Icon x={x - 11} y={y - 11} width={22} height={22} color={lit ? c : INK.dim} />
                  </Reveal>
                  {!lit && !reduced && (
                    <m.g
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{ duration: cycle / n, times: [0, 0.15, 0.85, 1], repeat: Infinity, repeatDelay: cycle - cycle / n, delay: 2.2 + (k * cycle) / n }}
                    >
                      <rect x={x - 22} y={y - 22} width="44" height="44" rx="11" fill="hsla(45,80%,50%,0.15)" stroke={GOLD} strokeWidth="1.5" />
                      <Icon x={x - 11} y={y - 11} width={22} height={22} color={GOLD} />
                    </m.g>
                  )}
                  {lit && (
                    <Pulse scale={1.06} duration={2} delay={k * 0.15}>
                      <rect x={x - 22} y={y - 22} width="44" height="44" rx="11" fill="none" stroke={c} strokeWidth="1.5" opacity={0.7} />
                    </Pulse>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      <FadeText x="400" y="460" textAnchor="middle" fill={INK.muted} fontSize="13" delay={2.4}>
        {en ? "ANI = narrow specialist. AGI = universal generalist." : "ANI = especialista estrecho. AGI = generalista universal."}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Are we close? A needle that can't settle ───────────── */

function CloseSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cx = 672;
  const cy = 300;
  const R = 80;
  const at = (p: number, r = R) => {
    const a = Math.PI * (1 - p);
    return [cx + Math.cos(a) * r, cy - Math.sin(a) * r];
  };
  const [ex, ey] = at(1);
  const sweep = [0.45, 0.55, 0.7, 0.6, 0.5, 0.45];
  const tips = sweep.map((p) => at(p, R - 16));
  const [tx, ty] = at(0.55, R - 16);
  return (
    <g>
      <SlideTitle>{en ? "Are We Close?" : "¿Estamos cerca?"}</SlideTitle>
      <ConceptList
        x={66}
        y={120}
        dy={64}
        delay={0.3}
        fontSize={12.5}
        items={[
          { icon: CheckCircle2, text: en ? "GPT-4 (2023) passed medical and law exams" : "GPT-4 (2023) aprobó exámenes de medicina y derecho", color: GREEN },
          { icon: XCircle, text: en ? "Fails at tasks a 5-year-old can solve" : "Falla en tareas que un niño de 5 años resuelve", color: RED },
          { icon: Puzzle, text: en ? "Common sense: the biggest obstacle" : "Sentido común: el mayor obstáculo", color: GOLD },
          { icon: TrendingUp, text: en ? "Scaling laws suggest: more data/compute = more capability" : "Scaling laws sugieren: más datos/compute = más capacidad", color: c },
          { icon: AlertTriangle, text: en ? "Debate: is scaling enough, or is something missing?" : "Debate: ¿basta con escalar o falta algo fundamental?", color: ORANGE },
        ]}
      />
      <DrawPath d={`M${cx - R},${cy} A${R},${R} 0 0,1 ${ex},${ey}`} stroke={INK.stroke} strokeWidth="14" delay={0.6} duration={0.8} />
      <DrawPath d={`M${cx - R},${cy} A${R},${R} 0 0,1 ${ex},${ey}`} stroke={c} strokeWidth="3" delay={0.8} duration={1.2} />
      <FadeText x={cx - R} y={cy + 26} textAnchor="middle" fill={GOLD} fontSize="12" fontWeight="800" delay={1}>
        ANI
      </FadeText>
      <FadeText x={cx + R} y={cy + 26} textAnchor="middle" fill={c} fontSize="12" fontWeight="800" delay={1}>
        AGI
      </FadeText>
      <m.line
        x1={cx}
        y1={cy}
        stroke={INK.text}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ x2: tx, y2: ty, opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { x2: tips.map((t) => t[0]), y2: tips.map((t) => t[1]), opacity: 1 }}
        transition={{ opacity: { delay: 1.2 }, x2: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.4 }, y2: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.4 } }}
      />
      <circle cx={cx} cy={cy} r="7" fill={c} />
      <FadeText x={cx} y={cy - R - 18} textAnchor="middle" fill={INK.muted} fontSize="22" fontWeight="900" delay={1.6}>
        ?
      </FadeText>
      <FadeText x={cx} y={cy + 56} textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={1.8}>
        {en ? "Experts disagree" : "Los expertos discrepan"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. OpenAI's 5 levels: a staircase ───────────── */

function LevelsSlide() {
  const { en, tone, reduced, ids } = useDeck();
  const c = tone(62);
  const levels = [
    { label: "Chatbots", desc: en ? "Conversation with LLM" : "Conversación con LLM", state: "done" },
    { label: en ? "Reasoners" : "Razonadores", desc: en ? "PhD-level problem solving" : "Resolver problemas nivel PhD", state: "done" },
    { label: en ? "Agents" : "Agentes", desc: en ? "Take actions autonomously" : "Actuar autónomamente", state: "now" },
    { label: en ? "Innovators" : "Innovadores", desc: en ? "Aid in scientific discovery" : "Ayudar en descubrimiento científico", state: "next" },
    { label: en ? "Organizations" : "Organizaciones", desc: en ? "Do the work of an org" : "Hacer el trabajo de una org", state: "next" },
  ] as const;
  const pos = (i: number) => ({ x: 70 + i * 40, y: 368 - i * 70 });
  return (
    <g>
      <SlideTitle>{en ? "OpenAI's 5 Levels" : "Los 5 Niveles de OpenAI"}</SlideTitle>
      {levels.map((l, i) => {
        const { x, y } = pos(i);
        const d = 0.2 + i * 0.2;
        const done = l.state === "done";
        const now = l.state === "now";
        const col = done ? c : now ? GOLD : INK.dim;
        return (
          <g key={l.label}>
            <Card x={x} y={y} w={520} h={56} r={10} delay={d} stroke={done ? tone(40) : now ? "hsl(45,60%,38%)" : INK.stroke} fill={done ? tone(10) : INK.panel} />
            <m.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING, delay: d + 0.1 }} style={{ transformOrigin: "50% 50%" }}>
              <circle cx={x + 32} cy={y + 28} r="15" fill={INK.panelHi} stroke={col} strokeWidth="1.5" />
              <text x={x + 32} y={y + 33} textAnchor="middle" fill={col} fontSize="13" fontWeight="900">
                {i + 1}
              </text>
            </m.g>
            <FadeText x={x + 60} y={y + 24} fill={done || now ? INK.text : INK.muted} fontSize="14" fontWeight="800" delay={d + 0.15}>
              {l.label}
            </FadeText>
            <FadeText x={x + 60} y={y + 43} fill={INK.muted} fontSize="12" delay={d + 0.2}>
              {l.desc}
            </FadeText>
            {done && (
              <Reveal delay={d + 0.4} from="scale" spring>
                <Check x={x + 484} y={y + 16} width={24} height={24} color={GREEN} />
              </Reveal>
            )}
            {now && (
              <Reveal delay={d + 0.4}>
                <text x={x + 500} y={y + 33} textAnchor="end" fill={GOLD} fontSize="12" fontWeight="800">
                  {en ? "in progress" : "en curso"}
                </text>
              </Reveal>
            )}
          </g>
        );
      })}
      {/* A climber goes up the stairs and stops at the current level */}
      {!reduced && (
        <m.circle
          r="8"
          fill={GOLD}
          filter={`url(#${ids.glow})`}
          initial={{ cx: pos(0).x + 330, cy: pos(0).y - 4, opacity: 0 }}
          animate={{
            cx: [pos(0).x + 330, pos(1).x + 330, pos(2).x + 330, pos(2).x + 330],
            cy: [pos(0).y - 4, pos(1).y - 4, pos(2).y - 4, pos(2).y - 4],
            opacity: [0, 1, 1, 0],
          }}
          transition={{ duration: 3.4, times: [0, 0.3, 0.6, 1], repeat: Infinity, repeatDelay: 0.6, delay: 1.6 }}
        />
      )}
      <FadeText x="400" y="462" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={1.8}>
        {en ? "Scale proposed by OpenAI in 2024" : "Escala propuesta por OpenAI en 2024"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The scaling debate: two possible futures ───────────── */

function ScalingSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const seen = "M140,208 C260,204 360,180 440,132";
  return (
    <g>
      <SlideTitle>{en ? "The Scaling Debate" : "El Debate del Scaling"}</SlideTitle>
      <DrawLine x1={130} y1={214} x2={680} y2={214} stroke={INK.stroke} strokeWidth="1.5" delay={0.2} />
      <DrawLine x1={130} y1={214} x2={130} y2={74} stroke={INK.stroke} strokeWidth="1.5" delay={0.2} />
      <FadeText x="680" y="232" textAnchor="end" fill={INK.muted} fontSize="11" delay={0.4}>
        {en ? "compute + data →" : "cómputo + datos →"}
      </FadeText>
      <FadeText x="138" y="82" fill={INK.muted} fontSize="11" delay={0.4}>
        {en ? "capability" : "capacidad"}
      </FadeText>
      <DrawPath d={seen} stroke={c} strokeWidth="3" delay={0.5} duration={1.2} />
      <FlowDots path={seen} count={1} dur={2.4} r={5} color={tone(72)} delay={1.6} />
      <DrawPath d="M440,132 C500,96 560,80 620,70" stroke={GREEN} strokeWidth="2.5" strokeDasharray="6 5" delay={1.6} duration={0.8} />
      <DrawPath d="M440,132 C500,116 560,112 620,112" stroke={ORANGE} strokeWidth="2.5" strokeDasharray="6 5" delay={1.8} duration={0.8} />
      <FadeText x="628" y="74" fill={GREEN} fontSize="12" fontWeight="800" delay={2.2}>
        {en ? "keeps rising" : "sigue subiendo"}
      </FadeText>
      <FadeText x="628" y="116" fill={ORANGE} fontSize="12" fontWeight="800" delay={2.3}>
        {en ? "plateau" : "se estanca"}
      </FadeText>
      <FadeText x="447" y="151" fill={INK.muted} fontSize="10.5" delay={1.6}>
        {en ? "today" : "hoy"}
      </FadeText>
      <ConceptList
        x={100}
        y={262}
        dy={44}
        delay={1}
        fontSize={13.5}
        badge={30}
        items={[
          { icon: TrendingUp, text: en ? "Optimists: 'We just need more data and GPUs'" : "Optimistas: 'Solo necesitamos más datos y GPUs'", color: GREEN },
          { icon: Puzzle, text: en ? "Skeptics: 'Something fundamental is missing — consciousness'" : "Escépticos: 'Falta algo fundamental — conciencia, embodiment'", color: ORANGE },
          { icon: Microscope, text: en ? "Emergentists: 'New capabilities emerge with scale'" : "Emergentistas: 'Nuevas capacidades emergen con escala'", color: PURPLE },
          { icon: AlertTriangle, text: en ? "Yann LeCun: 'LLMs are not the path to AGI'" : "Yann LeCun: 'Los LLMs no son el camino a AGI'", color: RED },
          { icon: Rocket, text: en ? "Sam Altman: 'AGI is just years away'" : "Sam Altman: 'AGI está a pocos años'", color: c },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Safety & alignment: two goals that should point the same way ───────────── */

function SafetySlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const ox = 600;
  const oy = 360;
  const tip = (deg: number, len: number) => [ox + Math.cos((deg * Math.PI) / 180) * len, oy - Math.sin((deg * Math.PI) / 180) * len];
  const [hx, hy] = tip(62, 130);
  const angles = [20, 35, 50, 62, 62, 40, 20];
  const ai = angles.map((a) => tip(a, 170));
  return (
    <g>
      <SlideTitle>{en ? "Safety & Alignment" : "Seguridad y Alineación"}</SlideTitle>
      <ConceptList
        x={66}
        y={120}
        dy={64}
        delay={0.3}
        fontSize={13.5}
        items={[
          { icon: Lock, text: en ? "How to control something smarter than us?" : "¿Cómo controlar algo más inteligente que nosotros?", color: c },
          { icon: Scale, text: en ? "Alignment: making its goals match human goals" : "Alineación: que sus objetivos coincidan con los humanos", color: GOLD },
          { icon: Building2, text: en ? "OpenAI, Anthropic: founded to navigate this risk" : "OpenAI, Anthropic: fundadas para navegar este riesgo", color: PURPLE },
          { icon: ScrollText, text: en ? "Regulation: governments creating AI laws" : "Regulación: gobiernos creando leyes de IA", color: GREEN },
          { icon: HelpCircle, text: en ? "Dilemma: accelerate or pause development?" : "Dilema: ¿acelerar o pausar el desarrollo?", color: ORANGE },
        ]}
      />
      <DrawLine x1={ox} y1={oy} x2={hx} y2={hy} stroke={GREEN} strokeWidth="4" delay={0.8} duration={0.6} />
      <circle cx={hx} cy={hy} r="6" fill={GREEN} />
      <FadeText x={hx - 8} y={hy - 26} textAnchor="end" fill={GREEN} fontSize="12" fontWeight="800" delay={1.2}>
        {en ? "Human goals" : "Objetivos humanos"}
      </FadeText>
      <m.line
        x1={ox}
        y1={oy}
        stroke={c}
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ x2: ai[0][0], y2: ai[0][1], opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { x2: ai.map((p) => p[0]), y2: ai.map((p) => p[1]), opacity: 1 }}
        transition={{ opacity: { delay: 1.2 }, x2: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.6 }, y2: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.6 } }}
      />
      <FadeText x={ox + 175} y={oy - 10} textAnchor="end" fill={c} fontSize="12" fontWeight="800" delay={1.4}>
        {en ? "AI goals" : "Objetivos IA"}
      </FadeText>
      <circle cx={ox} cy={oy} r="7" fill={INK.text} />
      {!reduced && (
        <m.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
          transition={{ duration: 7, times: [0, 0.4, 0.45, 0.62, 0.67, 1], repeat: Infinity, delay: 1.6 }}
        >
          <CheckCircle2 x={hx + 14} y={hy - 12} width={24} height={24} color={GREEN} />
        </m.g>
      )}
      <FadeText x={ox + 40} y={oy + 52} textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={1.8}>
        {en ? "Aligned = both arrows point the same way" : "Alineada = ambas flechas apuntan igual"}
      </FadeText>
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
          { icon: Brain, text: en ? "AI matching humans in all cognitive tasks" : "IA que iguala al humano en todas las tareas cognitivas", color: c },
          { icon: XCircle, text: en ? "Doesn't exist yet — predictions: 2030-2050" : "No existe todavía — predicciones: 2030-2050", color: RED },
          { icon: TrendingUp, text: en ? "Many see LLMs as a step toward AGI (debated)" : "Muchos ven a los LLMs como un paso hacia AGI (debatido)", color: GREEN },
          { icon: AlertTriangle, text: en ? "Huge debate: scaling vs something new" : "Enorme debate: escalar vs algo nuevo", color: ORANGE },
          { icon: Lock, text: en ? "Safety and alignment are priority #1" : "Seguridad y alineación son prioridad #1", color: GOLD },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
