import { m } from "motion/react";
import {
  Anchor,
  Brain,
  Building2,
  CheckCircle2,
  Cloud,
  ExternalLink,
  FileText,
  Ghost,
  Gauge,
  HelpCircle,
  Link2,
  ListOrdered,
  MessageCircleQuestion,
  Paperclip,
  Quote,
  Search,
  Sparkles,
  Target,
  Workflow,
  XCircle,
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
  NumberedSteps,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";

export function LearnGrounding() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Grounding (Anchoring)" : "Grounding (Anclaje)"}
      subtitle={en ? "Forcing AI to cite its sources" : "Forzar a la IA a citar sus fuentes"}
      hue={0}
      sat={70}
      slides={[WhatSlide, HowSlide, CompareSlide, FormatsSlide, HallucinationSlide, ToolsSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. An answer whose citation is anchored to a source passage ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle>{en ? "What is Grounding?" : "¿Qué es Grounding?"}</SlideTitle>
      <ConceptList
        x={80}
        y={122}
        dy={62}
        delay={0.3}
        fontSize={13.5}
        items={[
          { icon: Anchor, text: en ? "Anchor AI response to real documents" : "Anclar la respuesta de la IA a documentos reales", color: c },
          { icon: Paperclip, text: en ? "AI must cite the source passage it used" : "La IA debe citar el fragmento de la fuente que usó", color: BLUE },
          { icon: Target, text: en ? "Reduces hallucinations (doesn't eliminate them)" : "Reduce las alucinaciones (no las elimina)", color: GOLD },
          { icon: FileText, text: en ? "Example: 'According to document X, page 5...'" : "Ejemplo: 'Según el documento X, página 5...'", color: ORANGE },
          { icon: CheckCircle2, text: en ? "Verifiable: you can check the original source" : "Verificable: puedes revisar la fuente original", color: GREEN },
        ]}
      />
      {/* The answer, with a citation marker */}
      <Card x={540} y={92} w={220} h={86} r={14} delay={0.4} stroke={BLUE} fill={INK.panel}>
        <text x="556" y="116" fill={BLUE} fontSize="11" fontWeight="800">
          {en ? "AI ANSWER" : "RESPUESTA IA"}
        </text>
        <rect x="556" y="128" width="150" height="6" rx="3" fill={INK.stroke} />
        <rect x="556" y="142" width="120" height="6" rx="3" fill={INK.stroke} />
        <rect x="556" y="156" width="96" height="6" rx="3" fill={INK.stroke} />
      </Card>
      <Reveal delay={1.2} from="scale" spring>
        <Pulse scale={1.15} duration={1.6}>
          <rect x="660" y="150" width="30" height="18" rx="5" fill={tone(30)} stroke={c} />
          <text x="675" y="163" textAnchor="middle" fill={INK.text} fontSize="11" fontWeight="800">
            [1]
          </text>
        </Pulse>
      </Reveal>
      {/* The source document with the highlighted passage */}
      <Card x={560} y={280} w={180} h={150} r={12} delay={0.7} stroke={GREEN} fill={INK.panel}>
        <FileText x={574} y={292} width={18} height={18} color={GREEN} />
        <text x="598" y="306" fill={GREEN} fontSize="11" fontWeight="800">
          {en ? "SOURCE · p.5" : "FUENTE · p.5"}
        </text>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x="576" y={324 + k * 16} width={140 - (k % 3) * 18} height="6" rx="3" fill={k === 3 ? "hsl(45,80%,40%)" : INK.stroke} />
        ))}
      </Card>
      {!reduced && (
        <m.rect
          x={570}
          y={369}
          width={160}
          height={16}
          rx={4}
          fill="hsla(45,90%,60%,0.18)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 2 }}
        />
      )}
      <DrawPath d="M675,170 C720,230 770,330 716,377" stroke={GOLD} strokeWidth="2" strokeDasharray="4 4" delay={1.5} duration={0.9} />
      <FlowDots path="M675,170 C720,230 770,330 716,377" count={2} dur={1.8} r={3} color={GOLD} delay={2.2} />
      <IconBadge icon={Anchor} x={640} y={230} size={36} color={GOLD} delay={1.8} />
    </g>
  );
}

/* ───────────── 1. How it works: 5 steps ───────────── */

function HowSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "How Does It Work?" : "¿Cómo funciona?"}</SlideTitle>
      <NumberedSteps
        x={90}
        y={86}
        w={620}
        dy={72}
        items={[
          { icon: MessageCircleQuestion, text: en ? "User asks a question" : "El usuario hace una pregunta" },
          { icon: Search, text: en ? "RAG searches relevant chunks" : "RAG busca chunks relevantes" },
          { icon: FileText, text: en ? "Chunks sent to model as context" : "Se envían al modelo como contexto" },
          { icon: Brain, text: en ? "Model MUST base response on those chunks" : "El modelo DEBE basar su respuesta en esos chunks" },
          { icon: Paperclip, text: en ? "Cites specific source in its response" : "Cita la fuente específica en su respuesta" },
        ]}
      />
      <FadeText x="400" y="468" textAnchor="middle" fill={tone(66)} fontSize="13" fontWeight="700" delay={1.6}>
        {en ? "No source in the context → the model should say “I don't know”" : "Sin fuente en el contexto → el modelo debe decir “no lo sé”"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Without vs with grounding ───────────── */

function CompareSlide() {
  const { en, reduced } = useDeck();
  const RED = INK.bad;
  return (
    <g>
      <SlideTitle>{en ? "Without vs With Grounding" : "Sin Grounding vs Con Grounding"}</SlideTitle>
      <Card x={60} y={86} w={320} h={190} r={14} delay={0.2} stroke="hsl(0,50%,32%)" fill="hsl(0,30%,8%)">
        <XCircle x={92} y={102} width={22} height={22} color={RED} />
        <text x="122" y="119" fill={RED} fontSize="15" fontWeight="800">
          {en ? "Without" : "Sin"} Grounding
        </text>
      </Card>
      <Typewriter x={220} y={162} textAnchor="middle" fill={INK.text} fontSize="13" text={en ? '"The company made $50M"' : '"La empresa facturó $50M"'} delay={0.8} />
      <FadeText x="220" y="190" textAnchor="middle" fill="hsl(0,50%,62%)" fontSize="12" delay={1.6}>
        {en ? "(Where did it get that?)" : "(¿De dónde sacó eso?)"}
      </FadeText>
      <m.g
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, rotate: [0, -12, 12, 0] }}
        transition={{ opacity: { delay: 1.8 }, rotate: { duration: 1.6, repeat: Infinity, repeatDelay: 0.8, delay: 1.8 } }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <HelpCircle x={204} y={214} width={32} height={32} color="hsl(0,45%,55%)" />
      </m.g>

      <Card x={420} y={86} w={320} h={190} r={14} delay={0.5} stroke="hsl(140,45%,32%)" fill="hsl(140,30%,7%)">
        <CheckCircle2 x={448} y={102} width={22} height={22} color={GREEN} />
        <text x="478" y="119" fill={GREEN} fontSize="15" fontWeight="800">
          {en ? "With" : "Con"} Grounding
        </text>
      </Card>
      <Typewriter x={580} y={162} textAnchor="middle" fill={INK.text} fontSize="12.5" text={en ? '"Per Q3 2024 report, $47.3M [p.12]"' : '"Según reporte Q3 2024, $47.3M [p.12]"'} delay={1.2} />
      <Reveal delay={2.4} from="scale" spring>
        <rect x="520" y="196" width="120" height="50" rx="8" fill={INK.panelHi} stroke={GREEN} />
        <FileText x={532} y={208} width={24} height={24} color={GREEN} />
        <text x="566" y="219" fill={INK.text} fontSize="11" fontWeight="700">
          Q3 2024
        </text>
        <text x="566" y="235" fill={GREEN} fontSize="11">
          p.12 ✓
        </text>
      </Reveal>
      <ConceptList
        x={150}
        y={340}
        dy={52}
        delay={2.6}
        fontSize={14.5}
        items={[
          { icon: Building2, text: en ? "Critical in medicine, legal, finance" : "Crítico en medicina, legal, finanzas", color: BLUE },
          { icon: Sparkles, text: en ? "Perplexity AI is a well-known example" : "Perplexity AI es un ejemplo conocido", color: GOLD },
        ]}
      />
    </g>
  );
}

/* ───────────── 3. Citation formats, each with a tiny example ───────────── */

function FormatsSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows: { icon: LucideIcon; text: string; kind: number }[] = [
    { icon: Link2, text: en ? "Inline: 'According to [source], paragraph 3...'" : "Inline: 'Según [fuente], párrafo 3...'", kind: 0 },
    { icon: ListOrdered, text: en ? "Footnotes: answer + source list at the end" : "Footnotes: respuesta + lista de fuentes al final", kind: 1 },
    { icon: ExternalLink, text: en ? "Links: citations with clickable URL" : "Links: citas con URL clickeable", kind: 2 },
    { icon: Quote, text: en ? "Excerpts: quote the exact original text" : "Extractos: citar el texto original exacto", kind: 3 },
    { icon: Gauge, text: en ? "Confidence score: % confidence per claim" : "Confidence score: % de confianza por afirmación", kind: 4 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Citation Formats" : "Formatos de Citación"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 78 + i * 76;
        const d = 0.2 + i * 0.2;
        const cy = y + 30;
        const vd = d + 0.5;
        return (
          <g key={r.kind}>
            <Card x={40} y={y} w={720} h={60} r={12} delay={d} stroke={tone(25)} />
            <IconBadge icon={r.icon} x={74} y={cy} size={34} color={c} delay={d + 0.1} ripple={false} />
            <FadeText x="104" y={cy + 5} fill={INK.text} fontSize="13.5" delay={d + 0.15}>
              {r.text}
            </FadeText>
            {/* Mini example on the right */}
            {r.kind === 0 && (
              <Reveal delay={vd}>
                <rect x="560" y={cy - 4} width="80" height="7" rx="3.5" fill={INK.stroke} />
                <rect x="646" y={cy - 9} width="26" height="16" rx="4" fill={tone(28)} />
                <text x="659" y={cy + 3} textAnchor="middle" fill={INK.text} fontSize="10" fontWeight="800">
                  [1]
                </text>
                <rect x="678" y={cy - 4} width="60" height="7" rx="3.5" fill={INK.stroke} />
              </Reveal>
            )}
            {r.kind === 1 && (
              <Reveal delay={vd}>
                <rect x="560" y={cy - 16} width="150" height="6" rx="3" fill={INK.stroke} />
                <line x1="560" y1={cy - 2} x2="738" y2={cy - 2} stroke={INK.dim} strokeDasharray="2 3" />
                <text x="560" y={cy + 10} fill={INK.muted} fontSize="9.5">
                  ¹ doc.pdf p.3
                </text>
                <text x="560" y={cy + 22} fill={INK.muted} fontSize="9.5">
                  ² web.com/…
                </text>
              </Reveal>
            )}
            {r.kind === 2 && (
              <Reveal delay={vd}>
                <text x="560" y={cy + 5} fill={BLUE} fontSize="12" textDecoration="underline">
                  example.com/report
                </text>
                <ExternalLink x={712} y={cy - 7} width={14} height={14} color={BLUE} />
              </Reveal>
            )}
            {r.kind === 3 && (
              <Reveal delay={vd}>
                <rect x="560" y={cy - 14} width="4" height="28" rx="2" fill={GOLD} />
                <text x="572" y={cy - 1} fill={INK.body} fontSize="10.5" fontStyle="italic">
                  {en ? "“Revenue grew" : "“Los ingresos"}
                </text>
                <text x="572" y={cy + 12} fill={INK.body} fontSize="10.5" fontStyle="italic">
                  {en ? "12% in Q3...”" : "crecieron 12%...”"}
                </text>
              </Reveal>
            )}
            {r.kind === 4 && (
              <g>
                <rect x="560" y={cy - 5} width="130" height="10" rx="5" fill={INK.panelHi} />
                <GrowBar x={560} y={cy - 5} w={110} h={10} r={5} fill={GREEN} delay={vd} duration={1.4} />
                <CountUp x={700} y={cy + 5} fill={GREEN} fontSize="12" fontWeight="800" to={85} suffix="%" delay={vd} duration={1.4} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 4. Hallucination reduction bars ───────────── */

function HallucinationSlide() {
  const { en, reduced } = useDeck();
  const bars = [
    { label: en ? "No context" : "Sin contexto", pct: 60, color: INK.bad },
    { label: en ? "Basic RAG" : "RAG básico", pct: 25, color: GOLD },
    { label: "RAG + Grounding", pct: 5, color: GREEN },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Hallucination Reduction" : "Reducción de Alucinaciones"}</SlideTitle>
      {bars.map((b, i) => {
        const y = 120 + i * 100;
        const d = 0.3 + i * 0.4;
        const ghosts = Math.round(b.pct / 10);
        return (
          <g key={b.label}>
            <FadeText x="220" y={y + 20} textAnchor="end" fill={INK.body} fontSize="13.5" fontWeight="700" delay={d}>
              {b.label}
            </FadeText>
            <rect x="230" y={y} width="300" height="30" rx="6" fill={INK.panel} />
            <GrowBar x={230} y={y} w={b.pct * 5} h={30} r={6} fill={b.color} delay={d + 0.1} duration={1.2} />
            <CountUp x={245 + b.pct * 5} y={y + 20} fill={INK.text} fontSize="14" fontWeight="800" to={b.pct} suffix="%" delay={d + 0.1} duration={1.2} />
            <FadeText x="230" y={y + 52} fill={INK.muted} fontSize="11.5" delay={d + 0.4}>
              {en ? "hallucination" : "alucinación"}
            </FadeText>
            {/* One ghost per 10% of made-up answers */}
            {Array.from({ length: Math.max(ghosts, 1) }).map((_, k) => (
              <m.g
                key={k}
                initial={{ opacity: 0, y: 6 }}
                animate={reduced ? { opacity: 0.9, y: 0 } : { opacity: 0.9, y: [0, -4, 0] }}
                transition={{ opacity: { delay: d + 1 + k * 0.08 }, y: { duration: 1.8, repeat: Infinity, delay: d + 1 + k * 0.2 } }}
              >
                <Ghost x={600 + k * 30} y={y + 2} width={24} height={24} color={b.color} />
              </m.g>
            ))}
          </g>
        );
      })}
      <FadeText x="400" y="454" textAnchor="middle" fill={INK.muted} fontSize="13" delay={1.8}>
        {en ? "Illustrative figures: real rates vary by task and model" : "Cifras ilustrativas: las tasas reales varían según tarea y modelo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Tools and platforms ───────────── */

function ToolsSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows: { icon: LucideIcon; name: string; desc: string }[] = [
    { icon: Sparkles, name: "Perplexity", desc: en ? "grounding with real-time web search" : "grounding con búsqueda web en tiempo real" },
    { icon: Cloud, name: "Google Vertex AI", desc: en ? "native grounding with Google Search" : "grounding nativo con Google Search" },
    { icon: Workflow, name: "LangChain", desc: en ? "framework for RAG+grounding pipelines" : "framework para pipelines RAG+grounding" },
    { icon: Paperclip, name: "Microsoft Copilot", desc: en ? "grounding with Office 365 docs" : "grounding con docs de Office 365" },
    { icon: Building2, name: en ? "Enterprises" : "Empresas", desc: en ? "grounding with internal knowledge bases" : "grounding con sus bases de conocimiento internas" },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Tools & Platforms" : "Herramientas y Plataformas"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 72;
        const d = 0.2 + i * 0.2;
        return (
          <g key={r.name}>
            <Card x={60} y={y} w={680} h={58} r={12} delay={d} stroke={tone(25)} />
            <Pulse scale={1.12} duration={2.2} delay={i * 0.35}>
              <r.icon x={80} y={y + 16} width={26} height={26} color={c} />
            </Pulse>
            <FadeText x="122" y={y + 34} fill={INK.text} fontSize="14.5" fontWeight="800" delay={d + 0.1}>
              {r.name}
            </FadeText>
            <FadeText x="300" y={y + 34} fill={INK.body} fontSize="13" delay={d + 0.2}>
              {r.desc}
            </FadeText>
            <Anchor x={708} y={y + 20} width={18} height={18} color={tone(40)} />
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
          { icon: Anchor, text: en ? "Anchor responses to verifiable documents" : "Anclar respuestas a documentos verificables", color: c },
          { icon: Paperclip, text: en ? "AI cites exact sources" : "La IA cita fuentes exactas", color: BLUE },
          { icon: Target, text: en ? "Greatly reduces hallucinations, without eliminating them" : "Reduce mucho las alucinaciones, sin eliminarlas", color: GOLD },
          { icon: Building2, text: en ? "Essential in professional contexts" : "Esencial en contextos profesionales", color: ORANGE },
          { icon: Sparkles, text: en ? "Perplexity, Vertex AI, Copilot implement it" : "Perplexity, Vertex AI, Copilot lo implementan", color: GREEN },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
