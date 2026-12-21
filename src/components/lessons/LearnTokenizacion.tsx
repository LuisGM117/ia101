import { m } from "motion/react";
import {
  BarChart3,
  BookOpen,
  Brain,
  Coins,
  Globe,
  Hash,
  Lightbulb,
  Scissors,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
  FadeText,
  FlowDots,
  GrowBar,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,62%,60%)";
const PURPLE = "hsl(270,60%,68%)";
const BLUE = "hsl(200,65%,62%)";

export function LearnTokenizacion() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Tokenization" : "Tokenización"}
      subtitle={
        en
          ? "Breaking words into processable fragments"
          : "Romper palabras en fragmentos procesables"
      }
      hue={330}
      sat={70}
      slides={[
        WhatSlide,
        BpeSlide,
        PracticeSlide,
        LanguageSlide,
        CompareSlide,
        MoneySlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. A phrase splits into tokens, each with its ID ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const toks = en
    ? ['"art"', '"ificial"', '" intel"', '"ligence"']
    : ['"int"', '"elig"', '"encia"', '" art"', '"ificial"'];
  const x0 = 400 - ((toks.length - 1) * 115) / 2;
  return (
    <g>
      <SlideTitle>
        {en ? "What is Tokenization?" : "¿Qué es la Tokenización?"}
      </SlideTitle>
      <Typewriter
        x="400"
        y="104"
        textAnchor="middle"
        fill={INK.text}
        fontSize="20"
        fontWeight="700"
        delay={0.2}
        speed={26}
        text={en ? '"artificial intelligence"' : '"inteligencia artificial"'}
      />
      <Reveal from="down" delay={1.2}>
        <Scissors x={334} y={122} width={16} height={16} color={tone(60)} />
        <text
          x="410"
          y="135"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="14"
        >
          {"↓ " + (en ? "tokenizer" : "tokenizador")}
        </text>
      </Reveal>
      {toks.map((t, i) => {
        const x = x0 + i * 115;
        const d = 1.5 + i * 0.18;
        return (
          <g key={i}>
            <m.g
              initial={{ opacity: 0, x: 400 - x, y: -40, scale: 0.6 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 15,
                delay: d,
              }}
            >
              <rect
                x={x - 50}
                y={156}
                width="100"
                height="36"
                rx="8"
                fill={tone(12)}
                stroke={tone(45)}
                strokeWidth="1.5"
              />
              <text
                x={x}
                y={179}
                textAnchor="middle"
                fill={tone(72)}
                fontSize="13.5"
                fontWeight="700"
              >
                {t}
              </text>
            </m.g>
            <CountUp
              x={x}
              y={212}
              textAnchor="middle"
              fill={INK.muted}
              fontSize="12"
              prefix="ID: "
              to={1200 + i * 347}
              delay={d + 0.4}
              duration={0.8}
            />
          </g>
        );
      })}
      <Card
        x={110}
        y={240}
        w={580}
        h={170}
        r={16}
        delay={2.6}
        fill={tone(7, 0.8)}
      />
      <ConceptList
        x={160}
        y={280}
        dy={45}
        delay={2.8}
        fontSize={14.5}
        items={[
          {
            icon: Hash,
            text: en
              ? "Each token becomes a unique number"
              : "Cada token se convierte en un número único",
            color: tone(66),
          },
          {
            icon: Brain,
            text: en
              ? "The model only understands numbers, not letters"
              : "El modelo solo entiende números, no letras",
            color: PURPLE,
          },
          {
            icon: BarChart3,
            text: en
              ? "GPT-4 uses ~100,000 tokens in its vocabulary"
              : "GPT-4 usa ~100,000 tokens en su vocabulario",
            color: BLUE,
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. BPE: letters merge into bigger pieces ───────────── */

function BpeSlide() {
  const { en, tone } = useDeck();
  const steps = [
    en
      ? "Start with individual characters: h,e,l,l,o"
      : "Empieza con caracteres individuales: h,o,l,a",
    en
      ? 'Find most frequent pair: "h"+"e" → "he"'
      : 'Encuentra par más frecuente: "h"+"o" → "ho"',
    en
      ? 'Repeat: "he"+"llo" → "hello" (1 token)'
      : 'Repite: "ho"+"la" → "hola" (1 token)',
    en ? "Common words = 1 token" : "Palabras comunes = 1 token",
    en ? "Rare words = multiple tokens" : "Palabras raras = múltiples tokens",
  ];
  const stages = en
    ? [["h", "e", "l", "l", "o"], ["he", "l", "l", "o"], ["hello"]]
    : [["h", "o", "l", "a"], ["ho", "l", "a"], ["hola"]];
  const chipW = (s: string) => 22 + s.length * 11;
  return (
    <g>
      <SlideTitle
        sub={
          "Byte Pair Encoding — " +
          (en ? "the most used method" : "el método más usado")
        }
      >
        {en ? "How BPE Works" : "Cómo funciona BPE"}
      </SlideTitle>
      {steps.map((s, i) => {
        const y = 124 + i * 64;
        const d = 0.3 + i * 0.25;
        return (
          <g key={i}>
            <m.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d,
              }}
            >
              <circle
                cx="66"
                cy={y - 5}
                r="16"
                fill={tone(12)}
                stroke={tone(45)}
                strokeWidth="1.5"
              />
              <text
                x="66"
                y={y}
                textAnchor="middle"
                fill={tone(72)}
                fontSize="13.5"
                fontWeight="900"
              >
                {i + 1}
              </text>
            </m.g>
            <FadeText
              x="96"
              y={y}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.1}
            >
              {s}
            </FadeText>
          </g>
        );
      })}

      {/* Live merge demo */}
      <Card
        x={484}
        y={96}
        w={280}
        h={300}
        r={16}
        delay={0.4}
        stroke={tone(35)}
        fill={tone(7)}
      />
      {stages.map((row, si) => {
        const y = 136 + si * 100;
        const total = row.reduce((a, s) => a + chipW(s) + 6, -6);
        let cx = 624 - total / 2;
        const d = 0.8 + si * 0.9;
        return (
          <g key={si}>
            {row.map((s, k) => {
              const w = chipW(s);
              const x = cx;
              cx += w + 6;
              const merged = si > 0 && k === 0;
              return (
                <m.g
                  key={k}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 13,
                    delay: d + k * 0.06,
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height="36"
                    rx="8"
                    fill={merged ? tone(20) : INK.panelHi}
                    stroke={merged ? tone(60) : INK.stroke}
                    strokeWidth={merged ? 2 : 1}
                  />
                  <text
                    x={x + w / 2}
                    y={y + 23}
                    textAnchor="middle"
                    fill={merged ? tone(78) : INK.text}
                    fontSize="15"
                    fontWeight="800"
                    fontFamily="ui-monospace, monospace"
                  >
                    {s}
                  </text>
                </m.g>
              );
            })}
            {si < 2 && (
              <Reveal from="down" delay={d + 0.5}>
                <text
                  x="624"
                  y={y + 70}
                  textAnchor="middle"
                  fill={tone(60)}
                  fontSize="18"
                  fontWeight="900"
                >
                  ↓
                </text>
              </Reveal>
            )}
          </g>
        );
      })}
      <m.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
      >
        <Pulse scale={1.08} duration={1.4}>
          <rect
            x={624 - chipW(stages[2][0]) / 2 - 6}
            y={330}
            width={chipW(stages[2][0]) + 12}
            height="48"
            rx="12"
            fill="none"
            stroke={tone(60)}
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </Pulse>
      </m.g>

      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={2}
      >
        {en
          ? "The vocabulary is built by merging frequent pairs"
          : "El vocabulario se construye fusionando pares frecuentes"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Tokens in practice ───────────── */

function PracticeSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { text: '"Hello world"', n: 2, color: GREEN },
    { text: '"Hola mundo"', n: 3, color: GOLD },
    { text: '"こんにちは"', n: 5, color: RED },
    { text: '"🤖"', n: 2, color: PURPLE },
    { text: '"def hello():"', n: 5, color: BLUE },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Tokens in Practice" : "Tokens en la Práctica"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 80 + i * 66;
        const d = 0.2 + i * 0.2;
        return (
          <g key={r.text}>
            <Card
              x={80}
              y={y}
              w={640}
              h={52}
              r={12}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="112"
              y={y + 32}
              fill={INK.text}
              fontSize="16"
              fontWeight="600"
              delay={d + 0.1}
            >
              {r.text}
            </FadeText>
            {Array.from({ length: r.n }).map((_, k) => (
              <m.rect
                key={k}
                x={340 + k * 26}
                y={y + 16}
                width="20"
                height="20"
                rx="5"
                fill={r.color}
                fillOpacity="0.35"
                stroke={r.color}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 14,
                  delay: d + 0.4 + k * 0.1,
                }}
              />
            ))}
            <m.g
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: d + 0.5 }}
            >
              <rect
                x="560"
                y={y + 12}
                width="130"
                height="28"
                rx="8"
                fill={tone(8)}
                stroke={r.color}
                strokeWidth="1.5"
              />
              <text
                x="625"
                y={y + 31}
                textAnchor="middle"
                fill={r.color}
                fontSize="13.5"
                fontWeight="800"
              >
                {r.n + " tokens"}
              </text>
            </m.g>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="432"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "1 token ≈ ¾ of a word in English"
          : "1 token ≈ ¾ de una palabra en inglés"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Language matters ───────────── */

function LanguageSlide() {
  const { en, tone } = useDeck();
  const rows = [
    { lang: "English", text: '"The cat sat on the mat"', tokens: 6 },
    { lang: "Español", text: '"El gato se sentó en la alfombra"', tokens: 9 },
    { lang: "Deutsch", text: '"Die Katze saß auf der Matte"', tokens: 11 },
    { lang: "日本語", text: '"猫がマットの上に座った"', tokens: 15 },
    { lang: "العربية", text: '"جلست القطة على السجادة"', tokens: 18 },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Same meaning, different token count"
            : "Mismo significado, diferente número de tokens"
        }
      >
        {en ? "Language Matters" : "El Idioma Importa"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 100 + i * 64;
        const d = 0.2 + i * 0.22;
        return (
          <g key={r.lang}>
            <Card
              x={50}
              y={y}
              w={700}
              h={50}
              r={10}
              delay={d}
              stroke={INK.stroke}
            />
            <FadeText
              x="72"
              y={y + 30}
              fill={tone(68)}
              fontSize="13.5"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.lang}
            </FadeText>
            <FadeText
              x="164"
              y={y + 30}
              fill={INK.body}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.text}
            </FadeText>
            <rect
              x="490"
              y={y + 18}
              width="160"
              height="14"
              rx="7"
              fill={INK.panelHi}
            />
            <GrowBar
              x={490}
              y={y + 18}
              w={(160 * r.tokens) / 18}
              h={14}
              r={7}
              fill={tone(35 + r.tokens * 1.8)}
              delay={d + 0.3}
              duration={1}
            />
            <CountUp
              x="734"
              y={y + 30}
              textAnchor="end"
              fill={INK.text}
              fontSize="13"
              fontWeight="800"
              to={r.tokens}
              suffix=" tokens"
              delay={d + 0.3}
              duration={1}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="444"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Non-English languages cost more tokens (and $)"
          : "Idiomas no-inglés cuestan más tokens (y $)"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Tokenizers compared ───────────── */

function CompareSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      name: "GPT-4 (cl100k)",
      vocab: "100K",
      size: 100,
      method: "BPE",
      company: "OpenAI",
    },
    {
      name: "Claude",
      vocab: en ? "Undisclosed" : "No publicado",
      size: 0,
      method: "BPE",
      company: "Anthropic",
    },
    {
      name: "Llama 3 (tiktoken)",
      vocab: "128K",
      size: 128,
      method: "BPE",
      company: "Meta",
    },
    {
      name: "Gemini (SentencePiece)",
      vocab: "256K",
      size: 256,
      method: "BPE+Unigram",
      company: "Google",
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Tokenizers Compared" : "Tokenizadores Comparados"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 84 + i * 80;
        const d = 0.2 + i * 0.25;
        return (
          <g key={r.name}>
            <Card
              x={50}
              y={y}
              w={700}
              h={64}
              r={14}
              delay={d}
              stroke={tone(25)}
            />
            <FadeText
              x="76"
              y={y + 28}
              fill={INK.text}
              fontSize="15"
              fontWeight="800"
              delay={d + 0.1}
            >
              {r.name}
            </FadeText>
            <FadeText
              x="76"
              y={y + 48}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.15}
            >
              {r.company}
            </FadeText>
            <FadeText
              x="320"
              y={y + 28}
              fill={tone(66)}
              fontSize="13.5"
              fontWeight="800"
              delay={d + 0.2}
            >
              {"Vocab: " + r.vocab}
            </FadeText>
            <FadeText
              x="320"
              y={y + 48}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.25}
            >
              {r.method}
            </FadeText>
            <rect
              x="520"
              y={y + 25}
              width="206"
              height="14"
              rx="7"
              fill={INK.panelHi}
            />
            {r.size > 0 ? (
              <GrowBar
                x={520}
                y={y + 25}
                w={(206 * r.size) / 256}
                h={14}
                r={7}
                fill={tone(45 + r.size / 12)}
                delay={d + 0.4}
                duration={1.1}
              />
            ) : (
              <m.rect
                x="520"
                y={y + 25}
                width="206"
                height="14"
                rx="7"
                fill="none"
                stroke={tone(50)}
                strokeDasharray="4 4"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: d + 0.4 }}
              />
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={1.6}
      >
        {en
          ? "Larger vocab = fewer tokens per text = faster"
          : "Mayor vocabulario = menos tokens por texto = más rápido"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Tokens = money: a meter that ticks as tokens flow ───────────── */

function MoneySlide() {
  const { en, tone } = useDeck();
  const items = [
    {
      icon: Coins,
      text: en
        ? "APIs charge per token (input + output)"
        : "APIs cobran por token (input + output)",
      color: GOLD,
    },
    {
      icon: BarChart3,
      text: en
        ? "Billed per million tokens (GPT-4 in 2023: $30)"
        : "Se cobra por millón de tokens (GPT-4 en 2023: $30)",
      color: BLUE,
    },
    {
      icon: BookOpen,
      text: en
        ? "An average book = ~100K tokens"
        : "Un libro promedio = ~100K tokens",
      color: tone(66),
    },
    {
      icon: Globe,
      text: en
        ? "Spanish text costs ~1.5x more than English"
        : "Texto en español cuesta ~1.5x más que inglés",
      color: GREEN,
    },
    {
      icon: Lightbulb,
      text: en
        ? "Tip: concise prompts save money"
        : "Tip: prompts concisos ahorran dinero",
      color: GOLD,
    },
    {
      icon: Zap,
      text: en
        ? "Fewer tokens = faster responses"
        : "Menos tokens = respuestas más rápidas",
      color: PURPLE,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Why Tokens = Money" : "Por qué Tokens = Dinero"}
      </SlideTitle>
      <ConceptList
        x={70}
        y={110}
        dy={56}
        delay={0.3}
        fontSize={14}
        items={items}
      />

      <Card
        x={590}
        y={90}
        w={170}
        h={330}
        r={16}
        delay={0.5}
        stroke={tone(35)}
        fill={tone(7)}
      />
      <CountUp
        x="675"
        y="140"
        textAnchor="middle"
        fill={tone(72)}
        fontSize="20"
        fontWeight="900"
        to={1000}
        grouping
        delay={1}
        duration={3}
      />
      <FadeText
        x="675"
        y="160"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={1}
      >
        tokens
      </FadeText>
      <FlowDots
        path="M675,176 L675,300"
        count={5}
        dur={1.2}
        r={4}
        color={tone(65)}
        delay={1}
      />
      <Pulse scale={1.12} duration={1.2} delay={1}>
        <Coins x={651} y={300} width={48} height={48} color={GOLD} />
      </Pulse>
      <CountUp
        x="675"
        y="392"
        textAnchor="middle"
        fill={GOLD}
        fontSize="20"
        fontWeight="900"
        prefix="$"
        to={0.03}
        decimals={2}
        delay={1}
        duration={3}
      />
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  const c = tone(66);
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={60}
        y={74}
        w={680}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={108}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={[
          {
            icon: Scissors,
            text: en
              ? "Split text into numeric fragments"
              : "Dividir texto en fragmentos numéricos",
            color: c,
          },
          {
            icon: Hash,
            text: en
              ? "Each token has a unique ID in the vocabulary"
              : "Cada token tiene un ID único en el vocabulario",
            color: c,
          },
          {
            icon: BarChart3,
            text: en
              ? "BPE: most used method (merge frequent pairs)"
              : "BPE: el método más usado (fusionar pares frecuentes)",
            color: BLUE,
          },
          {
            icon: Globe,
            text: en
              ? "Language affects how many tokens are used"
              : "El idioma afecta cuántos tokens se usan",
            color: GREEN,
          },
          {
            icon: Coins,
            text: en
              ? "More tokens = more cost and time"
              : "Más tokens = más costo y tiempo",
            color: GOLD,
          },
          {
            icon: Zap,
            text: en
              ? "Larger vocabularies = fewer tokens = faster"
              : "Vocabularios más grandes = menos tokens = más rápido",
            color: PURPLE,
          },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
