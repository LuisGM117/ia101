import { m } from "./kit/motion";
import { Brain, Briefcase, Calendar, Code, GraduationCap, Handshake, MessageCircle, MessagesSquare, PenLine, Rocket, Scale, Siren, Swords, ThumbsUp, Users, Zap } from "lucide-react";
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
  IconCardGrid,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  Typewriter,
  useDeck,
} from "./kit";

const BLUE = "hsl(215,75%,66%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,62%)";
const PURPLE = "hsl(270,60%,70%)";
const ORANGE = "hsl(25,85%,60%)";

export function LearnMomentoChatGPT() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "The ChatGPT Moment (2022)" : "El Momento ChatGPT (2022)"}
      subtitle={en ? "The day AI stopped being a lab matter" : "El día en que la IA dejó de ser cosa de laboratorio"}
      hue={160}
      sat={60}
      slides={[LaunchSlide, SpeedSlide, CompleteVsAnswerSlide, RecipeSlide, RaceSlide, ImpactSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. Launch day ───────────── */

function LaunchSlide() {
  const { en, tone, reduced } = useDeck();
  const answer = en
    ? ["Black holes are places where gravity", "is so strong that not even light", "can escape..."]
    : ["Los agujeros negros son lugares donde", "la gravedad es tan fuerte que ni la", "luz puede escapar..."];
  return (
    <g>
      <SlideTitle>{en ? "November 30, 2022" : "30 de Noviembre de 2022"}</SlideTitle>
      {/* A chat window that writes its answer line by line */}
      <Card x={50} y={82} w={430} h={300} r={16} delay={0.2} stroke={tone(45)} fill="hsl(0,0%,8%)" glow />
      {[RED, GOLD, tone(55)].map((c, i) => (
        <Reveal key={c} delay={0.4 + i * 0.08} from="scale">
          <circle cx={74 + i * 18} cy={104} r="5" fill={c} />
        </Reveal>
      ))}
      <Reveal delay={0.7} from="right" spring>
        <rect x="150" y="130" width="306" height="38" rx="16" fill="hsl(215,45%,32%)" />
        <text x="303" y="154" textAnchor="middle" fill="hsl(0,0%,97%)" fontSize="13">
          {en ? "Explain black holes to me" : "Explícame los agujeros negros"}
        </text>
      </Reveal>
      <Reveal delay={1.4} from="left" spring>
        <rect x="74" y="188" width="330" height="96" rx="16" fill={tone(15)} stroke={tone(35)} />
      </Reveal>
      {answer.map((l, i) => (
        <Typewriter key={l} x={92} y={214 + i * 24} fill={INK.text} fontSize="13" text={l} delay={1.8 + i * 1.3} speed={30} />
      ))}
      <Reveal delay={0.6}>
        <rect x="74" y="326" width="382" height="36" rx="18" fill={INK.panelHi} stroke={INK.stroke} />
        <text x="94" y="349" fill={INK.dim} fontSize="13">
          {en ? "Type a message" : "Escribe un mensaje"}
        </text>
      </Reveal>
      {!reduced && <m.rect x={en ? 212 : 242} y="336" width="2" height="16" fill={tone(66)} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: 1 }} />}
      <ConceptList
        x={526}
        y={122}
        dy={62}
        delay={1}
        stagger={0.35}
        fontSize={13.5}
        badge={32}
        items={[
          { icon: Calendar, text: en ? "OpenAI launches ChatGPT" : "OpenAI lanza ChatGPT", color: tone(62) },
          { icon: Zap, text: en ? "Free, in the browser" : "Gratis, en el navegador", color: GOLD },
          { icon: MessageCircle, text: en ? "You just type to it" : "Solo hay que escribirle", color: BLUE },
          { icon: PenLine, text: en ? "As a “research preview”" : "Como «vista previa»", color: PURPLE },
        ]}
      />
      <FadeText x="400" y="432" textAnchor="middle" fill={tone(68)} fontSize="14.5" fontWeight="700" delay={3.4}>
        {en ? "For the first time, anyone could talk to a large model" : "Por primera vez, cualquiera podía conversar con un gran modelo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Race to 100 million users ───────────── */

function SpeedSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { name: "Instagram", months: 30, color: PURPLE },
    { name: "TikTok", months: 9, color: BLUE },
    { name: "ChatGPT", months: 2, color: tone(58) },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "Months to reach 100 million monthly users" : "Meses hasta llegar a 100 millones de usuarios al mes"}>{en ? "A Growth Record" : "Un Récord de Crecimiento"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 116 + i * 78;
        const w = r.months * 15;
        const d = 0.3 + i * 0.2;
        return (
          <g key={r.name}>
            <FadeText x="150" y={y + 31} textAnchor="end" fill={r.color} fontSize="16" fontWeight="800" delay={d}>
              {r.name}
            </FadeText>
            <rect x="166" y={y} width="450" height="48" rx="10" fill={INK.panel} />
            {/* The bar takes as long as the wait: ChatGPT arrives first */}
            <GrowBar x={166} y={y} w={w} h={48} r={10} fill={r.color} delay={0.6} duration={0.4 + r.months * 0.1} />
            <CountUp x={632} y={y + 31} fill={INK.text} fontSize="17" fontWeight="800" to={r.months} prefix="~" suffix={en ? " months" : " meses"} delay={0.6} duration={0.4 + r.months * 0.1} />
          </g>
        );
      })}
      <FadeText x="400" y="372" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={2}>
        {en ? "UBS estimate (February 2023), with Similarweb and Sensor Tower data" : "Estimación de UBS (febrero de 2023), con datos de Similarweb y Sensor Tower"}
      </FadeText>
      <Reveal delay={2.6} from="scale" spring>
        <Pulse scale={1.03} duration={2.4}>
          <rect x="150" y="396" width="500" height="50" rx="25" fill={tone(10)} stroke={tone(50)} />
          <text x="400" y="427" textAnchor="middle" fill={tone(72)} fontSize="15" fontWeight="800">
            {en ? "The fastest-growing app up to that point" : "La app de crecimiento más rápido hasta entonces"}
          </text>
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. Completing text is not the same as answering ───────────── */

function CompleteVsAnswerSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const sides = [
    {
      x: 40,
      name: "GPT-3 (2020)",
      tag: en ? "Continues the text" : "Continúa el texto",
      color: RED,
      fill: "hsl(0,25%,7%)",
      lines: en
        ? ["“Explain gravity to a", "6-year-old. Explain relativity", "to a 6-year-old. Explain the", "big bang to a 6-year-old...”"]
        : ["«Explica la gravedad a un niño", "de 6 años. Explica la relatividad", "a un niño de 6 años. Explica el", "big bang a un niño de 6 años...»"],
    },
    {
      x: 420,
      name: "InstructGPT (2022)",
      tag: en ? "Follows the instruction" : "Sigue la instrucción",
      color: c,
      fill: tone(7),
      lines: en
        ? ["“Some people traveled to the", "Moon in a big rocket. They", "walked on it, took photos and", "came back to tell us about it.”"]
        : ["«Unas personas viajaron a la", "Luna en un cohete enorme.", "Caminaron por ella, tomaron", "fotos y volvieron a contarlo.»"],
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Completing Is Not Answering" : "Completar No Es Responder"}</SlideTitle>
      <Card x={130} y={76} w={540} h={48} r={24} delay={0.2} stroke={BLUE}>
        <text x="400" y="106" textAnchor="middle" fill={INK.text} fontSize="14" fontWeight="700">
          {en ? "“Explain the Moon landing to a 6-year-old”" : "«Explica la llegada a la Luna a un niño de 6 años»"}
        </text>
      </Card>
      {sides.map((s, i) => {
        const d = 0.8 + i * 0.9;
        const path = `M400,124 C400,150 ${s.x + 170},130 ${s.x + 170},158`;
        return (
          <g key={s.name}>
            <DrawPath d={path} stroke={s.color} strokeWidth="2" delay={d} duration={0.5} />
            <FlowDots path={path} count={1} dur={1.4} color={s.color} delay={d + 0.6} />
            <Card x={s.x} y={158} w={340} h={200} r={14} delay={d + 0.2} stroke={s.color} fill={s.fill} />
            <FadeText x={s.x + 170} y="186" textAnchor="middle" fill={s.color} fontSize="15" fontWeight="800" delay={d + 0.4}>
              {s.name}
            </FadeText>
            <FadeText x={s.x + 170} y="206" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={d + 0.5}>
              {s.tag}
            </FadeText>
            {s.lines.map((l, k) => (
              <Typewriter key={l} x={s.x + 28} y={242 + k * 26} fill={INK.text} fontSize="13.5" text={l} delay={d + 0.8 + k * 0.75} speed={42} />
            ))}
          </g>
        );
      })}
      <FadeText x="400" y="390" textAnchor="middle" fill={INK.muted} fontSize="12" delay={3}>
        {en ? "Adapted from OpenAI's InstructGPT announcement (January 2022)" : "Adaptado del anuncio de InstructGPT de OpenAI (enero de 2022)"}
      </FadeText>
      <FadeText x="400" y="432" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={5}>
        {en ? "Raters preferred a 1.3B InstructGPT over the 175B GPT-3" : "Los evaluadores prefirieron un InstructGPT de 1.3B al GPT-3 de 175B"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. The recipe ───────────── */

function RecipeSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const parts = [
    { icon: Brain, title: "GPT-3.5", lines: en ? ["A model trained on", "huge amounts of text"] : ["Un modelo entrenado", "con muchísimo texto"], color: BLUE },
    { icon: ThumbsUp, title: "RLHF", lines: en ? ["People rated its", "answers (phase 4)"] : ["Personas calificaron", "respuestas (fase 4)"], color: GOLD },
    { icon: MessagesSquare, title: "Chat", lines: en ? ["Simple, free and", "with conversation"] : ["Sencillo, gratis y", "con conversación"], color: PURPLE },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "GPT-3 had been around since 2020. What was missing?" : "GPT-3 existía desde 2020. ¿Qué faltaba?"}>{en ? "The Recipe" : "La Receta"}</SlideTitle>
      {parts.map((p, i) => {
        const cx = 150 + i * 250;
        const d = 0.3 + i * 0.4;
        const path = `M${cx},238 C${cx},290 400,268 400,318`;
        return (
          <g key={p.title}>
            <Card x={cx - 104} y={104} w={208} h={134} r={14} delay={d} stroke={p.color} />
            <IconBadge icon={p.icon} x={cx - 66} y={142} size={40} color={p.color} delay={d + 0.1} ripple={false} />
            <FadeText x={cx - 32} y="148" fill={p.color} fontSize="17" fontWeight="900" delay={d + 0.2}>
              {p.title}
            </FadeText>
            {p.lines.map((l, k) => (
              <FadeText key={l} x={cx} y={192 + k * 20} textAnchor="middle" fill={INK.body} fontSize="13" delay={d + 0.3 + k * 0.05}>
                {l}
              </FadeText>
            ))}
            {i < 2 && (
              <FadeText x={cx + 125} y="180" textAnchor="middle" fill={INK.muted} fontSize="26" fontWeight="800" delay={d + 0.4}>
                +
              </FadeText>
            )}
            <DrawPath d={path} stroke={p.color} strokeWidth="2" delay={1.6 + i * 0.15} duration={0.6} />
            <FlowDots path={path} count={2} dur={1.8} color={p.color} delay={2.2 + i * 0.2} />
          </g>
        );
      })}
      <Reveal delay={2.4} from="scale" spring>
        <Pulse scale={1.04} duration={2.4} delay={3}>
          <rect x="270" y="318" width="260" height="66" rx="18" fill={tone(13)} stroke={tone(58)} strokeWidth="2" />
          <Rocket x={296} y={337} width={28} height={28} color={c} />
          <text x="424" y="360" textAnchor="middle" fill={tone(78)} fontSize="22" fontWeight="900">
            ChatGPT
          </text>
        </Pulse>
      </Reveal>
      <FadeText x="400" y="432" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3}>
        {en ? "The breakthrough was making it useful and easy, not just bigger" : "El salto fue hacerlo útil y fácil de usar, no solo más grande"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The race ───────────── */

function RaceSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle sub={en ? "The twelve months that followed" : "Los doce meses siguientes"}>{en ? "The Race Begins" : "Empieza la Carrera"}</SlideTitle>
      <Timeline
        x={90}
        y={118}
        dy={66}
        delay={0.2}
        stagger={0.4}
        items={[
          { year: en ? "Dec 22" : "Dic 22", icon: Siren, title: en ? "“Code red” at Google" : "«Código rojo» en Google", desc: en ? "Management reorganizes teams to respond, per The New York Times" : "La dirección reorganiza equipos para responder, según The New York Times", color: RED },
          { year: "Feb 23", icon: Swords, title: en ? "Bard, Bing Chat and Llama" : "Bard, Bing Chat y Llama", desc: en ? "Google, Microsoft and Meta make their move within weeks" : "Google, Microsoft y Meta mueven ficha en cuestión de semanas", color: BLUE },
          { year: "Mar 23", icon: Brain, title: en ? "GPT-4 and Claude, on the same day" : "GPT-4 y Claude, el mismo día", desc: en ? "March 14: OpenAI and Anthropic" : "14 de marzo: OpenAI y Anthropic", color: tone(62) },
          { year: en ? "Jul 23" : "Jul 23", icon: Handshake, title: "Llama 2", desc: en ? "Meta opens the weights for commercial use" : "Meta abre los pesos también para uso comercial", color: ORANGE },
          { year: en ? "Dec 23" : "Dic 23", icon: Rocket, title: "Gemini", desc: en ? "Google presents its multimodal family" : "Google presenta su familia multimodal", color: PURPLE },
        ]}
      />
      <FadeText x="400" y="454" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.8}>
        {en ? "What used to take years started to happen in months" : "Lo que antes tardaba años empezó a pasar en meses"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Impact ───────────── */

function ImpactSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "What It Changed" : "Qué Cambió"}</SlideTitle>
      <Card x={125} y={74} w={550} h={102} r={16} delay={0.1} stroke={tone(50)} fill={tone(9)} glow />
      <CountUp x={400} y={126} textAnchor="middle" fill={tone(70)} fontSize="42" fontWeight="900" to={900} suffix={en ? " million" : " millones"} delay={0.3} duration={2} />
      <FadeText x="400" y="156" textAnchor="middle" fill={INK.body} fontSize="13" delay={0.8}>
        {en ? "people use ChatGPT every week (OpenAI, February 2026)" : "de personas usan ChatGPT cada semana (OpenAI, febrero de 2026)"}
      </FadeText>
      <IconCardGrid
        x={50}
        y={194}
        w={342}
        h={98}
        gapX={16}
        gapY={12}
        delay={1}
        stagger={0.3}
        fontSize={13}
        items={[
          { icon: Briefcase, title: en ? "Work" : "Trabajo", text: en ? "Writing, summarizing and translating by asking" : "Redactar, resumir y traducir con solo pedirlo", color: BLUE },
          { icon: Code, title: en ? "Programming" : "Programación", text: en ? "Assistants that write and review code" : "Asistentes que escriben y revisan código", color: tone(62) },
          { icon: GraduationCap, title: en ? "Education" : "Educación", text: en ? "A tutor on call, and doubts about homework" : "Un tutor siempre a mano, y dudas con los deberes", color: GOLD },
          { icon: Scale, title: en ? "Debate" : "Debate", text: en ? "Copyright, jobs, errors and privacy" : "Derechos de autor, empleo, errores y privacidad", color: RED },
        ]}
      />
      <FadeText x="400" y="440" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.6}>
        {en ? "AI went from research topic to everyday tool" : "La IA pasó de tema de investigación a herramienta diaria"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card x={60} y={74} w={680} h={356} r={20} delay={0.1} fill={tone(6, 0.85)} />
      <ConceptList
        x={108}
        y={114}
        dy={55}
        delay={0.4}
        fontSize={15}
        items={[
          { icon: Calendar, text: en ? "ChatGPT launched on November 30, 2022" : "ChatGPT salió el 30 de noviembre de 2022", color: tone(62) },
          { icon: Users, text: en ? "~100 million monthly users in two months" : "~100 millones de usuarios al mes en dos meses", color: BLUE },
          { icon: Brain, text: en ? "The technology already existed: GPT-3 is from 2020" : "La tecnología ya existía: GPT-3 es de 2020", color: PURPLE },
          { icon: ThumbsUp, text: en ? "RLHF taught it to follow instructions" : "Con RLHF aprendió a seguir instrucciones", color: GOLD },
          { icon: MessagesSquare, text: en ? "A free chat put it in everyone's hands" : "Un chat gratis lo puso al alcance de cualquiera", color: ORANGE },
          { icon: Swords, text: en ? "It started the race we are still in" : "Empezó la carrera en la que seguimos hoy", color: RED },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
