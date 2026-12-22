import { m } from "./kit/motion";
import {
  BarChart3,
  Brain,
  Database,
  FileText,
  Hash,
  Lightbulb,
  Link2,
  MessageCircleQuestion,
  MessageSquare,
  Package,
  Puzzle,
  Ruler,
  Scissors,
  Search,
  Target,
  ZoomIn,
  Zap,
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
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  SPRING,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const PURPLE = "hsl(270,60%,66%)";

export function LearnSemanticChunking() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Semantic Chunking"
      subtitle={en ? "Splitting documents into intelligent fragments" : "Dividir documentos en fragmentos inteligentes"}
      hue={0}
      sat={70}
      slides={[WhatSlide, TypesSlide, SizeSlide, OverlapSlide, EmbedSlide, RagSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. A long document is cut into chunks ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cuts = [225, 345, 465, 585];
  return (
    <g>
      <SlideTitle>{en ? "What is Semantic Chunking?" : "¿Qué es Semantic Chunking?"}</SlideTitle>
      <Card x={100} y={74} w={600} h={64} r={10} delay={0.1} stroke={tone(32)} fill={tone(7)}>
        <FileText x={116} y={90} width={30} height={30} color={c} />
        <text x="160" y="100" fill={INK.text} fontSize="13.5" fontWeight="700">
          {en ? "PDF with 100+ pages of text..." : "PDF con 100+ páginas de texto..."}
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <rect key={k} x={160 + k * 64} y={114} width={52 - (k % 3) * 8} height="5" rx="2.5" fill={INK.stroke} />
        ))}
      </Card>
      {/* Cut marks appear on the document */}
      {cuts.map((x, i) => (
        <DrawLine key={x} x1={x} y1={108} x2={x} y2={142} stroke={c} strokeWidth="2" strokeDasharray="4 4" delay={0.9 + i * 0.15} duration={0.4} />
      ))}
      {!reduced && (
        <m.g
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: [0, 560], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut", delay: 0.6 }}
        >
          <Scissors x={104} y={144} width={18} height={18} color={c} />
        </m.g>
      )}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 110 + i * 120;
        const d = 1.3 + i * 0.15;
        return (
          <g key={i}>
            <FlowDots path={`M${x + 55},142 L${x + 55},184`} count={1} dur={1.2} r={2.5} color={c} delay={d + 0.4} />
            <Reveal delay={d} from="down" spring>
              <rect x={x} y={184} width={110} height={50} rx={10} fill={tone(8)} stroke={tone(40)} strokeWidth="1.5" />
              <text x={x + 55} y={205} textAnchor="middle" fill={c} fontSize="12" fontWeight="700">
                Chunk {i + 1}
              </text>
              <text x={x + 55} y={223} textAnchor="middle" fill={INK.muted} fontSize="11">
                ~300 tok
              </text>
            </Reveal>
          </g>
        );
      })}
      <ConceptList
        x={150}
        y={290}
        dy={54}
        delay={2.1}
        items={[
          { icon: Scissors, text: en ? "Split long documents into fragments (chunks)" : "Dividir documentos largos en fragmentos (chunks)", color: c },
          { icon: Brain, text: en ? "Each chunk must make sense on its own" : "Cada chunk debe tener sentido por sí solo", color: BLUE },
          { icon: Search, text: en ? "Essential for RAG (giving context to AI)" : "Esencial para RAG (dar contexto a la IA)", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. Types of chunking: where does each one cut? ───────────── */

function TypesSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  // The same text has 4 topics; good cuts land on topic boundaries.
  const topics = [
    { w: 120, color: BLUE },
    { w: 90, color: GOLD },
    { w: 140, color: GREEN },
    { w: 70, color: PURPLE },
  ];
  const bounds = [120, 210, 350];
  const rows = [
    { label: en ? "Fixed size" : "Tamaño fijo", w: 160, q: en ? "Every 500 chars" : "Cada 500 caracteres", grade: "C", cuts: [84, 168, 252, 336] },
    { label: en ? "By paragraphs" : "Por párrafos", w: 250, q: en ? "Respect line breaks" : "Respetar saltos de línea", grade: "B", cuts: [70, 120, 260, 350] },
    { label: en ? "By sections" : "Por secciones", w: 340, q: en ? "Use headings" : "Usar títulos/subtítulos", grade: "B+", cuts: [120, 350] },
    { label: en ? "Semantic" : "Semántico", w: 420, q: en ? "Detect topic changes" : "Detectar cambios de tema", grade: "A", cuts: [120, 210, 350] },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Types of Chunking" : "Tipos de Chunking"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 84;
        const d = 0.2 + i * 0.3;
        const best = i === 3;
        let acc = 0;
        return (
          <g key={r.label}>
            <m.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING, delay: d }} style={{ transformOrigin: "50% 50%" }}>
              <circle cx="100" cy={y + 18} r="18" fill={best ? "hsl(140,50%,12%)" : INK.panelHi} stroke={best ? GREEN : INK.stroke} strokeWidth="1.5" />
              <text x="100" y={y + 23} textAnchor="middle" fill={best ? GREEN : INK.muted} fontSize="13" fontWeight="800">
                {r.grade}
              </text>
            </m.g>
            <GrowBar x={140} y={y + 4} w={r.w} h={28} r={6} fill={best ? tone(22) : INK.panelHi} delay={d} duration={0.8} />
            <FadeText x="152" y={y + 23} fill={best ? tone(76) : INK.text} fontSize="13" fontWeight="700" delay={d + 0.3}>
              {r.label}
            </FadeText>
            <FadeText x={154 + r.w} y={y + 23} fill={INK.muted} fontSize="12" delay={d + 0.5}>
              {r.q}
            </FadeText>
            {/* Topic strip with this strategy's cuts */}
            {topics.map((t) => {
              const x = 140 + acc;
              acc += t.w;
              return <rect key={x} x={x} y={y + 40} width={t.w - 2} height="8" rx="2" fill={t.color} opacity={0.45} />;
            })}
            {r.cuts.map((cut, k) => (
              <DrawLine
                key={cut}
                x1={140 + cut}
                y1={y + 34}
                x2={140 + cut}
                y2={y + 54}
                stroke={bounds.includes(cut) ? GREEN : INK.bad}
                strokeWidth="2.5"
                delay={d + 0.6 + k * 0.1}
                duration={0.3}
              />
            ))}
          </g>
        );
      })}
      <Reveal delay={1.9}>
        <text x="140" y="420" fill={INK.muted} fontSize="11.5">
          {en ? "Same text, 4 topics:" : "Mismo texto, 4 temas:"}
        </text>
        <line x1="330" y1="409" x2="330" y2="425" stroke={GREEN} strokeWidth="2.5" />
        <text x="340" y="420" fill={INK.body} fontSize="11.5">
          {en ? "cut at a topic change" : "corte en cambio de tema"}
        </text>
        <line x1="530" y1="409" x2="530" y2="425" stroke={INK.bad} strokeWidth="2.5" />
        <text x="540" y="420" fill={INK.body} fontSize="11.5">
          {en ? "cut mid-idea" : "corte a mitad de idea"}
        </text>
      </Reveal>
      <FadeText x="400" y="462" textAnchor="middle" fill={c} fontSize="14" fontWeight="700" delay={2}>
        {en ? "Semantic is best but most expensive" : "Semántico es el mejor pero más costoso"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Why size matters (Goldilocks) ───────────── */

function SizeSlide() {
  const { en, tone, reduced } = useDeck();
  const rows: { icon: LucideIcon; text: string; color: string; kind: "big" | "small" | "good" }[] = [
    { icon: Package, text: en ? "Chunks too large: too much noise for AI" : "Chunks muy grandes: demasiado ruido para la IA", color: INK.bad, kind: "big" },
    { icon: ZoomIn, text: en ? "Chunks too small: lose context" : "Chunks muy pequeños: pierden contexto", color: GOLD, kind: "small" },
    { icon: Target, text: en ? "Sweet spot: enough context, minimal noise" : "Sweet spot: suficiente contexto, mínimo ruido", color: GREEN, kind: "good" },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Why Does Size Matter?" : "¿Por qué importa el tamaño?"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 90;
        const d = 0.2 + i * 0.3;
        const cy = y + 33;
        return (
          <g key={r.kind}>
            <Card x={80} y={y} w={640} h={66} r={12} delay={d} stroke={r.color} />
            <IconBadge icon={r.icon} x={118} y={cy} size={36} color={r.color} delay={d + 0.1} ripple={false} />
            <FadeText x="150" y={cy + 5} fill={INK.text} fontSize="13" delay={d + 0.15}>
              {r.text}
            </FadeText>
            {r.kind === "big" && (
              <g>
                <GrowBar x={540} y={y + 14} w={166} h={38} r={6} fill="hsl(0,45%,16%)" delay={d + 0.3} />
                {/* Noise: little marks jittering inside the big chunk */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
                  <m.circle
                    key={k}
                    cx={552 + k * 18}
                    cy={cy + ((k * 7) % 3) * 6 - 6}
                    r="2.5"
                    fill={k === 4 ? GREEN : INK.dim}
                    initial={{ opacity: 0 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: [0, (k % 2 ? 4 : -4), 0] }}
                    transition={{ opacity: { delay: d + 0.8 }, y: { duration: 1 + (k % 3) * 0.3, repeat: Infinity, delay: d + 0.8 } }}
                  />
                ))}
              </g>
            )}
            {r.kind === "small" &&
              [0, 1, 2, 3].map((k) => (
                <m.rect
                  key={k}
                  x={546 + k * 42}
                  y={cy - 9}
                  width="26"
                  height="18"
                  rx="4"
                  fill="hsl(45,50%,16%)"
                  stroke={GOLD}
                  initial={{ opacity: 0, x: 0 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, x: [0, (k - 1.5) * 4, 0] }}
                  transition={{ opacity: { delay: d + 0.4 + k * 0.1 }, x: { duration: 2, repeat: Infinity, delay: d + 0.8 } }}
                />
              ))}
            {r.kind === "good" && (
              <g>
                <GrowBar x={560} y={y + 16} w={100} h={34} r={6} fill="hsl(140,45%,14%)" delay={d + 0.3} />
                <Pulse scale={1.12} duration={1.8} delay={d + 0.8}>
                  <Target x={597} y={cy - 13} width={26} height={26} color={GREEN} />
                </Pulse>
              </g>
            )}
          </g>
        );
      })}
      <ConceptList
        x={110}
        y={374}
        dy={50}
        delay={1.3}
        fontSize={14}
        items={[
          { icon: BarChart3, text: en ? "Overlap: chunks overlap to retain ideas" : "Overlap: chunks se superponen para no perder ideas", color: tone(62) },
          { icon: Lightbulb, text: en ? "Experimenting with size is key for good RAG" : "Experimentar con tamaño es clave para buen RAG", color: GOLD },
        ]}
      />
    </g>
  );
}

