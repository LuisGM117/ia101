import { m } from "motion/react";
import {
  AlertTriangle,
  Atom,
  BookOpen,
  Building2,
  Car,
  Compass,
  Dna,
  Factory,
  Frown,
  Globe,
  HelpCircle,
  Home,
  KeyRound,
  Lightbulb,
  Lock,
  Microscope,
  Paperclip,
  Pause,
  RefreshCw,
  Rocket,
  Ruler,
  Scale,
  Sigma,
  Sparkles,
  Sun,
  Target,
  Trees,
  TrendingUp,
  Handshake,
  Waves,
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
  IconCardGrid,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";
const RED = "hsl(0,65%,60%)";
const PURPLE = "hsl(280,70%,66%)";
const BLUE = "hsl(200,70%,58%)";

export function LearnASI() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="ASI"
      subtitle={en ? "Artificial Super Intelligence" : "Súper Inteligencia Artificial"}
      hue={200}
      sat={70}
      slides={[WhatSlide, CouldSlide, DebateSlide, PaperclipSlide, ExplosionSlide, PerspectivesSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. ANI → AGI → ASI, far beyond the human line ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const bars = [
    { label: "ANI", desc: en ? "Expert in one task" : "Experta en una tarea", w: 180, color: GOLD },
    { label: "AGI", desc: en ? "Equal to all humans" : "Igual a todos los humanos", w: 350, color: BLUE },
    { label: "ASI", desc: en ? "Surpasses ALL human minds combined" : "Supera TODAS las mentes humanas juntas", w: 600, color: PURPLE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What is ASI?" : "¿Qué es ASI?"}</SlideTitle>
      {/* Drawn first, so it peeks out between the bars */}
      <HumanLine en={en} color={tone(70)} />
      {bars.map((b, i) => {
        const y = 100 + i * 74;
        const d = 0.2 + i * 0.45;
        return (
          <g key={b.label}>
            <GrowBar x={100} y={y} w={b.w} h={50} r={10} fill={INK.panel} delay={d} duration={1 + i * 0.3} />
            <GrowBar x={100} y={y} w={b.w} h={50} r={10} fill={b.color.replace("hsl(", "hsla(").replace(")", ",0.16)")} delay={d} duration={1 + i * 0.3} />
            <rect x={100} y={y} width="6" height="50" rx="3" fill={b.color} />
            <FadeText x="122" y={y + 23} fill={b.color} fontSize="17" fontWeight="900" delay={d + 0.3}>
              {b.label}
            </FadeText>
            <FadeText x="122" y={y + 41} fill={INK.body} fontSize="12" delay={d + 0.4}>
              {b.desc}
            </FadeText>
          </g>
        );
      })}
      <Reveal delay={1.8}>
        <Pulse scale={1.03} duration={2.4}>
          <rect x="98" y="246" width="604" height="54" rx="12" fill="none" stroke={PURPLE} strokeWidth="1.5" opacity={0.6} />
        </Pulse>
      </Reveal>
      <ConceptList
        x={180}
        y={372}
        dy={48}
        delay={2}
        fontSize={15}
        items={[
          { icon: HelpCircle, text: en ? "Completely theoretical — doesn't exist at all" : "Completamente teórica — no existe ni cerca", color: PURPLE },
          { icon: BookOpen, text: en ? "Concept popularized by Nick Bostrom" : "Concepto popularizado por Nick Bostrom", color: BLUE },
        ]}
      />
    </g>
  );
}

/** Dashed vertical line marking the human level, where AGI ends. */
function HumanLine({ en, color }: { en: boolean; color: string }) {
  return (
    <g>
      <DrawLine x1={450} y1={88} x2={450} y2={318} stroke={color} strokeWidth="1.5" strokeDasharray="4 4" delay={1.4} duration={0.6} />
      <FadeText x="456" y="96" fill={color} fontSize="11" fontWeight="700" delay={1.6}>
        {en ? "human level" : "nivel humano"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. What could it do? ───────────── */

function CouldSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "What Could It Do?" : "¿Qué podría hacer?"}</SlideTitle>
      <IconCardGrid
        x={50}
        y={84}
        h={100}
        items={[
          { icon: Dna, text: en ? "Design genetic cures for any disease" : "Diseñar curas genéticas para cualquier enfermedad", color: GREEN },
          { icon: Atom, text: en ? "Discover new physics beyond the Standard Model" : "Descubrir nueva física más allá del Modelo Estándar", color: BLUE },
          { icon: Rocket, text: en ? "Solve interstellar travel" : "Resolver viaje interestelar", color: ORANGE },
          { icon: Globe, text: en ? "Optimize the global economy in real-time" : "Optimizar la economía global en tiempo real", color: GOLD },
          { icon: Sigma, text: en ? "Solve millennium mathematical problems" : "Resolver problemas matemáticos del milenio", color: PURPLE },
          { icon: Lightbulb, text: en ? "Invent technologies we can't imagine" : "Inventar tecnologías que no podemos imaginar", color: RED },
        ]}
      />
      <FadeText x="400" y="460" textAnchor="middle" fill={INK.muted} fontSize="13" delay={1.4}>
        {en ? "Speculation: nobody knows what an ASI could really do" : "Especulación: nadie sabe qué podría hacer realmente una ASI"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. The existential debate: a scale that won't settle ───────────── */

function DebateSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const px = 655;
  const arm = 80;
  const py = 190;
  const tilt = [-14, 14, -14];
  return (
    <g>
      <SlideTitle>{en ? "The Existential Debate" : "El Debate Existencial"}</SlideTitle>
      <ConceptList
        x={66}
        y={120}
        dy={64}
        delay={0.3}
        fontSize={12.5}
        items={[
          { icon: Frown, text: en ? "Existential risk: does humanity survive ASI?" : "Riesgo existencial: ¿la humanidad sobrevive a ASI?", color: RED },
          { icon: Lock, text: en ? "Alignment problem: how to control something superior?" : "Problema de alineación: ¿cómo controlar algo superior?", color: c },
          { icon: Paperclip, text: en ? "'Paperclip maximizer': badly optimizing the goal" : "'Maximizador de clips': optimizar mal el objetivo", color: GOLD },
          { icon: Building2, text: en ? "OpenAI, Anthropic: founded to navigate this risk" : "OpenAI, Anthropic: fundadas para navegar este riesgo", color: PURPLE },
          { icon: Scale, text: en ? "Debate: accelerate or pause development?" : "Debate: ¿acelerar o pausar el desarrollo?", color: GREEN },
        ]}
      />
      {/* Post and base */}
      <DrawLine x1={px} y1={py} x2={px} y2={350} stroke={INK.muted} strokeWidth="4" delay={0.5} duration={0.5} />
      <DrawLine x1={px - 50} y1={352} x2={px + 50} y2={352} stroke={INK.muted} strokeWidth="5" delay={0.7} duration={0.4} />
      {/* Beam tilts back and forth */}
      <m.line
        x1={px - arm}
        x2={px + arm}
        stroke={INK.text}
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ y1: py, y2: py, opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { y1: tilt.map((t) => py + t), y2: tilt.map((t) => py - t), opacity: 1 }}
        transition={{ opacity: { delay: 0.9 }, y1: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }, y2: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
      />
      <circle cx={px} cy={py} r="7" fill={c} />
      {[
        { x: px - arm, sign: 1, icon: Rocket, label: en ? "Accelerate" : "Acelerar", color: ORANGE },
        { x: px + arm, sign: -1, icon: Pause, label: en ? "Pause" : "Pausar", color: BLUE },
      ].map((pan) => (
        <m.g
          key={pan.label}
          initial={{ opacity: 0, y: 0 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: tilt.map((t) => t * pan.sign) }}
          transition={{ opacity: { delay: 1 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
        >
          <line x1={pan.x} y1={py} x2={pan.x - 30} y2={py + 60} stroke={INK.dim} strokeWidth="1.5" />
          <line x1={pan.x} y1={py} x2={pan.x + 30} y2={py + 60} stroke={INK.dim} strokeWidth="1.5" />
          <path d={`M${pan.x - 40},${py + 60} Q${pan.x},${py + 86} ${pan.x + 40},${py + 60} Z`} fill={INK.panelHi} stroke={pan.color} strokeWidth="1.5" />
          <pan.icon x={pan.x - 11} y={py + 34} width={22} height={22} color={pan.color} />
          <text x={pan.x} y={py + 106} textAnchor="middle" fill={pan.color} fontSize="12.5" fontWeight="800">
            {pan.label}
          </text>
        </m.g>
      ))}
    </g>
  );
}

/* ───────────── 3. The paperclip maximizer ───────────── */

function PaperclipSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const inputs: LucideIcon[] = [Trees, Home, Car, Globe];
  return (
    <g>
      <SlideTitle>{en ? "The Paperclip Maximizer" : "El Maximizador de Clips"}</SlideTitle>
      <Card x={60} y={78} w={680} h={130} r={16} delay={0.1} stroke={INK.stroke} fill={INK.panel} />
      {/* Everything goes into the factory... */}
      {inputs.map((Icon, i) =>
        reduced ? (
          <Icon key={i} x={90 + i * 52} y={130} width={26} height={26} color={GREEN} />
        ) : (
          <m.g
            key={i}
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: [0, 240], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.8 + i * 0.6, ease: "linear" }}
          >
            <Icon x={90} y={130} width={26} height={26} color={GREEN} />
          </m.g>
        )
      )}
      <Pulse scale={1.08} duration={0.9}>
        <Factory x={360} y={110} width={64} height={64} color={c} />
      </Pulse>
      {/* ...and comes out as paperclips */}
      {!reduced &&
        [0, 1, 2, 3, 4].map((k) => (
          <m.g
            key={k}
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: [0, 150], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 1 + k * 0.36, ease: "linear" }}
          >
            <Paperclip x={436} y={132} width={20} height={20} color={GOLD} />
          </m.g>
        ))}
      <CountUp x={672} y={140} textAnchor="middle" fill={GOLD} fontSize="16" fontWeight="900" to={1000000000} grouping delay={0.8} duration={6} />
      <FadeText x="672" y="162" textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={0.9}>
        {en ? "paperclips" : "clips"}
      </FadeText>
      <ConceptList
        x={110}
        y={250}
        dy={46}
        delay={1.2}
        fontSize={14}
        badge={30}
        items={[
          { icon: Paperclip, text: en ? "Imagine AI with the goal: 'maximize paperclips'" : "Imagina una IA con el objetivo: 'maximizar clips'", color: GOLD },
          { icon: Factory, text: en ? "Converts all matter on the planet into clips" : "Convierte toda la materia del planeta en clips", color: c },
          { icon: Globe, text: en ? "Destroys humanity... fulfilling its goal" : "Destruye la humanidad... cumpliendo su objetivo", color: RED },
          { icon: Target, text: en ? "The problem: poorly defined goals + unlimited power" : "El problema: objetivos mal definidos + poder ilimitado", color: ORANGE },
          { icon: KeyRound, text: en ? "Lesson: goal alignment is existential" : "Lección: la alineación de objetivos es existencial", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Intelligence explosion: the curve goes vertical ───────────── */

function ExplosionSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const curve = "M140,206 C380,204 500,190 560,140 C590,112 604,90 612,74";
  return (
    <g>
      <SlideTitle>{en ? "Intelligence Explosion" : "Explosión de Inteligencia"}</SlideTitle>
      <DrawLine x1={130} y1={212} x2={690} y2={212} stroke={INK.stroke} strokeWidth="1.5" delay={0.2} />
      <DrawLine x1={130} y1={212} x2={130} y2={70} stroke={INK.stroke} strokeWidth="1.5" delay={0.2} />
      <FadeText x="690" y="230" textAnchor="end" fill={INK.muted} fontSize="11" delay={0.4}>
        {en ? "time →" : "tiempo →"}
      </FadeText>
      <FadeText x="138" y="80" fill={INK.muted} fontSize="11" delay={0.4}>
        {en ? "intelligence" : "inteligencia"}
      </FadeText>
      <DrawLine x1={130} y1={150} x2={690} y2={150} stroke={GREEN} strokeWidth="1" strokeDasharray="3 5" delay={0.6} />
      <FadeText x="136" y="144" fill={GREEN} fontSize="10.5" delay={0.8}>
        {en ? "human level" : "nivel humano"}
      </FadeText>
      <DrawPath d={curve} stroke={c} strokeWidth="3.5" delay={0.8} duration={1.8} />
      <FlowDots path={curve} count={1} dur={3} r={5} color={tone(74)} delay={2.6} />
      <DrawLine x1={560} y1={74} x2={560} y2={212} stroke={PURPLE} strokeWidth="1.5" strokeDasharray="5 4" delay={2.2} duration={0.5} />
      <FadeText x="568" y="200" fill={PURPLE} fontSize="11.5" fontWeight="800" delay={2.4}>
        {en ? "Singularity ~2045?" : "Singularidad ~2045?"}
      </FadeText>
      {/* Self-improvement loop near the knee */}
      <m.g
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
        transition={{ opacity: { delay: 2 }, rotate: { duration: 2.4, repeat: Infinity, ease: "linear", delay: 2 } }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <RefreshCw x={490} y={98} width={30} height={30} color={GOLD} />
      </m.g>
      <ConceptList
        x={110}
        y={262}
        dy={44}
        delay={1.2}
        fontSize={14}
        badge={30}
        items={[
          { icon: RefreshCw, text: en ? "ASI improves itself → smarter → improves more" : "ASI se mejora a sí misma → más inteligente → se mejora más", color: GOLD },
          { icon: TrendingUp, text: en ? "Exponential growth in minutes/hours" : "Crecimiento exponencial en minutos/horas", color: c },
          { icon: Waves, text: en ? "'Singularity': point of no return" : "'Singularidad': punto de no retorno", color: PURPLE },
          { icon: Ruler, text: en ? "Ray Kurzweil predicts: ~2045" : "Ray Kurzweil predice: ~2045", color: ORANGE },
          { icon: HelpCircle, text: en ? "After the singularity: unpredictable" : "Después de la singularidad: impredecible", color: RED },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Philosophical perspectives ───────────── */

function PerspectivesSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle>{en ? "Philosophical Perspectives" : "Perspectivas Filosóficas"}</SlideTitle>
      <IconCardGrid
        x={50}
        y={84}
        h={100}
        items={[
          { icon: Sun, title: en ? "Optimists" : "Optimistas", text: en ? "ASI solves all human problems" : "ASI resuelve todos los problemas humanos", color: GOLD },
          { icon: AlertTriangle, title: en ? "Pessimists" : "Pesimistas", text: en ? "ASI is the last human invention" : "ASI es la última invención humana", color: RED },
          { icon: Handshake, title: en ? "Cooperativists" : "Cooperativistas", text: en ? "Humans + ASI as partners" : "Humanos + ASI como socios", color: GREEN },
          { icon: Microscope, title: en ? "Skeptics" : "Escépticos", text: en ? "ASI is impossible or centuries away" : "ASI es imposible o está a siglos", color: BLUE },
        ]}
      />
      <Reveal delay={1.2} from="up">
        <Pulse scale={1.03} duration={2.6}>
          <rect x="110" y="338" width="580" height="66" rx="18" fill={tone(9)} stroke={c} strokeWidth="1.5" />
          <Compass x={136} y={357} width={28} height={28} color={c} />
          <text x="420" y="377" textAnchor="middle" fill={INK.text} fontSize="15" fontWeight="800">
            {en ? "The answer: prepare for all scenarios" : "La respuesta: prepararnos para todos los escenarios"}
          </text>
        </Pulse>
      </Reveal>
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
          { icon: Sparkles, text: en ? "AI surpassing all combined human intelligence" : "IA que supera toda la inteligencia humana combinada", color: PURPLE },
          { icon: HelpCircle, text: en ? "Completely theoretical, doesn't exist" : "Completamente teórica, no existe", color: c },
          { icon: Microscope, text: en ? "Potential: solve humanity's greatest problems" : "Potencial: resolver los mayores problemas de la humanidad", color: GREEN },
          { icon: AlertTriangle, text: en ? "Risk: could be the last human invention" : "Riesgo: podría ser la última invención humana", color: RED },
          { icon: Lock, text: en ? "Goal alignment is challenge #1" : "Alineación de objetivos es el desafío #1", color: GOLD },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
