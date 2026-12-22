import { m } from "./kit/motion";
import {
  BarChart3,
  Brain,
  Camera,
  Car,
  CheckCircle2,
  Cpu,
  Drama,
  Eye,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  Mic,
  Ruler,
  Scale,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Type,
  Upload,
  Video,
  Volume2,
  Wand2,
  XCircle,
  Zap,
  Download,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  DrawLine,
  FadeText,
  FlowDots,
  IconBadge,
  IconCardGrid,
  INK,
  LessonDeck,
  Neuron,
  Reveal,
  SlideTitle,
  Timeline,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const ORANGE = "hsl(28,80%,60%)";
const RED = "hsl(0,65%,60%)";
const TEAL = "hsl(180,55%,52%)";

export function LearnMultimodalidad() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Native Multimodality" : "Multimodalidad Nativa"}
      subtitle={en ? "AI that understands text, image, audio and video directly" : "IA que comprende texto, imagen, audio y video directamente"}
      hue={280}
      sat={60}
      slides={[WhatSlide, TimelineSlide, NativeSlide, UsesSlide, OmniSlide, ChallengesSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. Four kinds of signal flow into one brain ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const cx = 400;
  const cy = 215;
  const mods: { x: number; y: number; icon: LucideIcon; label: string; color: string }[] = [
    { x: 190, y: 120, icon: Type, label: en ? "Text" : "Texto", color: BLUE },
    { x: 610, y: 120, icon: Eye, label: en ? "Image" : "Imagen", color: GREEN },
    { x: 190, y: 310, icon: Mic, label: "Audio", color: GOLD },
    { x: 610, y: 310, icon: Video, label: "Video", color: ORANGE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What is Multimodality?" : "¿Qué es Multimodalidad?"}</SlideTitle>
      {mods.map((md, i) => (
        <g key={md.label}>
          <DrawLine x1={md.x} y1={md.y} x2={cx} y2={cy} stroke={tone(30)} strokeWidth="1.8" strokeDasharray="5 4" delay={0.6 + i * 0.15} duration={0.5} />
          <FlowDots path={`M${md.x},${md.y} L${cx},${cy}`} count={3} dur={1.8} r={3.5} color={md.color} delay={1.2 + i * 0.2} />
        </g>
      ))}
      <Neuron x={cx} y={cy} r={56} delay={0.2}>
        <Brain x={cx - 22} y={cy - 22} width={44} height={44} color={c} />
      </Neuron>
      {mods.map((md, i) => (
        <g key={md.label}>
          <IconBadge icon={md.icon} x={md.x} y={md.y} size={48} color={md.color} delay={0.4 + i * 0.2} />
          <FadeText x={md.x} y={md.y + (md.y < cy ? -34 : 46)} textAnchor="middle" fill={INK.text} fontSize="13" fontWeight="700" delay={0.6 + i * 0.2}>
            {md.label}
          </FadeText>
        </g>
      ))}
      <ConceptList
        x={210}
        y={410}
        delay={1.6}
        fontSize={15}
        items={[{ icon: Globe, text: en ? "One model for everything (not separate models)" : "Un solo modelo para todo (no modelos separados)", color: c }]}
      />
    </g>
  );
}

/* ───────────── 1. Evolution: each year adds senses ───────────── */

function TimelineSlide() {
  const { en } = useDeck();
  const rows: { icons: LucideIcon[]; color: string }[] = [
    { icons: [Type], color: INK.muted },
    { icons: [Type, ImageIcon], color: BLUE },
    { icons: [Type, ImageIcon, Mic, Video], color: "hsl(280,60%,66%)" },
    { icons: [Mic, Type, ImageIcon, Zap], color: GREEN },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Evolution Timeline" : "Evolución Temporal"}</SlideTitle>
      <Timeline
        x={120}
        y={110}
        dy={82}
        stagger={0.35}
        items={[
          { year: "2020", title: "GPT-3", desc: en ? "Text only" : "Solo texto", color: rows[0].color, icon: Type },
          { year: "2023", title: "GPT-4V", desc: en ? "Text + Images" : "Texto + Imágenes", color: rows[1].color, icon: ImageIcon },
          { year: "2024", title: "Gemini 1.5", desc: en ? "Text + Image + Audio + Video" : "Texto + Imagen + Audio + Video", color: rows[2].color, icon: Layers },
          { year: "2024", title: "GPT-4o", desc: en ? "Voice, text and image in real time" : "Voz, texto e imagen en tiempo real", color: rows[3].color, icon: Mic },
        ]}
      />
      {rows.map((r, i) =>
        r.icons.map((Icon, k) => (
          <Reveal key={`${i}-${k}`} delay={0.6 + i * 0.35 + k * 0.1} from="scale" spring>
            <rect x={540 + k * 46} y={110 + i * 82 - 17} width="34" height="34" rx="9" fill={INK.panelHi} stroke={r.color} />
            <Icon x={548 + k * 46} y={110 + i * 82 - 9} width={18} height={18} color={r.color} />
          </Reveal>
        ))
      )}
      <FadeText x="400" y="456" textAnchor="middle" fill={INK.muted} fontSize="13" delay={2}>
        {en ? "Future: touch, smell, IoT sensors" : "Futuro: tacto, olfato, sensores IoT"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Native vs pipeline: the signal loses its color in the chain ───────────── */

function Chain({ x, y, w, gap, labels, color, dur, fade, delay }: { x: number; y: number; w: number; gap: number; labels: string[]; color: string; dur: number; fade: boolean; delay: number }) {
  const { reduced } = useDeck();
  const end = x + labels.length * w + (labels.length - 1) * gap;
  return (
    <g>
      {labels.map((l, i) => (
        <Reveal key={i} delay={delay + i * 0.12} from="left">
          <rect x={x + i * (w + gap)} y={y} width={w} height={30} rx={7} fill={INK.panelHi} stroke={INK.stroke} />
          <text x={x + i * (w + gap) + w / 2} y={y + 19} textAnchor="middle" fill={INK.body} fontSize="10.5" fontWeight="700">
            {l}
          </text>
        </Reveal>
      ))}
      {!reduced && (
        <m.circle
          cy={y + 42}
          r="6"
          initial={{ cx: x + 8, fill: color, opacity: 0 }}
          animate={{ cx: [x + 8, end - 8], fill: fade ? [color, color, INK.dim] : [color, color, color], opacity: [0, 1, 1, 0] }}
          transition={{ duration: dur, repeat: Infinity, repeatDelay: 0.6, delay: delay + 0.8, ease: "linear" }}
        />
      )}
    </g>
  );
}

function NativeSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Native vs Pipeline" : "Nativo vs Pipeline"}</SlideTitle>
      <Card x={40} y={86} w={350} h={196} r={14} delay={0.2} stroke="hsl(0,40%,32%)" fill="hsl(0,25%,7%)">
        <XCircle x={150} y={100} width={20} height={20} color={RED} />
        <text x="178" y="116" fill={RED} fontSize="15" fontWeight="800">
          Pipeline
        </text>
      </Card>
      <Chain x={53} y={136} w={60} gap={6} labels={["Audio", "Whisper", en ? "Text" : "Texto", "GPT", en ? "Text" : "Texto"]} color={GOLD} dur={3.4} fade delay={0.4} />
      <FadeText x="215" y="214" textAnchor="middle" fill="hsl(0,50%,65%)" fontSize="12" delay={1.4}>
        {en ? "Loses tone, emotion, nuance" : "Pierde tono, emoción, matices"}
      </FadeText>
      <FadeText x="215" y="240" textAnchor="middle" fill={INK.muted} fontSize="12" delay={1.5}>
        {en ? "High latency" : "Alta latencia"}
      </FadeText>

      <Card x={410} y={86} w={350} h={196} r={14} delay={0.5} stroke="hsl(140,40%,32%)" fill="hsl(140,25%,7%)">
        <CheckCircle2 x={530} y={100} width={20} height={20} color={GREEN} />
        <text x="558" y="116" fill={GREEN} fontSize="15" fontWeight="800">
          {en ? "Native" : "Nativo"}
        </text>
      </Card>
      <Chain x={430} y={136} w={96} gap={10} labels={["Audio", en ? "Model" : "Modelo", en ? "Response" : "Respuesta"]} color={GOLD} dur={1.2} fade={false} delay={0.7} />
      <FadeText x="585" y="214" textAnchor="middle" fill={GREEN} fontSize="12" delay={1.6}>
        {en ? "Captures tone, sarcasm, emotion" : "Capta tono, sarcasmo, emoción"}
      </FadeText>
      <FadeText x="585" y="240" textAnchor="middle" fill={INK.muted} fontSize="12" delay={1.7}>
        {en ? "Low latency" : "Baja latencia"}
      </FadeText>
      <ConceptList
        x={150}
        y={338}
        dy={54}
        delay={1.9}
        fontSize={15}
        items={[
          { icon: Brain, text: en ? "Native = processes the signal directly" : "Nativo = procesa la señal directamente", color: "hsl(280,60%,66%)" },
          { icon: Zap, text: en ? "No intermediate conversion = faster and more accurate" : "Sin conversión intermedia = más rápido y preciso", color: GOLD },
        ]}
      />
    </g>
  );
}

/* ───────────── 3. Use cases ───────────── */

function UsesSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Use Cases" : "Casos de Uso"}</SlideTitle>
      <IconCardGrid
        x={50}
        y={84}
        h={100}
        items={[
          { icon: Camera, text: en ? "Describe and analyze photos ('what's here?')" : "Describir y analizar fotos ('¿qué hay aquí?')", color: BLUE },
          { icon: Mic, text: en ? "Transcribe and analyze meetings with tone" : "Transcribir y analizar reuniones con tono", color: GOLD },
          { icon: Video, text: en ? "Summarize YouTube videos with timestamps" : "Resumir videos de YouTube con timestamps", color: RED },
          { icon: Stethoscope, text: en ? "Analyze X-rays and medical exams" : "Analizar radiografías y exámenes médicos", color: GREEN },
          { icon: Car, text: en ? "Autonomous driving: see + decide in real-time" : "Conducción autónoma: ver + decidir en tiempo real", color: ORANGE },
          { icon: Wand2, text: en ? "Edit images with text instructions" : "Editar imágenes con instrucciones de texto", color: "hsl(280,60%,66%)" },
        ]}
      />
    </g>
  );
}

/* ───────────── 4. Omni models: many inputs, many outputs ───────────── */

function OmniSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const inputs: LucideIcon[] = [Type, ImageIcon, Mic, Video, FileText];
  const outputs: LucideIcon[] = [Type, ImageIcon, Volume2];
  const my = 146;
  return (
    <g>
      <SlideTitle>{en ? "Omni Models" : "Modelos Omni"}</SlideTitle>
      <FadeText x="160" y="96" textAnchor="middle" fill={INK.muted} fontSize="11.5" fontWeight="700" delay={0.2}>
        INPUT
      </FadeText>
      <FadeText x="630" y="96" textAnchor="middle" fill={INK.muted} fontSize="11.5" fontWeight="700" delay={0.2}>
        OUTPUT
      </FadeText>
      {inputs.map((Icon, i) => {
        const x = 70 + i * 45;
        return (
          <g key={i}>
            <FlowDots path={`M${x},${my + 18} Q${x},${my + 52} 360,${my}`} count={1} dur={1.6} r={2.8} color={c} delay={1 + i * 0.15} />
            <IconBadge icon={Icon} x={x} y={my} size={36} color={BLUE} delay={0.3 + i * 0.1} ripple={false} />
          </g>
        );
      })}
      <Neuron x={400} y={my} r={42} delay={0.6}>
        <text x="400" y={my + 7} textAnchor="middle" fill={tone(76)} fontSize="20" fontWeight="900">
          Omni
        </text>
      </Neuron>
      {outputs.map((Icon, i) => {
        const x = 570 + i * 60;
        return (
          <g key={i}>
            <FlowDots path={`M440,${my} Q${x},${my + 52} ${x},${my + 18}`} count={1} dur={1.6} r={2.8} color={GREEN} delay={1.6 + i * 0.15} />
            <IconBadge icon={Icon} x={x} y={my} size={36} color={GREEN} delay={0.9 + i * 0.12} ripple={false} />
          </g>
        );
      })}
      <ConceptList
        x={110}
        y={236}
        dy={40}
        delay={1.2}
        fontSize={13.5}
        badge={28}
        stagger={0.12}
        items={[
          { icon: Globe, text: en ? "GPT-4o: 'o' for Omni — multimodal input and output" : "GPT-4o: 'o' de Omni — input y output multimodal", color: c },
          { icon: Download, text: en ? "Input: text + image + audio + video + files" : "Input: texto + imagen + audio + video + archivos", color: BLUE },
          { icon: Upload, text: en ? "Output: text + image + generated audio" : "Output: texto + imagen + audio generado", color: GREEN },
          { icon: Drama, text: en ? "Generates voices with specific emotions" : "Genera voces con emociones específicas", color: GOLD },
          { icon: ImageIcon, text: en ? "Generates images integrated in conversation" : "Genera imágenes integradas en la conversación", color: ORANGE },
          { icon: Sparkles, text: en ? "The future: everything in a single unified model" : "El futuro: todo en un solo modelo unificado", color: TEAL },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Challenges, with a skill radar that never stays balanced ───────────── */

function ChallengesSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const cx = 645;
  const cy = 280;
  const R = 78;
  const axes = [en ? "Text" : "Texto", en ? "Image" : "Imagen", "Video", en ? "Reasoning" : "Razonamiento", "Audio"];
  const angle = (i: number) => ((-90 + i * 72) * Math.PI) / 180;
  const pt = (i: number, v: number) => [cx + Math.cos(angle(i)) * R * v, cy + Math.sin(angle(i)) * R * v];
  const poly = (vals: number[]) => "M" + vals.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(",")).join(" L") + " Z";
  const shapes = [
    [0.9, 0.5, 0.45, 0.8, 0.6],
    [0.55, 0.9, 0.7, 0.6, 0.5],
    [0.65, 0.55, 0.5, 0.7, 0.92],
  ];
  return (
    <g>
      <SlideTitle>{en ? "Challenges" : "Desafíos"}</SlideTitle>
      <ConceptList
        x={70}
        y={120}
        dy={64}
        delay={0.3}
        fontSize={12.5}
        items={[
          { icon: Cpu, text: en ? "Requires enormous compute power (GPU clusters)" : "Requiere enorme poder de cómputo (GPU clusters)", color: ORANGE },
          { icon: BarChart3, text: en ? "Training data: aligning modalities is difficult" : "Datos de entrenamiento: alinear modalidades es difícil", color: BLUE },
          { icon: Scale, text: en ? "Balance: being good at EVERYTHING is harder than one" : "Balance: ser bueno en TODO es más difícil que en uno", color: GOLD },
          { icon: ShieldAlert, text: en ? "Security: multimodal attacks (image+text)" : "Seguridad: ataques multimodales (imagen+texto)", color: RED },
          { icon: Ruler, text: en ? "Evaluation: how to measure cross-modal quality?" : "Evaluación: ¿cómo medir calidad cross-modal?", color: GREEN },
        ]}
      />
      {[0.33, 0.66, 1].map((lvl, k) => (
        <Reveal key={lvl} delay={0.6 + k * 0.1} from="scale">
          <path d={poly([lvl, lvl, lvl, lvl, lvl])} fill="none" stroke={INK.stroke} strokeWidth="1" />
        </Reveal>
      ))}
      {axes.map((a, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.2);
        const anchor = Math.abs(lx - cx) < 4 ? "middle" : lx > cx ? "start" : "end";
        return (
          <g key={a}>
            <DrawLine x1={cx} y1={cy} x2={x} y2={y} stroke={INK.stroke} strokeWidth="1" delay={0.8 + i * 0.05} duration={0.4} />
            <FadeText x={lx} y={ly + 4} textAnchor={anchor} fill={INK.muted} fontSize="11.5" fontWeight="700" delay={1 + i * 0.05}>
              {a}
            </FadeText>
          </g>
        );
      })}
      <m.path
        fill={tone(50, 0.25)}
        stroke={c}
        strokeWidth="2"
        initial={{ d: poly(shapes[0]), opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { d: [poly(shapes[0]), poly(shapes[1]), poly(shapes[2]), poly(shapes[0])], opacity: 1 }}
        transition={{ opacity: { delay: 1.2, duration: 0.5 }, d: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.4 } }}
      />
      <FadeText x={cx} y="420" textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={1.6}>
        {en ? "Improving one sense can hurt another" : "Mejorar un sentido puede empeorar otro"}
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
          { icon: Globe, text: en ? "One model understanding text, image, audio and video" : "Un modelo que entiende texto, imagen, audio y video", color: c },
          { icon: Brain, text: en ? "Processes signals directly (no conversion)" : "Procesa directamente las señales (no conversión)", color: BLUE },
          { icon: Zap, text: en ? "Lower latency: no chain of separate models" : "Menor latencia: no encadena modelos separados", color: GOLD },
          { icon: Sparkles, text: en ? "The trend: everything in a single Omni model" : "La tendencia: todo en un solo modelo Omni", color: TEAL },
          { icon: TrendingUp, text: en ? "GPT-4o and Gemini (2024) paved this path" : "GPT-4o y Gemini (2024) marcaron este camino", color: GREEN },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
