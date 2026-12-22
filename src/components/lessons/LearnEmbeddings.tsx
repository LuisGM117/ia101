import { m } from "./kit/motion";
import { ArrowLeftRight, BookOpen, Copy, Database, Hash, Image, Library, MapPin, Search, Sparkles, TriangleAlert, Type, Users } from "lucide-react";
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
  Reveal,
  SlideTitle,
  SPRING,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(215,75%,66%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,62%)";
const PURPLE = "hsl(270,60%,70%)";
const ORANGE = "hsl(25,85%,60%)";

export function LearnEmbeddings() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Embeddings"
      subtitle={en ? "How to turn meaning into numbers" : "Cómo convertir el significado en números"}
      hue={75}
      sat={60}
      slides={[WhatSlide, MapSlide, LearnSlide, EvolutionSlide, SizeSlide, UsesSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. A word goes in, a list of numbers comes out ───────────── */

function WhatSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const rows = [
    { word: en ? "cat" : "gato", v: [0.82, 0.31, -0.54, 0.12], color: ORANGE },
    { word: en ? "dog" : "perro", v: [0.79, 0.35, -0.48, 0.2], color: GOLD },
    { word: en ? "car" : "coche", v: [-0.61, 0.72, 0.18, -0.4], color: BLUE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "What Is an Embedding?" : "¿Qué Es un Embedding?"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 104 + i * 84;
        const d = 0.3 + i * 0.6;
        return (
          <g key={r.word}>
            <Card x={50} y={y} w={120} h={56} r={12} delay={d} stroke={r.color} />
            <FadeText x="110" y={y + 34} textAnchor="middle" fill={r.color} fontSize="17" fontWeight="800" delay={d + 0.1}>
              {r.word}
            </FadeText>
            <DrawPath d={`M170,${y + 28} C205,${y + 28} 210,216 238,216`} stroke={tone(35)} strokeWidth="2" delay={d + 0.3} duration={0.5} />
            <DrawPath d={`M352,216 C380,216 385,${y + 28} 420,${y + 28}`} stroke={tone(35)} strokeWidth="2" delay={d + 0.6} duration={0.5} />
            <FlowDots path={`M170,${y + 28} C205,${y + 28} 210,216 238,216`} count={1} dur={1.6} color={r.color} delay={d + 0.8} />
            <FlowDots path={`M352,216 C380,216 385,${y + 28} 420,${y + 28}`} count={1} dur={1.6} color={r.color} delay={d + 1.6} />
            {r.v.map((n, k) => (
              <g key={k}>
                <Reveal delay={d + 1 + k * 0.12} from="scale" spring>
                  <rect x={420 + k * 72} y={y + 8} width="64" height="40" rx="8" fill={INK.panelHi} stroke={r.color} strokeOpacity="0.6" />
                </Reveal>
                <CountUp x={452 + k * 72} y={y + 33} textAnchor="middle" fill={INK.text} fontSize="13.5" fontWeight="700" to={n} decimals={2} delay={d + 1 + k * 0.12} duration={1} />
              </g>
            ))}
            <FadeText x="722" y={y + 32} textAnchor="middle" fill={INK.muted} fontSize="18" fontWeight="800" delay={d + 1.6}>
              …
            </FadeText>
          </g>
        );
      })}
      <Card x={238} y={176} w={114} h={80} r={14} delay={0.2} stroke={tone(52)} fill={tone(11)} glow>
        <text x="295" y="210" textAnchor="middle" fill={tone(74)} fontSize="13.5" fontWeight="800">
          {en ? "Embedding" : "Modelo de"}
        </text>
        <text x="295" y="230" textAnchor="middle" fill={tone(74)} fontSize="13.5" fontWeight="800">
          {en ? "model" : "embeddings"}
        </text>
      </Card>
      {!reduced && <m.rect x="238" y="176" width="114" height="80" rx="14" fill="none" stroke={c} strokeWidth="2" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: 1.4 }} />}
      <FadeText x="400" y="386" textAnchor="middle" fill={tone(68)} fontSize="15" fontWeight="700" delay={2.6}>
        {en ? "A list of numbers that captures meaning" : "Una lista de números que recoge el significado"}
      </FadeText>
      <FadeText x="400" y="416" textAnchor="middle" fill={INK.body} fontSize="13.5" delay={2.9}>
        {en ? "“cat” and “dog” get similar numbers; “car” gets very different ones" : "«gato» y «perro» reciben números parecidos; «coche», muy distintos"}
      </FadeText>
      <FadeText x="400" y="450" textAnchor="middle" fill={INK.dim} fontSize="12" delay={3.1}>
        {en ? "Illustrative numbers: a real embedding has hundreds or thousands" : "Números ilustrativos: un embedding real tiene cientos o miles"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. A map of meanings ───────────── */

function MapSlide() {
  const { en, tone } = useDeck();
  const words = [
    { t: en ? "cat" : "gato", x: 128, y: 142, color: ORANGE },
    { t: en ? "dog" : "perro", x: 214, y: 158, color: ORANGE },
    { t: en ? "horse" : "caballo", x: 142, y: 206, color: ORANGE },
    { t: en ? "bread" : "pan", x: 366, y: 134, color: GREEN },
    { t: en ? "cheese" : "queso", x: 440, y: 168, color: GREEN },
    { t: en ? "apple" : "manzana", x: 370, y: 206, color: GREEN },
    { t: en ? "car" : "coche", x: 210, y: 318, color: BLUE },
    { t: en ? "train" : "tren", x: 300, y: 336, color: BLUE },
    { t: en ? "plane" : "avión", x: 224, y: 374, color: BLUE },
  ];
  const zones = [
    { cx: 184, cy: 180, rx: 104, ry: 76, color: ORANGE },
    { cx: 404, cy: 176, rx: 84, ry: 72, color: GREEN },
    { cx: 250, cy: 350, rx: 96, ry: 60, color: BLUE },
  ];
  return (
    <g>
      <SlideTitle>{en ? "A Map of Meanings" : "Un Mapa de Significados"}</SlideTitle>
      <Card x={50} y={78} w={460} h={350} r={16} delay={0.1} stroke={tone(30)} fill="hsl(0,0%,8%)" />
      {zones.map((z, i) => (
        <Reveal key={z.color} delay={1.8 + i * 0.25} from="scale">
          <ellipse cx={z.cx} cy={z.cy} rx={z.rx} ry={z.ry} fill={z.color} fillOpacity="0.09" stroke={z.color} strokeOpacity="0.45" strokeDasharray="5 5" />
        </Reveal>
      ))}
      {words.map((w, i) => (
        <m.g key={w.t} initial={{ opacity: 0, x: 280 - w.x, y: 250 - w.y }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ ...SPRING, stiffness: 90, delay: 0.4 + i * 0.12 }}>
          <circle cx={w.x} cy={w.y} r="6" fill={w.color} />
          <text x={w.x} y={w.y + 20} textAnchor="middle" fill={INK.text} fontSize="12.5" fontWeight="600">
            {w.t}
          </text>
        </m.g>
      ))}
      {/* A new word finds its neighbours */}
      <m.g initial={{ opacity: 0, x: 380, y: 150 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1.6, delay: 3, ease: "easeInOut" }}>
        <circle cx="232" cy="204" r="7" fill={GOLD} stroke={INK.text} strokeWidth="1.5" />
        <text x="232" y="225" textAnchor="middle" fill={GOLD} fontSize="12.5" fontWeight="800">
          {en ? "puppy" : "cachorro"}
        </text>
      </m.g>
      <ConceptList
        x={540}
        y={124}
        dy={76}
        delay={1.4}
        stagger={0.5}
        fontSize={12.5}
        badge={32}
        items={[
          { icon: MapPin, text: en ? "Each word is a point" : "Cada palabra es un punto", color: tone(62) },
          { icon: Users, text: en ? "Similar ones end up close" : "Lo parecido queda cerca", color: ORANGE },
          { icon: Sparkles, text: en ? "“puppy” falls near “dog”" : "«cachorro» cae con «perro»", color: GOLD },
          { icon: Hash, text: en ? "Real ones: hundreds of axes" : "Los reales: cientos de ejes", color: PURPLE },
        ]}
      />
      <FadeText x="400" y="460" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3.8}>
        {en ? "Distance on the map = difference in meaning" : "Distancia en el mapa = diferencia de significado"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. How it learns: by the company words keep ───────────── */

function LearnSlide() {
  const { en, tone, reduced } = useDeck();
  const gap = "____";
  const lines = en
    ? [`My ${gap} sleeps on the sofa`, `I took my ${gap} to the vet`, `I put gas in my ${gap}`]
    : [`Mi ${gap} duerme en el sofá`, `Llevé a mi ${gap} al veterinario`, `Le puse gasolina a mi ${gap}`];
  const fits = [
    [en ? "cat" : "gato", en ? "dog" : "perro"],
    [en ? "cat" : "gato", en ? "dog" : "perro"],
    [en ? "car" : "coche"],
  ];
  return (
    <g>
      <SlideTitle sub={en ? "“You shall know a word by the company it keeps” (J. R. Firth, 1957)" : "«Conocerás una palabra por sus compañías» (J. R. Firth, 1957)"}>{en ? "How Does It Learn?" : "¿Cómo Aprende?"}</SlideTitle>
      {lines.map((l, i) => {
        const y = 106 + i * 72;
        const d = 0.3 + i * 0.4;
        const color = i === 2 ? BLUE : ORANGE;
        return (
          <g key={l}>
            <Card x={40} y={y} w={300} h={54} r={12} delay={d} stroke={tone(30)} />
            <FadeText x="58" y={y + 32} fill={INK.text} fontSize="13.5" delay={d + 0.1}>
              {l}
            </FadeText>
            {fits[i].map((w, k) => (
              <Reveal key={w} delay={d + 0.6 + k * 0.2} from="left" spring>
                <rect x={352 + k * 72} y={y + 12} width="64" height="30" rx="15" fill={INK.panelHi} stroke={color} />
                <text x={384 + k * 72} y={y + 32} textAnchor="middle" fill={color} fontSize="13" fontWeight="700">
                  {w}
                </text>
              </Reveal>
            ))}
          </g>
        );
      })}
      {/* cat and dog drift together, car moves away */}
      <Card x={520} y={106} w={240} h={198} r={14} delay={0.6} stroke={tone(35)} fill="hsl(0,0%,8%)" />
      {[
        { t: en ? "cat" : "gato", x: 560, y: 150, dx: 32, dy: 26, color: ORANGE },
        { t: en ? "dog" : "perro", x: 700, y: 140, dx: -58, dy: 20, color: ORANGE },
        { t: en ? "car" : "coche", x: 632, y: 210, dx: 74, dy: 48, color: BLUE },
      ].map((p) => (
        <m.g
          key={p.t}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={reduced ? { opacity: 1, x: p.dx, y: p.dy } : { opacity: [0, 1, 1, 1, 1], x: [0, 0, p.dx, p.dx, 0], y: [0, 0, p.dy, p.dy, 0] }}
          transition={reduced ? { delay: 0.8 } : { duration: 7, times: [0, 0.08, 0.5, 0.92, 1], delay: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx={p.x} cy={p.y} r="7" fill={p.color} />
          <text x={p.x} y={p.y + 21} textAnchor="middle" fill={INK.text} fontSize="12" fontWeight="600">
            {p.t}
          </text>
        </m.g>
      ))}
      <ConceptList
        x={110}
        y={352}
        dy={46}
        delay={2}
        fontSize={14}
        badge={32}
        items={[
          { icon: BookOpen, text: en ? "The model reads millions of sentences and guesses the gaps" : "El modelo lee millones de frases y adivina los huecos", color: tone(62) },
          { icon: ArrowLeftRight, text: en ? "If two words fit the same gaps, it moves them closer" : "Si dos palabras caben en los mismos huecos, las acerca", color: ORANGE },
        ]}
      />
      <FadeText x="400" y="452" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.8}>
        {en ? "Nobody tells it what a cat is: it works it out from context" : "Nadie le explica qué es un gato: lo deduce del contexto"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. From words to sentences and images ───────────── */

function EvolutionSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      year: "2013",
      name: "word2vec",
      line: en ? "One fixed vector per word" : "Un vector fijo por palabra",
      ex: en ? "“bank” is the same for money and for a river" : "«banco» vale igual para sentarse que para el dinero",
      color: BLUE,
    },
    {
      year: "2018",
      name: "BERT",
      line: en ? "The vector changes with the sentence" : "El vector cambia según la frase",
      ex: en ? "“river bank” and “bank loan” are now far apart" : "«banco del parque» y «banco central» ya se separan",
      color: GOLD,
    },
    {
      year: "2021",
      name: "CLIP",
      line: en ? "Text and images on the same map" : "Texto e imágenes en el mismo mapa",
      ex: en ? "a photo of a cat falls near the word “cat”" : "la foto de un gato cae cerca de la palabra «gato»",
      color: GREEN,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "From Words to Images" : "De Palabras a Imágenes"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 114;
        const d = 0.2 + i * 0.6;
        return (
          <g key={r.name}>
            <Card x={40} y={y} w={720} h={98} r={14} delay={d} stroke={r.color} />
            <FadeText x="64" y={y + 42} fill={r.color} fontSize="20" fontWeight="900" delay={d + 0.1}>
              {r.year}
            </FadeText>
            <FadeText x="64" y={y + 66} fill={INK.muted} fontSize="13.5" fontWeight="700" delay={d + 0.15}>
              {r.name}
            </FadeText>
            <FadeText x="164" y={y + 42} fill={INK.text} fontSize="14.5" fontWeight="700" delay={d + 0.2}>
              {r.line}
            </FadeText>
            <FadeText x="164" y={y + 66} fill={INK.body} fontSize="12.5" delay={d + 0.3}>
              {r.ex}
            </FadeText>
            <rect x="600" y={y + 12} width="146" height="74" rx="10" fill="hsl(0,0%,7.5%)" stroke={INK.stroke} />
          </g>
        );
      })}
      {/* word2vec: one single dot for both meanings */}
      <Reveal delay={0.9} from="scale" spring>
        <circle cx="673" cy="118" r="7" fill={BLUE} />
        <text x="673" y="146" textAnchor="middle" fill={INK.body} fontSize="11.5">
          {en ? "bank" : "banco"}
        </text>
      </Reveal>
      {/* BERT: the two meanings split */}
      {[-1, 1].map((s) => (
        <m.g key={s} initial={{ opacity: 0, x: -s * 34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 1.7 }}>
          <circle cx={673 + s * 34} cy="232" r="7" fill={GOLD} />
          <text x={673 + s * 34} y="260" textAnchor="middle" fill={INK.body} fontSize="11.5">
            {s < 0 ? (en ? "river" : "parque") : en ? "money" : "dinero"}
          </text>
        </m.g>
      ))}
      {/* CLIP: picture and word meet */}
      <m.g initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 2.4 }}>
        <Image x={640} y={328} width={26} height={26} color={GREEN} />
      </m.g>
      <m.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 2.4 }}>
        <Type x={680} y={329} width={24} height={24} color={GREEN} />
      </m.g>
      <FadeText x="673" y="376" textAnchor="middle" fill={INK.body} fontSize="11.5" delay={3}>
        {en ? "cat" : "gato"}
      </FadeText>
      <FadeText x="400" y="450" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.8}>
        {en ? "Today whole paragraphs, photos or songs get an embedding" : "Hoy se hacen embeddings de párrafos, fotos o canciones enteras"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. How many numbers, and what they weigh ───────────── */

function SizeSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { name: "word2vec", dims: 300, gb: 1.2 },
    { name: "BERT base", dims: 768, gb: 3.1 },
    { name: "text-embedding-3-small", dims: 1536, gb: 6.1 },
    { name: "text-embedding-3-large", dims: 3072, gb: 12.3 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "How Many Numbers?" : "¿Cuántos Números?"}</SlideTitle>
      <FadeText x="244" y="92" fill={INK.muted} fontSize="12" delay={0.2}>
        {en ? "Numbers per embedding" : "Números por embedding"}
      </FadeText>
      <FadeText x="752" y="92" textAnchor="end" fill={INK.muted} fontSize="12" delay={0.2}>
        {en ? "1M texts take up" : "1M de textos ocupa"}
      </FadeText>
      {rows.map((r, i) => {
        const y = 106 + i * 62;
        const d = 0.3 + i * 0.3;
        const w = r.dims / 9.6;
        return (
          <g key={r.name}>
            <FadeText x="230" y={y + 26} textAnchor="end" fill={INK.text} fontSize="13" fontWeight="700" delay={d}>
              {r.name}
            </FadeText>
            <GrowBar x={244} y={y} w={w} h={40} r={8} fill={tone(38 + i * 7)} delay={d + 0.1} duration={1.1} />
            <CountUp x={256 + w} y={y + 26} fill={tone(70)} fontSize="15" fontWeight="800" to={r.dims} grouping delay={d + 0.1} duration={1.1} />
            <CountUp x={752} y={y + 26} textAnchor="end" fill={GOLD} fontSize="15" fontWeight="800" to={r.gb} decimals={1} suffix=" GB" delay={d + 0.4} duration={1.1} />
          </g>
        );
      })}
      <FadeText x="400" y="374" textAnchor="middle" fill={INK.dim} fontSize="12" delay={1.8}>
        {en ? "4 bytes per number, uncompressed · text-embedding-3 is from OpenAI" : "4 bytes por número, sin comprimir · text-embedding-3 es de OpenAI"}
      </FadeText>
      <FadeText x="400" y="414" textAnchor="middle" fill={INK.body} fontSize="14" delay={2.1}>
        {en ? "More numbers = more nuance, but more memory and slower searches" : "Más números = más matices, pero más memoria y búsquedas más lentas"}
      </FadeText>
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.4}>
        {en ? "The biggest is not always the one you need" : "El más grande no siempre es el que necesitas"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. What they are for, and two warnings ───────────── */

function UsesSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "What Are They For?" : "¿Para Qué Sirven?"}</SlideTitle>
      <IconCardGrid
        x={50}
        y={78}
        w={342}
        h={98}
        gapX={16}
        gapY={12}
        delay={0.2}
        stagger={0.3}
        fontSize={13}
        items={[
          { icon: Search, title: en ? "Search by meaning" : "Buscar por sentido", text: en ? "“fix my car” finds “auto repair”" : "«arreglar mi coche» encuentra «taller de autos»", color: BLUE },
          { icon: Library, title: "RAG", text: en ? "Finds the passages the AI needs to answer" : "Encuentra los textos que la IA necesita para responder", color: tone(62) },
          { icon: Sparkles, title: en ? "Recommend" : "Recomendar", text: en ? "Songs or products close to what you liked" : "Canciones o productos cercanos a lo que te gustó", color: PURPLE },
          { icon: Copy, title: en ? "Spot duplicates" : "Detectar duplicados", text: en ? "Two tickets that say the same in other words" : "Dos quejas que dicen lo mismo con otras palabras", color: GOLD },
        ]}
      />
      <Card x={50} y={302} w={700} h={118} r={14} delay={1.6} stroke={RED} fill="hsl(0,30%,8%)" />
      <IconBadge icon={TriangleAlert} x={92} y={361} size={44} color={RED} delay={1.8} />
      {(en
        ? ["Don't mix embeddings from two models: each has its own map.", "They inherit the biases of the texts they learned from.", "Close doesn't mean true: only that it talks about the same thing."]
        : ["No mezcles embeddings de dos modelos: cada uno tiene su mapa.", "Heredan los sesgos de los textos con los que aprendieron.", "Cercano no es verdadero: solo que habla de lo mismo."]
      ).map((t, i) => (
        <FadeText key={t} x="132" y={336 + i * 28} fill={INK.text} fontSize="13.5" delay={2 + i * 0.3}>
          {t}
        </FadeText>
      ))}
      <FadeText x="400" y="456" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3}>
        {en ? "Next: where millions of them are stored" : "A continuación: dónde se guardan cuando son millones"}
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
          { icon: Hash, text: en ? "An embedding is a list of numbers with meaning" : "Un embedding es una lista de números con significado", color: tone(62) },
          { icon: MapPin, text: en ? "Similar things end up close on the map" : "Lo parecido queda cerca en el mapa", color: ORANGE },
          { icon: BookOpen, text: en ? "It is learned from context, not from definitions" : "Se aprende del contexto, no de definiciones", color: BLUE },
          { icon: Image, text: en ? "It works for words, sentences and images" : "Sirve para palabras, frases e imágenes", color: GREEN },
          { icon: Search, text: en ? "It powers search, RAG and recommendations" : "Mueve la búsqueda, el RAG y las recomendaciones", color: PURPLE },
          { icon: Database, text: en ? "Each model has its own map: don't mix them" : "Cada modelo tiene su propio mapa: no los mezcles", color: RED },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
