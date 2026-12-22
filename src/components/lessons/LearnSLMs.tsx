import { m } from "./kit/motion";
import {
  Brain,
  Building2,
  Car,
  Cloud,
  Code2,
  Cpu,
  DollarSign,
  Gift,
  Globe,
  HardDrive,
  Hospital,
  Lock,
  MemoryStick,
  Package,
  Plane,
  Smartphone,
  Sparkles,
  Timer,
  WifiOff,
  Zap,
  Keyboard,
  Languages,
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
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  useDeck,
  wrapWords,
} from "./kit";

const BLUE = "hsl(220,75%,65%)";
const ORANGE = "hsl(30,80%,60%)";
const PURPLE = "hsl(270,60%,68%)";
const RED = "hsl(0,65%,60%)";

export function LearnSLMs() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="SLMs (Small Language Models)"
      subtitle={
        en
          ? "Small efficient models that run without internet"
          : "Modelos pequeños y eficientes que funcionan sin internet"
      }
      hue={160}
      sat={70}
      slides={[
        VersusSlide,
        SizeSlide,
        PopularSlide,
        LocalSlide,
        UsesSlide,
        QuantSlide,
        SummarySlide,
      ]}
    />
  );
}

/** A phone outline with a glowing chip. (x, y) is its center. */
function Phone({
  x,
  y,
  w = 56,
  h = 96,
  delay = 0,
  color,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  delay?: number;
  color?: string;
}) {
  const { tone, ids } = useDeck();
  const c = color ?? tone(60);
  return (
    <Reveal from="scale" spring delay={delay}>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={w / 6}
        fill={INK.panelHi}
        stroke={c}
        strokeWidth="2"
      />
      <rect
        x={x - 8}
        y={y - h / 2 + 6}
        width="16"
        height="3"
        rx="1.5"
        fill={INK.stroke}
      />
      <Pulse scale={1.12} duration={1.8} delay={delay}>
        <rect
          x={x - w / 4}
          y={y - w / 4}
          width={w / 2}
          height={w / 2}
          rx="5"
          fill={tone(14)}
          stroke={c}
          strokeWidth="1.5"
          filter={`url(#${ids.glow})`}
        />
        <Brain
          x={x - w / 6}
          y={y - w / 6}
          width={w / 3}
          height={w / 3}
          color={c}
        />
      </Pulse>
    </Reveal>
  );
}

/* ───────────── 0. LLM vs SLM ───────────── */

