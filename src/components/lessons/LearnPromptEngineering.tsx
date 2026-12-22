import { m } from "./kit/motion";
import { ArrowRight, Check, ClipboardList, Eye, Footprints, Lightbulb, ListChecks, PenLine, Play, RefreshCw, Search, Target, Wrench, X } from "lucide-react";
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
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,62%)";
const PURPLE = "hsl(270,60%,70%)";
const ORANGE = "hsl(25,85%,60%)";

export function LearnPromptEngineering() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Prompt Engineering"
      subtitle={en ? "Asking well to get good answers" : "Pedir bien para obtener buenas respuestas"}
      hue={205}
      sat={75}
      slides={[WhatSlide, AnatomySlide, FewShotSlide, StepsSlide, IterateSlide, MistakesSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. Same model, two prompts ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      y: 78,
      h: 112,
      tag: en ? "Vague" : "Vago",
      color: RED,
      fill: "hsl(0,25%,7%)",
      ask: en ? ["Write about my dog"] : ["Escribe sobre mi perro"],
      out: en ? ["Dogs are wonderful animals that", "have lived with humans for", "thousands of years…"] : ["Los perros son animales", "maravillosos que acompañan al", "ser humano desde hace miles…"],
      d: 0.2,
    },
    {
      y: 214,
      h: 190,
      tag: en ? "Specific" : "Concreto",
      color: GREEN,
      fill: "hsl(140,25%,7%)",
      ask: en
        ? ["Write a notice for my neighbors:", "Toby, a brown beagle, got lost", "yesterday in the park.", "Friendly tone, 40 words max.", "End with my phone number."]
        : ["Escribe un aviso para mis vecinos:", "Toby, un beagle marrón, se perdió", "ayer en el parque.", "Tono amable, máximo 40 palabras.", "Termina con mi teléfono."],
      out: en
        ? ["LOST: TOBY", "Hi, neighbors! Toby, our brown", "beagle, got lost yesterday in", "the park. If you see him,", "please call us: [phone]"]
        : ["SE BUSCA A TOBY", "¡Hola, vecinos! Toby, nuestro", "beagle marrón, se perdió ayer", "en el parque. Si lo ven,", "llámennos, por favor: [teléfono]"],
      d: 1.8,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Same Model, Two Prompts" : "El Mismo Modelo, Dos Prompts"}</SlideTitle>
      {rows.map((r) => (
        <g key={r.tag}>
          <Card x={40} y={r.y} w={330} h={r.h} r={14} delay={r.d} stroke={tone(45)} />
          <FadeText x="60" y={r.y + 28} fill={r.color} fontSize="12.5" fontWeight="800" delay={r.d + 0.1}>
            {`PROMPT · ${r.tag.toUpperCase()}`}
          </FadeText>
          {r.ask.map((l, k) => (
            <Typewriter key={l} x={60} y={r.y + 56 + k * 24} fill={INK.text} fontSize="13.5" text={l} delay={r.d + 0.3 + k * 0.45} speed={60} />
          ))}
          <DrawPath d={`M376,${r.y + r.h / 2} L418,${r.y + r.h / 2}`} stroke={r.color} strokeWidth="2.5" delay={r.d + 0.8} duration={0.4} />
          <FlowDots path={`M376,${r.y + r.h / 2} L420,${r.y + r.h / 2}`} count={2} dur={1.2} color={r.color} delay={r.d + 1.2} />
          <Card x={430} y={r.y} w={330} h={r.h} r={14} delay={r.d + 1} stroke={r.color} fill={r.fill} />
          <FadeText x="450" y={r.y + 28} fill={INK.muted} fontSize="12.5" fontWeight="800" delay={r.d + 1.1}>
            {en ? "ANSWER" : "RESPUESTA"}
          </FadeText>
          {r.out.map((l, k) => (
            <FadeText key={l} x="450" y={r.y + 54 + k * 24} fill={INK.body} fontSize="13.5" delay={r.d + 1.3 + k * 0.2}>
              {l}
            </FadeText>
          ))}
        </g>
      ))}
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(70)} fontSize="14.5" fontWeight="700" delay={4}>
        {en ? "The AI can't read your mind: what you don't say, it makes up" : "La IA no te lee la mente: lo que no dices, lo supone"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The five parts of a prompt ───────────── */

function AnatomySlide() {
  const { en, tone, reduced } = useDeck();
  const parts = en
    ? [
        { tag: "Task", text: "Summarize this report in 5 points.", color: tone(64) },
        { tag: "Context", text: "It's for my boss: not technical, and has 2 minutes.", color: GOLD },
        { tag: "Format", text: "Bulleted list, one sentence per point.", color: PURPLE },
        { tag: "Example", text: "Like this: “Sales: up 12% thanks to the May campaign”.", color: ORANGE },
        { tag: "Limits", text: "If a figure is missing, say so. Don't make it up.", color: RED },
      ]
    : [
        { tag: "Tarea", text: "Resume este informe en 5 puntos.", color: tone(64) },
        { tag: "Contexto", text: "Es para mi jefa: no es técnica y tiene 2 minutos.", color: GOLD },
        { tag: "Formato", text: "Lista con viñetas, una frase por punto.", color: PURPLE },
        { tag: "Ejemplo", text: "Así: «Ventas: subieron 12% por la campaña de mayo».", color: ORANGE },
        { tag: "Límites", text: "Si falta un dato, dilo. No lo inventes.", color: RED },
      ];
  const n = parts.length;
  return (
    <g>
      <SlideTitle>{en ? "The Five Parts of a Good Prompt" : "Las Cinco Piezas de un Buen Prompt"}</SlideTitle>
      {parts.map((p, i) => {
        const y = 80 + i * 66;
        const d = 0.2 + i * 0.35;
        return (
          <g key={p.tag}>
            <Reveal delay={d} from="left" spring>
              <rect x="50" y={y + 7} width="122" height="38" rx="19" fill={INK.panelHi} stroke={p.color} strokeWidth="1.8" />
              <text x="111" y={y + 31} textAnchor="middle" fill={p.color} fontSize="14" fontWeight="800">
                {p.tag}
              </text>
            </Reveal>
            <DrawPath d={`M172,${y + 26} L196,${y + 26}`} stroke={p.color} strokeWidth="2" delay={d + 0.3} duration={0.3} />
            <Card x={196} y={y} w={554} h={52} r={12} delay={d + 0.3} stroke={tone(28)} />
            <Typewriter x={216} y={y + 31} fill={INK.text} fontSize="13.5" text={p.text} delay={d + 0.6} speed={50} />
            {!reduced && (
              <m.rect
                x="196"
                y={y}
                width="554"
                height="52"
                rx="12"
                fill="none"
                stroke={p.color}
                strokeWidth="2.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.6, times: [0, 0.15, 0.85, 1], repeat: Infinity, repeatDelay: (n - 1) * 1.6, delay: 3.4 + i * 1.6 }}
              />
            )}
          </g>
        );
      })}
      <FadeText x="400" y="444" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={3}>
        {en ? "You don't always need all five: start with the task and add what's missing" : "No siempre hacen falta las cinco: empieza por la tarea y añade lo que falte"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Few-shot: teaching with examples ───────────── */

function FewShotSlide() {
  const { en, tone, reduced } = useDeck();
  const shots = en
    ? [
        ["“I loved it”", "positive", GREEN],
        ["“It arrived broken”", "negative", RED],
      ]
    : [
        ["«Me encantó»", "positivo", GREEN],
        ["«Llegó roto»", "negativo", RED],
      ];
  const target = en ? "“It does the job”" : "«Cumple, sin más»";
  return (
    <g>
      <SlideTitle>{en ? "Teaching by Example" : "Enseñar con Ejemplos"}</SlideTitle>
      <Card x={40} y={80} w={345} h={290} r={14} delay={0.2} stroke={INK.stroke} />
      <FadeText x="212" y="108" textAnchor="middle" fill={INK.muted} fontSize="14" fontWeight="800" delay={0.3}>
        {en ? "No examples (zero-shot)" : "Sin ejemplos (zero-shot)"}
      </FadeText>
      <FadeText x="64" y="148" fill={INK.text} fontSize="13.5" delay={0.5}>
        {en ? "Classify this review:" : "Clasifica esta reseña:"}
      </FadeText>
      <FadeText x="64" y="172" fill={tone(70)} fontSize="13.5" fontWeight="700" delay={0.6}>
        {target}
      </FadeText>
      <Card x={64} y={200} w={297} h={106} r={12} delay={1} stroke={GOLD} fill="hsl(45,30%,7%)" />
      {(en ? ["The review seems lukewarm.", "The customer looks satisfied,", "although not excited, so…"] : ["La reseña parece algo tibia.", "La persona está satisfecha,", "aunque sin entusiasmo, así…"]).map((l, i) => (
        <Typewriter key={l} x={82} y={230 + i * 25} fill={INK.body} fontSize="13" text={l} delay={1.3 + i * 0.7} speed={40} />
      ))}
      <FadeText x="212" y="342" textAnchor="middle" fill={GOLD} fontSize="12.5" delay={3.2}>
        {en ? "Correct, but in any format" : "Correcta, pero en cualquier formato"}
      </FadeText>
      <Card x={415} y={80} w={345} h={290} r={14} delay={0.6} stroke={tone(50)} fill={tone(6)} glow />
      <FadeText x="588" y="108" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="800" delay={0.7}>
        {en ? "With examples (few-shot)" : "Con ejemplos (few-shot)"}
      </FadeText>
      {shots.map(([q, a, color], i) => (
        <g key={q}>
          <FadeText x="439" y={150 + i * 44} fill={INK.text} fontSize="13.5" delay={1 + i * 0.4}>
            {q}
          </FadeText>
          <FadeText x="622" y={150 + i * 44} fill={INK.muted} fontSize="14" delay={1.1 + i * 0.4}>
            →
          </FadeText>
          <FadeText x="648" y={150 + i * 44} fill={color} fontSize="13.5" fontWeight="800" delay={1.2 + i * 0.4}>
            {a}
          </FadeText>
        </g>
      ))}
      <Card x={429} y={226} w={317} h={54} r={12} delay={2} stroke={tone(45)} fill={INK.panelHi}>
        <text x="439" y="258" fill={INK.text} fontSize="13.5" fontWeight="700">
          {target}
        </text>
        <text x="622" y="258" fill={INK.muted} fontSize="14">
          →
        </text>
      </Card>
      <Typewriter x={648} y={258} fill={GOLD} fontSize="13.5" fontWeight="800" text="neutral" delay={3} speed={14} />
      {!reduced && <m.rect x="640" y="236" width="98" height="34" rx="8" fill="none" stroke={GOLD} strokeWidth="1.5" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: 3.6 }} />}
      <FadeText x="588" y="318" textAnchor="middle" fill={INK.body} fontSize="13" delay={3.4}>
        {en ? "It copies the pattern: one word" : "Copia el patrón: una sola palabra"}
      </FadeText>
      <FadeText x="588" y="342" textAnchor="middle" fill={GREEN} fontSize="12.5" delay={3.6}>
        {en ? "Ready to use in a program" : "Lista para usarse en un programa"}
      </FadeText>
      <FadeText x="400" y="412" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={3.9}>
        {en ? "Two or three examples explain more than a long paragraph" : "Dos o tres ejemplos explican más que un párrafo largo"}
      </FadeText>
      <FadeText x="400" y="440" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={4.1}>
        {en ? "GPT-3 (2020) made it famous: it picked up new tasks without retraining" : "GPT-3 (2020) lo hizo famoso: aprendía tareas nuevas sin reentrenarlo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Asking for the steps ───────────── */

function StepsSlide() {
  const { en, tone } = useDeck();
  const bars = [
    { label: en ? "Direct question" : "Pregunta directa", v: 17.7, color: INK.dim },
    { label: en ? "+ that sentence" : "+ esa frase", v: 78.7, color: tone(58) },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "One sentence added at the end of the question" : "Una sola frase añadida al final de la pregunta"}>{en ? "Ask for the Steps" : "Pide los Pasos"}</SlideTitle>
      <Card x={190} y={98} w={420} h={50} r={25} delay={0.2} stroke={GOLD} fill="hsl(45,40%,8%)" glow />
      <Typewriter x={400} y={129} textAnchor="middle" fill={GOLD} fontSize="16" fontWeight="800" text={en ? "“Let's think step by step”" : "«Pensemos paso a paso»"} delay={0.6} speed={22} />
      {bars.map((b, i) => {
        const y = 178 + i * 62;
        const d = 1.6 + i * 0.5;
        const w = b.v * 4.6;
        return (
          <g key={b.label}>
            <FadeText x="212" y={y + 29} textAnchor="end" fill={INK.text} fontSize="14" fontWeight="700" delay={d}>
              {b.label}
            </FadeText>
            <rect x="226" y={y} width="460" height="44" rx="9" fill={INK.panel} />
            <GrowBar x={226} y={y} w={w} h={44} r={9} fill={b.color} delay={d + 0.1} duration={1.4} />
            <CountUp x={238 + w} y={y + 29} fill={INK.text} fontSize="17" fontWeight="900" to={b.v} decimals={1} suffix="%" delay={d + 0.1} duration={1.4} />
          </g>
        );
      })}
      <FadeText x="400" y="312" textAnchor="middle" fill={INK.muted} fontSize="12" delay={2.8}>
        {en ? "Correct math problems (MultiArith), InstructGPT · Kojima et al., 2022" : "Problemas de matemáticas bien resueltos (MultiArith), InstructGPT · Kojima et al., 2022"}
      </FadeText>
      <Card x={90} y={334} w={620} h={76} r={14} delay={3} stroke={tone(45)} fill={tone(8)}>
        <text x="152" y="366" fill={tone(74)} fontSize="13.5" fontWeight="800">
          {en ? "And with today's reasoning models?" : "¿Y con los modelos de razonamiento de hoy?"}
        </text>
        <text x="152" y="389" fill={INK.body} fontSize="13">
          {en ? "They already think on their own: a clear goal works better" : "Ya piensan por su cuenta: rinde más un objetivo claro"}
        </text>
      </Card>
      <IconBadge icon={Lightbulb} x={122} y={372} size={38} color={GOLD} delay={3.2} />
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={3.6}>
        {en ? "Every model has its tricks: read its official guide" : "Cada modelo tiene sus trucos: consulta su guía oficial"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The loop: write, try, look, adjust ───────────── */

function IterateSlide() {
  const { en, tone } = useDeck();
  const cx = 200;
  const cy = 244;
  const r = 112;
  const nodes = [
    { x: cx, y: cy - r, icon: PenLine, t: en ? "Write" : "Escribe", color: tone(64), tx: 0, ty: -34 },
    { x: cx + r, y: cy, icon: Play, t: en ? "Try" : "Prueba", color: GREEN, tx: -56, ty: 5 },
    { x: cx, y: cy + r, icon: Eye, t: en ? "Look" : "Observa", color: GOLD, tx: 0, ty: 44 },
    { x: cx - r, y: cy, icon: Wrench, t: en ? "Adjust" : "Ajusta", color: PURPLE, tx: 56, ty: 5 },
  ];
  const circle = `M${cx},${cy - r} A${r},${r} 0 0 1 ${cx + r},${cy} A${r},${r} 0 0 1 ${cx},${cy + r} A${r},${r} 0 0 1 ${cx - r},${cy} A${r},${r} 0 0 1 ${cx},${cy - r}`;
  const versions = en
    ? [
        { v: "v1", p: "Summarize the text", r: "It wrote a whole page", ok: false },
        { v: "v2", p: "Summarize it in 3 sentences", r: "It left out the sales figure", ok: false },
        { v: "v3", p: "3 sentences, with the sales figure", r: "Just what I needed", ok: true },
      ]
    : [
        { v: "v1", p: "Resume el texto", r: "Escribió una página entera", ok: false },
        { v: "v2", p: "Resúmelo en 3 frases", r: "Olvidó la cifra de ventas", ok: false },
        { v: "v3", p: "3 frases, con la cifra de ventas", r: "Justo lo que necesitaba", ok: true },
      ];
  return (
    <g>
      <SlideTitle>{en ? "Try, Look and Adjust" : "Prueba, Mira y Ajusta"}</SlideTitle>
      <DrawPath d={circle} stroke={tone(32)} strokeWidth="2.5" strokeDasharray="6 6" delay={0.2} duration={1.4} />
      <FlowDots path={circle} count={3} dur={6} r={4.5} color={tone(70)} delay={1.4} />
      {nodes.map((n, i) => (
        <g key={n.t}>
          <IconBadge icon={n.icon} x={n.x} y={n.y} size={52} color={n.color} delay={0.4 + i * 0.3} ripple={false} />
          <FadeText x={n.x + n.tx} y={n.y + n.ty} textAnchor="middle" fill={n.color} fontSize="13.5" fontWeight="800" delay={0.5 + i * 0.3}>
            {n.t}
          </FadeText>
        </g>
      ))}
      <Reveal delay={1.8} from="scale">
        <RefreshCw x={cx - 16} y={cy - 16} width={32} height={32} color={tone(55)} />
      </Reveal>
      {versions.map((v, i) => {
        const y = 84 + i * 108;
        const d = 1 + i * 0.9;
        const color = v.ok ? GREEN : RED;
        const Mark = v.ok ? Check : X;
        return (
          <g key={v.v}>
            <Card x={390} y={y} w={370} h={92} r={14} delay={d} stroke={v.ok ? GREEN : tone(30)} glow={v.ok} />
            <FadeText x="410" y={y + 38} fill={tone(66)} fontSize="15" fontWeight="900" delay={d + 0.1}>
              {v.v}
            </FadeText>
            <Typewriter x={446} y={y + 38} fill={INK.text} fontSize="13.5" fontWeight="700" text={v.p} delay={d + 0.3} speed={40} />
            <Reveal delay={d + 1.1} from="left">
              <Mark x={446} y={y + 54} width={16} height={16} color={color} strokeWidth={3} />
              <text x="470" y={y + 67} fill={color} fontSize="13">
                {v.r}
              </text>
            </Reveal>
          </g>
        );
      })}
      <FadeText x="400" y="448" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={4}>
        {en ? "Almost nobody gets it right first time: change one thing at a time" : "Casi nadie acierta a la primera: cambia una sola cosa cada vez"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Common mistakes and how to fix them ───────────── */

function MistakesSlide() {
  const { en, tone } = useDeck();
  const pairs = en
    ? [
        ["“Make it better”", "“Cut it to 80 words”"],
        ["“Don't be technical”", "“Explain it to a 12-year-old”"],
        ["Five tasks in one message", "One task per message, in order"],
        ["Pasting the text and nothing else", "Saying what you want done with it"],
        ["Believing the answer as is", "Asking for sources and checking"],
      ]
    : [
        ["«Hazlo mejor»", "«Acórtalo a 80 palabras»"],
        ["«No seas técnico»", "«Explícalo a alguien de 12 años»"],
        ["Cinco tareas en un mensaje", "Una tarea por mensaje, en orden"],
        ["Pegar el texto y nada más", "Decir qué quieres que haga con él"],
        ["Creer la respuesta tal cual", "Pedir fuentes y comprobarlas"],
      ];
  return (
    <g>
      <SlideTitle>{en ? "Common Mistakes" : "Errores Frecuentes"}</SlideTitle>
      {pairs.map(([bad, good], i) => {
        const y = 80 + i * 66;
        const d = 0.2 + i * 0.4;
        return (
          <g key={bad}>
            <Card x={40} y={y} w={330} h={52} r={12} delay={d} stroke="hsl(0,45%,42%)" fill="hsl(0,25%,8%)" />
            <Reveal delay={d + 0.2} from="scale" spring>
              <X x={56} y={y + 17} width={18} height={18} color={RED} strokeWidth={3} />
            </Reveal>
            <FadeText x="86" y={y + 31} fill={INK.body} fontSize="13.5" delay={d + 0.15}>
              {bad}
            </FadeText>
            <Reveal delay={d + 0.5} from="left">
              <ArrowRight x={388} y={y + 14} width={24} height={24} color={tone(60)} />
            </Reveal>
            <Card x={430} y={y} w={330} h={52} r={12} delay={d + 0.6} stroke="hsl(140,40%,38%)" fill="hsl(140,25%,8%)" />
            <Reveal delay={d + 0.8} from="scale" spring>
              <Check x={446} y={y + 17} width={18} height={18} color={GREEN} strokeWidth={3} />
            </Reveal>
            <FadeText x="476" y={y + 31} fill={INK.text} fontSize="13.5" delay={d + 0.75}>
              {good}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={3}>
        {en ? "Say what you do want, not just what you don't" : "Di lo que sí quieres, no solo lo que no"}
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
          { icon: Target, text: en ? "Clear and specific: what you don't say, it assumes" : "Claro y concreto: lo que no dices, lo supone", color: tone(64) },
          { icon: ClipboardList, text: en ? "Task, context, format, example and limits" : "Tarea, contexto, formato, ejemplo y límites", color: GOLD },
          { icon: ListChecks, text: en ? "Two or three examples set the pattern" : "Dos o tres ejemplos marcan el patrón", color: PURPLE },
          { icon: Footprints, text: en ? "Asking for the steps helps with hard problems" : "Pedir los pasos ayuda en problemas difíciles", color: ORANGE },
          { icon: RefreshCw, text: en ? "Try, look and adjust one thing at a time" : "Prueba, mira y ajusta una cosa cada vez", color: GREEN },
          { icon: Search, text: en ? "Always check what matters" : "Comprueba siempre lo importante", color: RED },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
