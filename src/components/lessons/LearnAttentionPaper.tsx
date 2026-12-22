import { m } from "./kit/motion";
import { AudioLines, BookOpen, Cpu, Eye, FileText, Hourglass, Image, Layers, MessageSquare, Rocket, Shapes, Timer, Unplug, Zap, type LucideIcon } from "lucide-react";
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
  Person,
  Reveal,
  SlideTitle,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,62%)";
const PURPLE = "hsl(270,60%,70%)";
const ORANGE = "hsl(25,85%,60%)";

export function LearnAttentionPaper() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Attention Is All You Need (2017)"
      subtitle={en ? "The paper behind the T in GPT" : "El artículo que está detrás de la T de GPT"}
      hue={190}
      sat={65}
      slides={[BeforeSlide, IdeaSlide, PaperSlide, ResultsSlide, ParallelSlide, FamilySlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. Before: one word at a time, and memory fades ───────────── */

function BeforeSlide() {
  const { en, tone, reduced } = useDeck();
  const words = en ? ["The", "cat", "we", "saw", "in", "the", "park", "sleeps"] : ["El", "gato", "que", "vimos", "en", "el", "parque", "duerme"];
  const x = (i: number) => 78 + i * 92;
  // The frame rests on each word before moving to the next one.
  const stops = words.flatMap((_, i) => [i * 92, i * 92]);
  return (
    <g>
      <SlideTitle sub={en ? "Recurrent neural networks (RNN)" : "Redes neuronales recurrentes (RNN)"}>{en ? "Before: One Word at a Time" : "Antes: Palabra por Palabra"}</SlideTitle>
      {words.map((w, i) => (
        <g key={i}>
          {i < words.length - 1 && <DrawPath d={`M${x(i) + 34},160 L${x(i + 1) - 36},160`} stroke={tone(40)} strokeWidth="2" delay={0.5 + i * 0.2} duration={0.3} />}
          <Card x={x(i) - 34} y={136} w={68} h={48} r={10} delay={0.2 + i * 0.2} stroke={tone(40)} />
          <FadeText x={x(i)} y="165" textAnchor="middle" fill={INK.text} fontSize="14" fontWeight="700" delay={0.3 + i * 0.2}>
            {w}
          </FadeText>
          {/* How much is left of the first words */}
          <rect x={x(i) - 26} y={206} width="52" height="64" rx="6" fill={INK.panelHi} />
          <m.rect
            x={x(i) - 26}
            width="52"
            rx="6"
            fill={tone(55)}
            initial={{ height: 0, y: 270 }}
            animate={{ height: 64 * 0.68 ** i, y: 270 - 64 * 0.68 ** i }}
            transition={{ duration: 0.6, delay: 0.6 + i * 0.2 }}
          />
        </g>
      ))}
      {!reduced && (
        <m.rect
          x={x(0) - 38}
          y={132}
          width="76"
          height="56"
          rx="12"
          fill="none"
          stroke={GOLD}
          strokeWidth="2.5"
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: stops }}
          transition={{ duration: 7, repeat: Infinity, delay: 2.4, ease: "easeInOut", opacity: { duration: 7, times: [0, 0.04, 0.96, 1], repeat: Infinity, delay: 2.4 } }}
        />
      )}
      <FadeText x="400" y="296" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={2}>
        {en ? "what the network still remembers of the first word (illustrative)" : "lo que la red aún recuerda de la primera palabra (ilustrativo)"}
      </FadeText>
      <ConceptList
        x={170}
        y={344}
        dy={52}
        delay={2.3}
        fontSize={14.5}
        items={[
          { icon: Hourglass, text: en ? "Slow: each word waits for the previous one" : "Lento: cada palabra espera a la anterior", color: RED },
          { icon: Unplug, text: en ? "Forgetful: what is far away fades" : "Olvidadizo: lo que está lejos se va borrando", color: GOLD },
        ]}
      />
      <FadeText x="400" y="454" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3}>
        {en ? "Who sleeps: the cat or the park?" : "¿Quién duerme: el gato o el parque?"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The idea: look at everything at once ───────────── */

function IdeaSlide() {
  const { en, tone, reduced } = useDeck();
  const words = en ? ["The", "cat", "we", "saw", "in", "the", "park", "sleeps"] : ["El", "gato", "que", "vimos", "en", "el", "parque", "duerme"];
  const x = (i: number) => 78 + i * 92;
  const last = words.length - 1;
  const arc = (i: number) => `M${x(last)},206 C${x(last)},${206 - 24 - (last - i) * 14} ${x(i)},${206 - 24 - (last - i) * 14} ${x(i)},206`;
  return (
    <g>
      <SlideTitle>{en ? "The Idea: See Everything at Once" : "La Idea: Mirar Todo a la Vez"}</SlideTitle>
      {words.slice(0, last).map((_, i) => {
        const main = i === 1;
        return <DrawPath key={i} d={arc(i)} stroke={main ? GOLD : tone(42)} strokeWidth={main ? 3.5 : 1.3} strokeOpacity={main ? 1 : 0.7} delay={0.9} duration={1} />;
      })}
      <FlowDots path={arc(1)} count={3} dur={2} color={GOLD} delay={2} />
      {words.map((w, i) => {
        const hot = i === 1 || i === last;
        return (
          <g key={i}>
            <Card x={x(i) - 38} y={206} w={76} h={48} r={10} delay={0.2} stroke={hot ? GOLD : tone(40)} fill={hot ? "hsl(45,40%,10%)" : undefined} />
            <FadeText x={x(i)} y="235" textAnchor="middle" fill={hot ? GOLD : INK.text} fontSize="14" fontWeight="700" delay={0.4}>
              {w}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="284" textAnchor="middle" fill={INK.body} fontSize="14" delay={1.8}>
        {en ? "“sleeps” looks at every word at once and pays more attention to “cat”" : "«duerme» mira todas las palabras a la vez y atiende más a «gato»"}
      </FadeText>
      {(en ? ["Recurrence", "Convolutions", "Attention"] : ["Recurrencia", "Convoluciones", "Atención"]).map((t, i) => {
        const keep = i === 2;
        const cx = 170 + i * 230;
        return (
          <Reveal key={t} delay={2.2 + i * 0.35} from="up">
            <rect x={cx - 95} y={318} width={190} height={48} rx={24} fill={INK.panelHi} stroke={keep ? GREEN : INK.stroke} strokeWidth="1.8" />
            <text x={cx} y={347} textAnchor="middle" fill={keep ? GREEN : INK.dim} fontSize="15" fontWeight="800">
              {t}
            </text>
            {!keep && <DrawPath d={`M${cx - 76},342 L${cx + 76},342`} stroke={RED} strokeWidth="2.5" delay={2.8 + i * 0.35} duration={0.5} />}
          </Reveal>
        );
      })}
      <FadeText x="400" y="408" textAnchor="middle" fill={tone(68)} fontSize="15" fontWeight="700" delay={3.6}>
        {en ? "They called the new architecture the Transformer" : "A la nueva arquitectura la llamaron Transformer"}
      </FadeText>
      <FadeText x="400" y="442" textAnchor="middle" fill={INK.muted} fontSize="13" delay={3.9}>
        {en ? "How attention works inside: phase 3, Self-Attention" : "Cómo funciona la atención por dentro: fase 3, Auto-Atención"}
      </FadeText>
      {!reduced && (
        <m.circle cx={x(last)} cy={206} r="6" fill={GOLD} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1] }} transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "reverse" }} />
      )}
    </g>
  );
}

/* ───────────── 2. The paper and its eight authors ───────────── */

function PaperSlide() {
  const { en, tone } = useDeck();
  const authors = [
    { name: "Vaswani", to: "Essential AI" },
    { name: "Shazeer", to: "Character.AI" },
    { name: "Parmar", to: "Essential AI" },
    { name: "Uszkoreit", to: "Inceptive" },
    { name: "Jones", to: "Sakana AI" },
    { name: "Gomez", to: "Cohere" },
    { name: "Kaiser", to: "OpenAI" },
    { name: "Polosukhin", to: "NEAR" },
  ];
  const shirts = [tone(40), "hsl(25,55%,45%)", "hsl(330,45%,48%)", "hsl(140,35%,38%)", "hsl(270,40%,52%)", "hsl(45,60%,42%)", "hsl(0,45%,45%)", "hsl(215,50%,48%)"];
  return (
    <g>
      <SlideTitle>{en ? "The Paper" : "El Artículo"}</SlideTitle>
      <Reveal delay={0.2} from="left">
        <rect x="40" y="80" width="240" height="330" rx="8" fill="hsl(45,20%,93%)" />
        <text x="160" y="118" textAnchor="middle" fill="hsl(0,0%,12%)" fontSize="15" fontWeight="800">
          Attention Is All
        </text>
        <text x="160" y="138" textAnchor="middle" fill="hsl(0,0%,12%)" fontSize="15" fontWeight="800">
          You Need
        </text>
        <text x="160" y="162" textAnchor="middle" fill="hsl(0,0%,35%)" fontSize="11">
          {en ? "June 12, 2017 · arXiv" : "12 de junio de 2017 · arXiv"}
        </text>
      </Reveal>
      {Array.from({ length: 11 }).map((_, i) => (
        <GrowBar key={i} x={62} y={182 + i * 19} w={i % 4 === 3 ? 130 : 196} h={6} r={3} fill="hsl(0,0%,74%)" delay={0.6 + i * 0.08} duration={0.5} />
      ))}
      <FadeText x="530" y="98" textAnchor="middle" fill={INK.text} fontSize="15" fontWeight="700" delay={0.6}>
        {en ? "8 authors, almost all from Google" : "8 autores, casi todos de Google"}
      </FadeText>
      <FadeText x="530" y="119" textAnchor="middle" fill={INK.muted} fontSize="12" delay={0.7}>
        {en ? "All contributed equally: the order is random" : "Todos aportaron por igual: el orden es al azar"}
      </FadeText>
      {authors.map((a, i) => {
        const cx = 354 + (i % 4) * 118;
        const cy = 164 + Math.floor(i / 4) * 140;
        const d = 0.8 + i * 0.15;
        return (
          <g key={a.name}>
            <Person x={cx} y={cy} s={0.78} color={shirts[i]} hair={i % 2 ? "hsl(25,30%,22%)" : "hsl(0,0%,14%)"} delay={d} />
            <FadeText x={cx} y={cy + 60} textAnchor="middle" fill={INK.text} fontSize="12.5" fontWeight="700" delay={d + 0.1}>
              {a.name}
            </FadeText>
            <FadeText x={cx} y={cy + 78} textAnchor="middle" fill={tone(68)} fontSize="11.5" delay={2.4 + i * 0.12}>
              {`→ ${a.to}`}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="530" y="408" textAnchor="middle" fill={INK.muted} fontSize="12" delay={3.2}>
        {en ? "→ where they went after leaving Google" : "→ adónde fueron al dejar Google"}
      </FadeText>
      <FadeText x="400" y="454" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3.4}>
        {en ? "The title nods to the Beatles: “All You Need Is Love”" : "El título es un guiño a los Beatles: «All You Need Is Love»"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Results: better translation, faster training ───────────── */

function ResultsSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { name: "GNMT (Google)", score: 26.3, decimals: 1, color: INK.dim },
    { name: "ConvS2S (Facebook)", score: 26.4, decimals: 1, color: INK.dim },
    { name: "Transformer", score: 28.4, decimals: 1, color: tone(58) },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "Translating from English to German" : "Traducir del inglés al alemán"}>{en ? "Better and Faster" : "Mejor y Más Rápido"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 108 + i * 54;
        const d = 0.3 + i * 0.35;
        const w = r.score * 14;
        return (
          <g key={r.name}>
            <FadeText x="232" y={y + 23} textAnchor="end" fill={INK.text} fontSize="14" fontWeight="700" delay={d}>
              {r.name}
            </FadeText>
            <GrowBar x={246} y={y} w={w} h={34} r={8} fill={r.color} delay={d + 0.1} duration={1.2} />
            <CountUp x={258 + w} y={y + 23} fill={INK.text} fontSize="16" fontWeight="800" to={r.score} decimals={r.decimals} delay={d + 0.1} duration={1.2} />
          </g>
        );
      })}
      <FadeText x="400" y="288" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={1.6}>
        {en ? "BLEU: how close a translation is to a human one (0 to 100)" : "BLEU: cuánto se parece la traducción a la de una persona (0 a 100)"}
      </FadeText>
      {[
        { x: 70, icon: Timer, to: 3.5, dec: 1, unit: en ? "days" : "días", text: en ? "to train the large model" : "de entrenamiento en total", color: GOLD },
        { x: 420, icon: Cpu, to: 8, dec: 0, unit: "GPUs", text: en ? "in a single machine" : "en una sola máquina", color: GREEN },
      ].map((s, i) => (
        <g key={s.unit}>
          <Card x={s.x} y={312} w={310} h={86} r={14} delay={1.8 + i * 0.3} stroke={s.color} />
          <IconBadge icon={s.icon} x={s.x + 42} y={355} size={44} color={s.color} delay={1.9 + i * 0.3} />
          <CountUp x={s.x + 80} y={350} fill={s.color} fontSize="24" fontWeight="900" to={s.to} decimals={s.dec} suffix={` ${s.unit}`} delay={2 + i * 0.3} />
          <FadeText x={s.x + 80} y="376" fill={INK.body} fontSize="12.5" delay={2.1 + i * 0.3}>
            {s.text}
          </FadeText>
        </g>
      ))}
      <FadeText x="400" y="444" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.8}>
        {en ? "It beat the best systems at a fraction of their training cost" : "Superó a los mejores con una fracción de su costo de entrenamiento"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Why it scaled: all the chips work at the same time ───────────── */

function ParallelSlide() {
  const { en, tone, reduced } = useDeck();
  const cells = 24;
  const cycle = 4.8;
  const sides = [
    { x: 50, title: en ? "RNN: in single file" : "RNN: en fila india", color: RED, all: false },
    { x: 420, title: en ? "Transformer: all at once" : "Transformer: todos a la vez", color: tone(60), all: true },
  ];
  const growth = [
    { name: "Transformer", year: "2017", size: "213M" },
    { name: "GPT-1", year: "2018", size: "117M" },
    { name: "GPT-2", year: "2019", size: "1.5B" },
    { name: "GPT-3", year: "2020", size: "175B" },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "A GPU has thousands of cores that want to work in parallel" : "Una GPU tiene miles de núcleos que quieren trabajar en paralelo"}>
        {en ? "Why It Changed Everything" : "Por Qué Cambió Todo"}
      </SlideTitle>
      {sides.map((s, si) => (
        <g key={s.title}>
          <Card x={s.x} y={100} w={330} h={186} r={14} delay={0.2 + si * 0.3} stroke={s.color} />
          <FadeText x={s.x + 165} y="128" textAnchor="middle" fill={s.color} fontSize="14.5" fontWeight="800" delay={0.4 + si * 0.3}>
            {s.title}
          </FadeText>
          {Array.from({ length: cells }).map((_, k) => {
            const cx = s.x + 29 + (k % 8) * 35;
            const cy = 146 + Math.floor(k / 8) * 42;
            const slot = cycle / cells;
            return (
              <g key={k}>
                <rect x={cx} y={cy} width="27" height="32" rx="6" fill={INK.panelHi} />
                <m.rect
                  x={cx}
                  y={cy}
                  width="27"
                  height="32"
                  rx="6"
                  fill={s.color}
                  initial={{ opacity: 0 }}
                  animate={reduced ? { opacity: s.all || k === 0 ? 1 : 0 } : { opacity: [0, 1, 1, 0] }}
                  transition={
                    reduced
                      ? { delay: 0.6 }
                      : s.all
                        ? { duration: 1.6, times: [0, 0.2, 0.7, 1], repeat: Infinity, delay: 1 }
                        : { duration: slot * 2, times: [0, 0.2, 0.6, 1], repeat: Infinity, repeatDelay: cycle - slot * 2, delay: 1 + k * slot }
                  }
                />
              </g>
            );
          })}
        </g>
      ))}
      <FadeText x="400" y="316" textAnchor="middle" fill={INK.body} fontSize="14" delay={1.4}>
        {en ? "More GPUs + more text = bigger models" : "Más GPUs + más texto = modelos más grandes"}
      </FadeText>
      {growth.map((g, i) => {
        const x = 50 + i * 180;
        const d = 1.8 + i * 0.35;
        const big = i === 3;
        return (
          <g key={g.name}>
            <Card x={x} y={336} w={160} h={78} r={12} delay={d} stroke={big ? GOLD : tone(35)} glow={big} />
            <FadeText x={x + 80} y="358" textAnchor="middle" fill={INK.muted} fontSize="12" delay={d + 0.1}>
              {`${g.name} · ${g.year}`}
            </FadeText>
            <FadeText x={x + 80} y="393" textAnchor="middle" fill={big ? GOLD : tone(66)} fontSize={big ? "26" : "20"} fontWeight="900" delay={d + 0.2}>
              {g.size}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="444" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={3.2}>
        {en ? "Parameters · M = million · B = billion" : "Parámetros · M = millones · B = mil millones"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. The family tree ───────────── */

function FamilySlide() {
  const { en, tone } = useDeck();
  const kids: { icon: LucideIcon; name: string; year: string; text: string; color: string }[] = [
    { icon: MessageSquare, name: "GPT", year: "2018", text: en ? "Writes text" : "Escribe texto", color: GREEN },
    { icon: BookOpen, name: "BERT", year: "2018", text: en ? "Understands text" : "Entiende texto", color: tone(64) },
    { icon: Image, name: "ViT", year: "2020", text: en ? "Recognizes images" : "Reconoce imágenes", color: PURPLE },
    { icon: Shapes, name: "AlphaFold 2", year: "2020", text: en ? "Folds proteins" : "Pliega proteínas", color: GOLD },
    { icon: AudioLines, name: "Whisper", year: "2022", text: en ? "Transcribes speech" : "Transcribe voz", color: ORANGE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "One Paper, a Whole Family" : "Un Artículo, Toda una Familia"}</SlideTitle>
      {kids.map((k, i) => {
        const cx = 100 + i * 150;
        const path = `M400,146 C400,206 ${cx},186 ${cx},246`;
        return (
          <g key={k.name}>
            <DrawPath d={path} stroke={tone(35)} strokeWidth="2" delay={0.6 + i * 0.15} duration={0.7} />
            <FlowDots path={path} count={1} dur={2.2} color={k.color} delay={1.6 + i * 0.25} />
          </g>
        );
      })}
      <Card x={290} y={82} w={220} h={64} r={16} delay={0.2} stroke={tone(58)} fill={tone(12)} glow>
        <text x="400" y="110" textAnchor="middle" fill={tone(76)} fontSize="17" fontWeight="900">
          Transformer
        </text>
        <text x="400" y="131" textAnchor="middle" fill={INK.muted} fontSize="12">
          {en ? "2017 · made to translate" : "2017 · hecho para traducir"}
        </text>
      </Card>
      {kids.map((k, i) => {
        const cx = 100 + i * 150;
        const d = 1.1 + i * 0.25;
        return (
          <g key={k.name}>
            <Card x={cx - 69} y={246} w={138} h={134} r={14} delay={d} stroke={k.color} />
            <IconBadge icon={k.icon} x={cx} y={280} size={42} color={k.color} delay={d + 0.1} />
            <FadeText x={cx} y="324" textAnchor="middle" fill={k.color} fontSize="14.5" fontWeight="800" delay={d + 0.2}>
              {k.name}
            </FadeText>
            <FadeText x={cx} y="343" textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={d + 0.25}>
              {k.year}
            </FadeText>
            <FadeText x={cx} y="365" textAnchor="middle" fill={INK.body} fontSize="11.5" delay={d + 0.3}>
              {k.text}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="418" textAnchor="middle" fill={INK.body} fontSize="14" delay={2.8}>
        {en ? "GPT = Generative Pre-trained Transformer" : "GPT = Generative Pre-trained Transformer (transformer generativo preentrenado)"}
      </FadeText>
      <FadeText x="400" y="450" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3.1}>
        {en ? "ChatGPT, Claude and Gemini are descendants of this idea" : "ChatGPT, Claude y Gemini descienden de esta idea"}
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
          { icon: Hourglass, text: en ? "RNNs read word by word: slow and forgetful" : "Las RNN leían palabra por palabra: lentas y olvidadizas", color: RED },
          { icon: Eye, text: en ? "The Transformer looks at the whole text at once" : "El Transformer mira todo el texto a la vez", color: tone(64) },
          { icon: FileText, text: en ? "June 2017: 8 authors, made for translation" : "Junio de 2017: 8 autores, pensado para traducir", color: GOLD },
          { icon: Zap, text: en ? "It uses GPUs in parallel, so it can grow" : "Aprovecha las GPUs en paralelo y por eso puede crecer", color: GREEN },
          { icon: Layers, text: en ? "GPT, BERT and AlphaFold 2 were born from it" : "De él nacieron GPT, BERT y AlphaFold 2", color: PURPLE },
          { icon: Rocket, text: en ? "It is the T in ChatGPT" : "Es la T de ChatGPT", color: ORANGE },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