function VersusSlide() {
  const { en, tone, reduced } = useDeck();
  const llm: { icon: LucideIcon; text: string }[] = [
    { icon: Building2, text: en ? "Cloud servers" : "Servidores en la nube" },
    {
      icon: DollarSign,
      text: en ? "$20+/month per user" : "$20+/mes por usuario",
    },
    { icon: Globe, text: en ? "Requires internet" : "Requiere internet" },
    {
      icon: Brain,
      text: en ? "Hundreds of B parameters" : "Cientos de B de parámetros",
    },
    { icon: Timer, text: en ? "High latency" : "Alta latencia" },
  ];
  const slm: { icon: LucideIcon; text: string }[] = [
    {
      icon: Smartphone,
      text: en ? "On your phone/laptop" : "En tu teléfono/laptop",
    },
    { icon: Gift, text: en ? "Free, local" : "Gratis, local" },
    { icon: Plane, text: en ? "No internet needed" : "Sin internet" },
    { icon: Brain, text: en ? "1-13B parameters" : "1-13B parámetros" },
    { icon: Zap, text: en ? "Low latency" : "Baja latencia" },
  ];
  const list = (items: typeof llm, x: number, color: string, d: number) =>
    items.map((it, i) => (
      <Reveal key={it.text} from="left" delay={d + i * 0.12}>
        <it.icon x={x} y={243 + i * 30} width={17} height={17} color={color} />
        <text x={x + 28} y={256 + i * 30} fill={INK.body} fontSize="13">
          {it.text}
        </text>
      </Reveal>
    ));
  return (
    <g>
      <SlideTitle>LLM vs SLM</SlideTitle>

      {/* LLM: a far-away cloud, a slow round trip */}
      <Card x={50} y={76} w={330} h={326} r={16} delay={0.2} stroke={BLUE}>
        <text
          x="215"
          y="104"
          textAnchor="middle"
          fill={BLUE}
          fontSize="17"
          fontWeight="800"
        >
          LLM ({en ? "Large" : "Grande"})
        </text>
      </Card>
      <Reveal from="down" delay={0.4}>
        <Cloud x={84} y={118} width={70} height={70} color={BLUE} />
      </Reveal>
      <Reveal from="scale" delay={0.5}>
        <rect
          x="310"
          y="140"
          width="34"
          height="56"
          rx="6"
          fill={INK.panelHi}
          stroke={INK.muted}
          strokeWidth="1.5"
        />
        <rect x="322" y="146" width="10" height="2" rx="1" fill={INK.stroke} />
      </Reveal>
      <DrawPath
        d="M156,154 C210,124 260,206 308,168"
        stroke={BLUE}
        strokeOpacity="0.4"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={0.7}
        duration={0.6}
      />
      <FlowDots
        path="M156,154 C210,124 260,206 308,168"
        count={1}
        dur={3.4}
        r={3.5}
        color={BLUE}
        delay={1.2}
      />
      <m.text
        x="232"
        y="214"
        textAnchor="middle"
        fill={INK.dim}
        fontSize="13"
        fontWeight="800"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0.2, 1, 0.2] }}
        transition={{
          duration: 1.4,
          repeat: reduced ? 0 : Infinity,
          delay: 1.2,
        }}
      >
        · · ·
      </m.text>
      {list(llm, 96, BLUE, 0.8)}

      {/* SLM: the brain lives in the device */}
      <Card
        x={420}
        y={76}
        w={330}
        h={326}
        r={16}
        delay={0.4}
        stroke={tone(50)}
        fill={tone(5)}
        glow
      >
        <text
          x="585"
          y="104"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="17"
          fontWeight="800"
        >
          SLM ({en ? "Small" : "Pequeño"})
        </text>
      </Card>
      <Phone x={585} y={170} w={52} h={86} delay={0.7} />
      <Reveal from="scale" spring delay={1.1}>
        <circle cx="642" cy="136" r="13" fill={INK.panelHi} stroke={tone(45)} />
        <WifiOff x={634} y={128} width={16} height={16} color={tone(65)} />
      </Reveal>
      {list(slm, 466, tone(65), 1)}

      <FadeText
        x="400"
        y="446"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2}
      >
        {en
          ? "Less powerful but more accessible and private"
          : "Menos potente pero más accesible y privado"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Size comparison ───────────── */

function SizeSlide() {
  const { en, tone, reduced } = useDeck();
  const models = [
    {
      label: "DeepSeek V4-Pro",
      w: 420,
      to: 1600,
      prefix: "",
      suffix: "B",
      decimals: 0,
      color: BLUE,
      big: true,
    },
    {
      label: "Llama 3.1",
      w: 106,
      to: 405,
      prefix: "",
      suffix: "B",
      decimals: 0,
      color: ORANGE,
      big: true,
    },
    {
      label: "Ministral 3",
      w: 14,
      to: 8,
      prefix: "",
      suffix: "B",
      decimals: 0,
      color: tone(50),
      big: false,
    },
    {
      label: "Phi-4-mini",
      w: 9,
      to: 3.8,
      prefix: "",
      suffix: "B",
      decimals: 1,
      color: tone(56),
      big: false,
    },
    {
      label: "Llama 3.2",
      w: 6,
      to: 1,
      prefix: "",
      suffix: "B",
      decimals: 0,
      color: tone(62),
      big: false,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Size Comparison" : "Comparación de Tamaño"}
      </SlideTitle>
      <DrawLine
        x1={240}
        y1={84}
        x2={240}
        y2={404}
        stroke={INK.stroke}
        strokeWidth="1.5"
        strokeDasharray="3 4"
        delay={0.1}
        duration={0.6}
      />
      {models.map((md, i) => {
        const y = 96 + i * 62;
        const d = 0.3 + i * 0.25;
        // Icon goes 12px after the final count label (monospaced: 0.6em per glyph at 13.5px)
        const shown =
          md.prefix +
          md.to.toLocaleString("en-US", { minimumFractionDigits: md.decimals, maximumFractionDigits: md.decimals }) +
          md.suffix;
        const iconX = 256 + md.w + shown.length * 13.5 * 0.6 + 12;
        return (
          <g key={md.label}>
            <FadeText
              x="70"
              y={y + 21}
              fill={INK.text}
              fontSize="14"
              fontWeight="600"
              delay={d}
            >
              {md.label}
            </FadeText>
            <GrowBar
              x={240}
              y={y}
              w={md.w}
              h={32}
              r={7}
              fill={md.color}
              delay={d + 0.2}
              duration={1.1}
            />
            {!md.big && !reduced && (
              <m.rect
                x={236}
                y={y - 4}
                width={md.w + 8}
                height="40"
                rx="9"
                fill="none"
                stroke={md.color}
                strokeWidth="1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.8, delay: d + 1.2, repeat: Infinity }}
              />
            )}
            <CountUp
              x={256 + md.w}
              y={y + 21}
              fill={md.color}
              fontSize="13.5"
              fontWeight="800"
              to={md.to}
              prefix={md.prefix}
              suffix={md.suffix}
              decimals={md.decimals}
              grouping
              delay={d + 0.2}
              duration={1.1}
            />
            {/* Where it runs */}
            <Reveal from="scale" spring delay={d + 1}>
              {md.big ? (
                <Cloud
                  x={iconX}
                  y={y + 4}
                  width={24}
                  height={24}
                  color={md.color}
                />
              ) : (
                <Smartphone
                  x={iconX}
                  y={y + 4}
                  width={22}
                  height={24}
                  color={md.color}
                />
              )}
            </Reveal>
          </g>
        );
      })}
      <Card
        x={140}
        y={420}
        w={520}
        h={44}
        r={22}
        delay={2}
        stroke={tone(50)}
        fill={tone(6)}
        glow
      >
        <text
          x="400"
          y="447"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "SLMs are 50 to 1,600 times smaller than LLMs"
            : "Los SLMs son de 50 a 1,600 veces más pequeños que los LLMs"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. Popular SLMs ───────────── */

function PopularSlide() {
  const { en, tone, reduced } = useDeck();
  const models = [
    {
      name: "Phi-4-mini (Microsoft)",
      size: "3.8B",
      note: en ? "Runs on laptops" : "Corre en laptops",
      color: PURPLE,
    },
    {
      name: "Llama 3.2 (Meta)",
      size: "1-3B",
      note: en ? "Built for mobile" : "Diseñado para móviles",
      color: ORANGE,
    },
    {
      name: "Gemma 4 (Google)",
      size: "E2B-E4B",
      note: en ? "Phones; hears audio too" : "Móviles; también oye audio",
      color: "hsl(210,75%,62%)",
    },
    {
      name: "Ministral 3 (Mistral)",
      size: "3-14B",
      note: en ? "It also sees images" : "También ve imágenes",
      color: "hsl(0,0%,72%)",
    },
    {
      name: "gpt-oss-20b (OpenAI)",
      size: "21B",
      note: en ? "Runs with 16 GB of memory" : "Funciona con 16 GB",
      color: "hsl(50,85%,60%)",
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Popular SLMs" : "SLMs Populares"}</SlideTitle>
      {models.map((md, i) => {
        const y = 78 + i * 64;
        const d = 0.2 + i * 0.2;
        return (
          <g key={md.name}>
            <Card
              x={60}
              y={y}
              w={680}
              h={52}
              r={12}
              delay={d}
              stroke={md.color}
            >
              <text
                x="118"
                y={y + 32}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {md.name}
              </text>
              <rect
                x="352"
                y={y + 13}
                width="76"
                height="26"
                rx="7"
                fill={tone(9)}
                stroke={tone(40)}
              />
              <text
                x="390"
                y={y + 31}
                textAnchor="middle"
                fill={tone(70)}
                fontSize="13"
                fontWeight="800"
              >
                {md.size}
              </text>
              <text x="446" y={y + 31} fill={INK.body} fontSize="13">
                {md.note}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <rect
                x="80"
                y={y + 13}
                width="26"
                height="26"
                rx="6"
                fill={INK.panelHi}
                stroke={md.color}
              />
              <Cpu x={84} y={y + 17} width={18} height={18} color={md.color} />
            </Reveal>
            {/* A little "speed" pulse that runs along each row */}
            {!reduced && (
              <m.rect
                x={680}
                y={y + 22}
                width="40"
                height="8"
                rx="4"
                fill={md.color}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: [0, 0.8, 0], scaleX: [0, 1, 0] }}
                style={{ transformOrigin: "0% 50%" }}
                transition={{
                  duration: 1.4,
                  delay: d + 1,
                  repeat: Infinity,
                  repeatDelay: 1 + i * 0.2,
                }}
              />
            )}
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={1.4}
      >
        {en
          ? "Getting more capable with fewer parameters"
          : "Cada vez más capaces con menos parámetros"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. How do they run locally? ───────────── */

function LocalSlide() {
  const { en, tone } = useDeck();
  const stages: { x: number; icon: LucideIcon; label: string; sub: string }[] =
    [
      {
        x: 200,
        icon: Smartphone,
        label: en ? "Your device" : "Tu dispositivo",
        sub: en ? "Phone/Laptop" : "Celular/Laptop",
      },
      {
        x: 400,
        icon: Package,
        label: "Ollama / LM Studio",
        sub: en ? "Runtime" : "Motor",
      },
      {
        x: 600,
        icon: Brain,
        label: en ? "SLM Model" : "Modelo SLM",
        sub: "GGUF / ONNX",
      },
    ];
  const reqs: { icon: LucideIcon; text: string; fill: number }[] = [
    {
      icon: MemoryStick,
      text: en ? "4-16 GB RAM" : "4-16 GB de RAM",
      fill: 0.55,
    },
    {
      icon: HardDrive,
      text: en ? "2-8 GB storage" : "2-8 GB de almacenamiento",
      fill: 0.35,
    },
    {
      icon: Cpu,
      text: en ? "No GPU needed (CPU works)" : "No requiere GPU (CPU funciona)",
      fill: 0.7,
    },
    {
      icon: WifiOff,
      text: en ? "Zero internet needed" : "Cero internet necesario",
      fill: 0,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "How Do They Run Locally?" : "¿Cómo funcionan localmente?"}
      </SlideTitle>
      {stages.map((s, i) => {
        const d = 0.2 + i * 0.3;
        return (
          <g key={s.label}>
            <Card
              x={s.x - 84}
              y={84}
              w={168}
              h={108}
              r={14}
              delay={d}
              stroke={tone(45)}
              fill={tone(5)}
            >
              <text
                x={s.x}
                y="160"
                textAnchor="middle"
                fill={INK.text}
                fontSize="13"
                fontWeight="700"
              >
                {s.label}
              </text>
              <text
                x={s.x}
                y="178"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {s.sub}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={s.x}
              y={120}
              size={40}
              delay={d + 0.15}
            />
            {i < 2 && (
              <>
                <DrawLine
                  x1={s.x + 88}
                  y1={138}
                  x2={s.x + 112}
                  y2={138}
                  stroke={tone(50)}
                  strokeWidth="2"
                  delay={d + 0.3}
                  duration={0.3}
                />
                <FlowDots
                  path={`M${s.x + 87},138 L${s.x + 113},138`}
                  count={2}
                  dur={0.9}
                  r={3}
                  color={tone(78)}
                  delay={d + 0.6}
                />
              </>
            )}
          </g>
        );
      })}

      <FadeText
        x="400"
        y="236"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="16"
        fontWeight="800"
        delay={1.2}
      >
        {en ? "Requirements" : "Requisitos"}
      </FadeText>
      {reqs.map((r, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 70 + col * 340;
        const y = 254 + row * 90;
        const d = 1.4 + i * 0.2;
        return (
          <g key={r.text}>
            <Card x={x} y={y} w={320} h={76} r={14} delay={d} stroke={tone(35)}>
              <text
                x={x + 64}
                y={y + 32}
                fill={INK.text}
                fontSize="13.5"
                fontWeight="600"
              >
                {r.text}
              </text>
              <rect
                x={x + 64}
                y={y + 46}
                width="230"
                height="10"
                rx="5"
                fill={INK.panelHi}
              />
            </Card>
            <IconBadge
              icon={r.icon}
              x={x + 34}
              y={y + 38}
              size={38}
              delay={d + 0.15}
              ripple={false}
            />
            {r.fill > 0 ? (
              <GrowBar
                x={x + 64}
                y={y + 46}
                w={230 * r.fill}
                h={10}
                r={5}
                fill={tone(55)}
                delay={d + 0.4}
                duration={1}
              />
            ) : (
              // Empty track: the value sits just after its end instead of on top of it
              <FadeText
                x={x + 302}
                y={y + 55}
                fill={tone(70)}
                fontSize="12"
                fontWeight="800"
                delay={d + 0.5}
              >
                0
              </FadeText>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 4. Real use cases around one device ───────────── */

function UsesSlide() {
  const { en, tone } = useDeck();
  const uses: { icon: LucideIcon; text: string; color: string }[] = [
    {
      icon: Keyboard,
      text: en
        ? "Smart keyboard autocorrect"
        : "Autocorrector inteligente en el teclado",
      color: tone(65),
    },
    {
      icon: Hospital,
      text: en
        ? "Medical AI in areas without internet"
        : "IA médica en zonas sin internet",
      color: RED,
    },
    {
      icon: Lock,
      text: en
        ? "Data never leaves your device"
        : "Datos nunca salen del dispositivo",
      color: "hsl(45,85%,62%)",
    },
    {
      icon: Car,
      text: en
        ? "In-car assistants without connection"
        : "Asistentes en autos sin conexión",
      color: BLUE,
    },
    {
      icon: Code2,
      text: en ? "Local code autocomplete" : "Autocompletar código localmente",
      color: PURPLE,
    },
    {
      icon: Languages,
      text: en
        ? "Real-time offline translation"
        : "Traducción offline en tiempo real",
      color: ORANGE,
    },
  ];
  const shine = en ? "Privacy + Speed + No cost = SLMs shine" : "Privacidad + Velocidad + Sin costo = SLMs brillan";
  return (
    <g>
      <SlideTitle>{en ? "Real Use Cases" : "Casos de Uso Reales"}</SlideTitle>
      <Phone x={400} y={228} w={84} h={150} delay={0.2} />
      {uses.map((u, i) => {
        const left = i < 3;
        const row = i % 3;
        const x = left ? 40 : 480;
        const y = 92 + row * 98;
        const d = 0.5 + i * 0.18;
        const lines = wrapWords(u.text, 26);
        const edge = left ? x + 280 : x;
        const path = left
          ? `M${edge},${y + 34} L${356},${228}`
          : `M${edge},${y + 34} L${444},${228}`;
        return (
          <g key={u.text}>
            <DrawLine
              x1={edge}
              y1={y + 34}
              x2={left ? 356 : 444}
              y2={228}
              stroke={u.color}
              strokeOpacity="0.35"
              strokeWidth="1.5"
              delay={d + 0.2}
              duration={0.4}
            />
            <FlowDots
              path={path}
              count={1}
              dur={1.6}
              r={3}
              color={u.color}
              delay={d + 0.6}
            />
            <Card x={x} y={y} w={280} h={68} r={14} delay={d} stroke={u.color}>
              {lines.map((line, li) => (
                <text
                  key={line}
                  x={x + 62}
                  y={y + (lines.length > 1 ? 30 + li * 18 : 39)}
                  fill={INK.text}
                  fontSize="13"
                >
                  {line}
                </text>
              ))}
            </Card>
            <IconBadge
              icon={u.icon}
              x={x + 32}
              y={y + 34}
              size={38}
              color={u.color}
              delay={d + 0.15}
              ripple={false}
            />
          </g>
        );
      })}
      <FadeText
        x="400"
        y="420"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="15"
        fontWeight="700"
        delay={2}
      >
        {shine}
      </FadeText>
      <Reveal from="scale" spring delay={2.3}>
        {/* 8px after the centred text (monospaced: 0.6em per glyph at 15px) */}
        <Sparkles x={400 + (shine.length * 15 * 0.6) / 2 + 8} y={404} width={20} height={20} color={tone(70)} />
      </Reveal>
    </g>
  );
}

/* ───────────── 5. Quantization: fewer bits per number ───────────── */

function QuantSlide() {
  const { en, tone } = useDeck();
  const rows = [
    {
      label: "FP32 (Original)",
      size: "28 GB",
      bits: 32,
      color: RED,
      quality: en ? "Baseline" : "Referencia",
    },
    {
      label: "FP16 (Half)",
      size: "14 GB",
      bits: 16,
      color: ORANGE,
      quality: en ? "≈ same" : "≈ igual",
    },
    {
      label: "INT8 (8-bit)",
      size: "7 GB",
      bits: 8,
      color: "hsl(100,60%,55%)",
      quality: en ? "Almost same" : "Casi igual",
    },
    {
      label: "INT4 (4-bit)",
      size: "3.5 GB",
      bits: 4,
      color: tone(60),
      quality: en ? "Small loss" : "Pérdida leve",
    },
  ];
  const cell = 11;
  const x0 = 236;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Compress models to run on small devices"
            : "Comprimir modelos para correr en dispositivos pequeños"
        }
      >
        {en ? "Quantization: The Secret" : "Cuantización: El Secreto"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 104 + i * 74;
        const d = 0.3 + i * 0.35;
        return (
          <g key={r.label}>
            <Card
              x={50}
              y={y}
              w={700}
              h={60}
              r={12}
              delay={d}
              stroke={INK.stroke}
            >
              <text
                x="70"
                y={y + 26}
                fill={INK.text}
                fontSize="14"
                fontWeight="700"
              >
                {r.label}
              </text>
              <text x="70" y={y + 46} fill={INK.muted} fontSize="12">
                {en ? "Quality" : "Calidad"}: {r.quality}
              </text>
            </Card>
            {/* One cell per bit used to store every weight */}
            {Array.from({ length: r.bits }).map((_, k) => (
              <m.rect
                key={k}
                x={x0 + k * cell}
                y={y + 18}
                width={cell - 2}
                height="24"
                rx="2"
                fill={r.color}
                fillOpacity={0.35 + ((k * 13) % 10) / 16}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.25, delay: d + 0.3 + k * 0.03 }}
              />
            ))}
            <FadeText
              x={x0 + r.bits * cell + 12}
              y={y + 36}
              fill={r.color}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.4 + r.bits * 0.03}
            >
              {r.size}
            </FadeText>
          </g>
        );
      })}
      <Card
        x={70}
        y={410}
        w={660}
        h={44}
        r={22}
        delay={2.2}
        stroke={tone(50)}
        fill={tone(6)}
        glow
      >
        <text
          x="400"
          y="437"
          textAnchor="middle"
          fill={tone(70)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "4-bit = 8x smaller than FP32 (4x vs FP16) with little quality loss"
            : "4-bit = 8x más pequeño que FP32 (4x vs FP16) con poca pérdida"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 6. Summary ───────────── */

function SummarySlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Summary" : "Resumen"}</SlideTitle>
      <Card
        x={70}
        y={74}
        w={660}
        h={350}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={124}
        y={116}
        dy={53}
        delay={0.4}
        fontSize={15}
        items={
          en
            ? [
                {
                  icon: Smartphone,
                  text: "Run on phone or laptop without internet",
                  color: tone(65),
                },
                {
                  icon: Brain,
                  text: "1-13B params (vs hundreds of B in LLMs)",
                  color: BLUE,
                },
                {
                  icon: Lock,
                  text: "Private data: never leaves your device",
                  color: "hsl(45,85%,62%)",
                },
                {
                  icon: Package,
                  text: "Quantization: 4x smaller (4-bit vs FP16)",
                  color: ORANGE,
                },
                {
                  icon: Zap,
                  text: "Fast, free, and increasingly capable",
                  color: tone(65),
                },
                {
                  icon: Sparkles,
                  text: "The future: powerful AI on every device",
                  color: PURPLE,
                },
              ]
            : [
                {
                  icon: Smartphone,
                  text: "Funcionan en celular o laptop sin internet",
                  color: tone(65),
                },
                {
                  icon: Brain,
                  text: "1-13B parámetros (vs cientos de B en LLMs)",
                  color: BLUE,
                },
                {
                  icon: Lock,
                  text: "Datos privados: nunca salen del dispositivo",
                  color: "hsl(45,85%,62%)",
                },
                {
                  icon: Package,
                  text: "Cuantización: 4x más pequeños (4-bit vs FP16)",
                  color: ORANGE,
                },
                {
                  icon: Zap,
                  text: "Rápidos, gratis y cada vez más capaces",
                  color: tone(65),
                },
                {
                  icon: Sparkles,
                  text: "El futuro: IA potente en cada dispositivo",
                  color: PURPLE,
                },
              ]
        }
      />
      <CompleteCTA y={462} />
    </g>
  );
}