/* ───────────── 3. Overlap: a window slides and ideas survive the boundary ───────────── */

function OverlapSlide() {
  const { en, tone, reduced, ids } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle>{en ? "Overlap Strategy" : "Estrategia de Overlap"}</SlideTitle>
      {[0, 1, 2].map((i) => (
        <Reveal key={i} delay={0.2 + i * 0.3} from="right">
          <rect x={120 + i * 180} y={100} width={250} height={80} rx={12} fill={tone(20 + i * 5, 0.3)} stroke={tone(40)} strokeWidth="1.2" />
          <text x={[210, 425, 640][i]} y={134} textAnchor="middle" fill={tone(72)} fontSize="13" fontWeight="700">
            Chunk {i + 1}
          </text>
          <text x={[210, 425, 640][i]} y={153} textAnchor="middle" fill={INK.muted} fontSize="10.5">
            200-500 tokens
          </text>
        </Reveal>
      ))}
      {[0, 1].map((i) => (
        <Reveal key={i} delay={1.1 + i * 0.2} from="scale">
          <rect x={300 + i * 180} y={108} width={70} height={64} rx={6} fill={tone(50, 0.15)} stroke={tone(62)} strokeDasharray="4 4" />
          <Pulse scale={1.18} duration={1.6} delay={i * 0.4}>
            <Lightbulb x={325 + i * 180} y={118} width={20} height={20} color={GOLD} />
          </Pulse>
          <text x={335 + i * 180} y={160} textAnchor="middle" fill={tone(70)} fontSize="10">
            overlap
          </text>
        </Reveal>
      ))}
      {/* Sliding window: reads one chunk at a time */}
      {!reduced && (
        <m.rect
          x={120}
          y={96}
          width={250}
          height={88}
          rx={14}
          fill="none"
          stroke={c}
          strokeWidth="2.5"
          filter={`url(#${ids.glow})`}
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: [0, 0, 180, 180, 360, 360], opacity: [0, 1, 1, 1, 1, 0] }}
          transition={{ duration: 5, times: [0, 0.15, 0.35, 0.55, 0.75, 1], repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        />
      )}
      <FadeText x="400" y="216" textAnchor="middle" fill={INK.muted} fontSize="12" delay={1.5}>
        {en ? "The idea in the overlap lives in both chunks" : "La idea del overlap vive en ambos chunks"}
      </FadeText>
      <ConceptList
        x={140}
        y={262}
        dy={50}
        delay={1.4}
        fontSize={14}
        items={[
          { icon: Link2, text: en ? "Overlap ensures continuity between chunks" : "El overlap asegura continuidad entre chunks", color: c },
          { icon: Ruler, text: en ? "Typically 10-20% overlap" : "Típicamente 10-20% de superposición", color: BLUE },
          { icon: Puzzle, text: en ? "Ideas crossing boundaries aren't lost" : "Ideas que cruzan límites no se pierden", color: GREEN },
          { icon: Lightbulb, text: en ? "Without overlap: risk of splitting an idea in half" : "Sin overlap: riesgo de partir una idea a la mitad", color: GOLD },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Chunk → embedding → vector DB → similarity search ───────────── */

function EmbedSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const stages: { icon: LucideIcon; label: string; sub: string }[] = [
    { icon: Scissors, label: "Chunk", sub: "" },
    { icon: Hash, label: "Embedding", sub: "" },
    { icon: Database, label: en ? "Vector DB" : "BD Vectorial", sub: "Pinecone/Chroma" },
    { icon: Search, label: en ? "Similarity" : "Similitud", sub: en ? "Cosine" : "Coseno" },
  ];
  // Three topic clusters; the query lands next to the "pricing" one.
  const clusters = [
    { x: 250, y: 380, color: BLUE, label: en ? "shipping" : "envíos" },
    { x: 380, y: 432, color: GOLD, label: en ? "support" : "soporte" },
    { x: 560, y: 382, color: GREEN, label: en ? "pricing" : "precios" },
  ];
  const offs = [
    [-20, -8],
    [10, -18],
    [18, 8],
    [-8, 14],
    [0, -2],
  ];
  const q = { x: 500, y: 420 };
  return (
    <g>
      <SlideTitle>{en ? "Embeddings + Vector DB" : "Embeddings + BD Vectorial"}</SlideTitle>
      {stages.map((s, i) => {
        const x = 50 + i * 190;
        const d = 0.2 + i * 0.25;
        return (
          <g key={s.label}>
            <Card x={x} y={80} w={130} h={84} r={12} delay={d} stroke={tone(36)} fill={tone(7)} />
            <IconBadge icon={s.icon} x={x + 65} y={106} size={32} color={c} delay={d + 0.1} ripple={false} />
            <FadeText x={x + 65} y="138" textAnchor="middle" fill={INK.text} fontSize="12.5" fontWeight="700" delay={d + 0.15}>
              {s.label}
            </FadeText>
            {i === 1 ? (
              <Typewriter x={x + 65} y={155} textAnchor="middle" fill={tone(70)} fontSize="10" fontFamily="monospace" text="[0.23, -0.8, ...]" delay={d + 0.4} />
            ) : (
              <FadeText x={x + 65} y="155" textAnchor="middle" fill={INK.muted} fontSize="10" delay={d + 0.2}>
                {s.sub}
              </FadeText>
            )}
            {i < 3 && <FlowDots path={`M${x + 134},122 L${x + 186},122`} count={2} dur={1} r={3} color={c} delay={d + 0.4} />}
          </g>
        );
      })}
      <ConceptList
        x={110}
        y={200}
        dy={44}
        delay={1.2}
        fontSize={14}
        badge={30}
        items={[
          { icon: FileText, text: en ? "Each chunk becomes a numerical vector" : "Cada chunk se convierte en un vector numérico", color: c },
          { icon: Brain, text: en ? "Similar vectors = similar meaning" : "Vectores similares = significado similar", color: BLUE },
          { icon: Zap, text: en ? "Semantic search: find by meaning, not words" : "Búsqueda semántica: encontrar por significado, no palabras", color: GOLD },
        ]}
      />
      {/* Mini vector space */}
      <Card x={150} y={330} w={500} h={140} r={12} delay={1.6} stroke={INK.stroke} fill={INK.panel} />
      {clusters.map((cl, ci) =>
        offs.map(([dx, dy], k) => (
          <m.circle
            key={`${ci}-${k}`}
            cx={cl.x + dx}
            cy={cl.y + dy}
            r="4.5"
            fill={cl.color}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ ...SPRING, delay: 1.8 + ci * 0.15 + k * 0.04 }}
          />
        ))
      )}
      {clusters.map((cl, ci) => (
        <FadeText key={cl.label} x={cl.x} y={cl.y - 26} textAnchor="middle" fill={cl.color} fontSize="11" fontWeight="700" delay={2 + ci * 0.15}>
          {cl.label}
        </FadeText>
      ))}
      {offs.slice(0, 3).map(([dx, dy], k) => (
        <DrawLine key={k} x1={q.x} y1={q.y} x2={clusters[2].x + dx} y2={clusters[2].y + dy} stroke={tone(66)} strokeWidth="1.5" strokeDasharray="3 3" delay={2.8 + k * 0.12} duration={0.4} />
      ))}
      <Reveal delay={2.6} from="scale" spring>
        <m.circle
          cx={q.x}
          cy={q.y}
          r="7"
          fill={tone(66)}
          stroke={INK.text}
          strokeWidth="1.5"
          animate={reduced ? undefined : { r: [7, 9, 7] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <text x={q.x} y={q.y + 30} textAnchor="middle" fill={INK.text} fontSize="11.5">
          {en ? "“how much does it cost?”" : "“¿cuánto cuesta?”"}
        </text>
      </Reveal>
    </g>
  );
}

/* ───────────── 5. The complete RAG pipeline ───────────── */

function Arrowhead({ x, y, dir, color }: { x: number; y: number; dir: "right" | "down" | "left"; color: string }) {
  const rot = dir === "right" ? 0 : dir === "down" ? 90 : 180;
  return <path d="M-5,-5 L4,0 L-5,5 Z" fill={color} transform={`translate(${x},${y}) rotate(${rot})`} />;
}

function RagSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const nodes: { x: number; y: number; icon: LucideIcon; label: string; color: string }[] = [
    { x: 80, y: 100, icon: MessageCircleQuestion, label: en ? "User question" : "Pregunta usuario", color: GREEN },
    { x: 310, y: 100, icon: Search, label: en ? "Search chunks" : "Buscar chunks", color: c },
    { x: 540, y: 100, icon: FileText, label: "Top 5 chunks", color: c },
    { x: 540, y: 230, icon: Brain, label: en ? "LLM + context" : "LLM + contexto", color: BLUE },
    { x: 310, y: 230, icon: MessageSquare, label: en ? "Grounded answer" : "Respuesta anclada", color: GREEN },
  ];
  const main = "M170,130 L630,130 L630,260 L400,260";
  return (
    <g>
      <SlideTitle>{en ? "RAG Pipeline Complete" : "Pipeline RAG Completo"}</SlideTitle>
      <DrawPath d={main} stroke={tone(36)} strokeWidth="2.5" delay={0.3} duration={1.6} />
      {/* Indexing feeds the search once, ahead of time */}
      <Reveal delay={1.4}>
        <path d="M260,250 C300,250 330,210 360,164" fill="none" stroke={tone(45)} strokeWidth="2" strokeDasharray="5 5" />
      </Reveal>
      <FlowDots path={main} count={4} dur={4} r={4} color={tone(68)} delay={1.8} />
      {nodes.map((n, i) => {
        const d = 0.2 + i * 0.22;
        return (
          <g key={n.label}>
            <Card x={n.x} y={n.y} w={180} h={60} r={12} delay={d} stroke={n.color} fill={tone(7)} />
            <IconBadge icon={n.icon} x={n.x + 26} y={n.y + 30} size={30} color={n.color} delay={d + 0.1} ripple={false} />
            <FadeText x={n.x + 48} y={n.y + 35} fill={INK.text} fontSize="12" fontWeight="700" delay={d + 0.15}>
              {n.label}
            </FadeText>
          </g>
        );
      })}
      <Reveal delay={1.2}>
        <Arrowhead x={302} y={130} dir="right" color={tone(50)} />
        <Arrowhead x={532} y={130} dir="right" color={tone(50)} />
        <Arrowhead x={630} y={224} dir="down" color={tone(50)} />
        <Arrowhead x={498} y={260} dir="left" color={tone(50)} />
      </Reveal>
      <Card x={80} y={230} w={180} h={60} r={12} delay={1.3} stroke={GOLD} fill={tone(7)}>
        <Database x={98} y={248} width={24} height={24} color={GOLD} />
        <text x="134" y="256" fill={INK.text} fontSize="12" fontWeight="700">
          {en ? "Chunk index" : "Índice de chunks"}
        </text>
        <text x="134" y="274" fill={INK.muted} fontSize="10.5">
          {en ? "built beforehand" : "creado de antemano"}
        </text>
      </Card>
      {!reduced && (
        <m.rect
          x={76}
          y={226}
          width={188}
          height={68}
          rx={14}
          fill="none"
          stroke={GOLD}
          strokeWidth="1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 2 }}
        />
      )}
      <FadeText x="400" y="350" textAnchor="middle" fill={c} fontSize="15" fontWeight="700" delay={1.8}>
        {en ? "Chunking is the foundation of the entire RAG pipeline" : "El chunking es la base de todo el pipeline RAG"}
      </FadeText>
      <Reveal delay={2.1}>
        <line x1="190" y1="402" x2="230" y2="402" stroke={tone(50)} strokeWidth="2" strokeDasharray="5 5" />
        <text x="240" y="406" fill={INK.body} fontSize="12.5">
          {en ? "Indexing (once)" : "Indexación (una vez)"}
        </text>
        <line x1="430" y1="402" x2="470" y2="402" stroke={tone(50)} strokeWidth="2.5" />
        <text x="480" y="406" fill={INK.body} fontSize="12.5">
          {en ? "Query (every question)" : "Consulta (cada pregunta)"}
        </text>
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
          { icon: Scissors, text: en ? "Split documents into processable fragments" : "Dividir documentos en fragmentos procesables", color: c },
          { icon: Brain, text: en ? "Semantic chunks: by meaning, not size" : "Chunks semánticos: por significado, no por tamaño", color: BLUE },
          { icon: Ruler, text: en ? "200-500 tokens is the typical ideal range" : "200-500 tokens es el rango ideal típico", color: GOLD },
          { icon: Link2, text: en ? "Overlap prevents information loss" : "Overlap previene pérdida de información", color: PURPLE },
          { icon: Search, text: en ? "Fundamental for RAG to work well" : "Fundamental para que RAG funcione bien", color: GREEN },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
