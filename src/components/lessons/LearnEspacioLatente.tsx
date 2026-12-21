import { m } from "motion/react";
import {
  BarChart3,
  Brain,
  Building2,
  Bus,
  Camera,
  Car,
  Cat,
  Compass,
  Dna,
  Dog,
  FileText,
  Frown,
  Gamepad2,
  Handshake,
  House,
  Meh,
  MessageSquare,
  Minimize2,
  Music,
  Orbit,
  Palette,
  PawPrint,
  Plus,
  Search,
  Smile,
  Sparkles,
  User,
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
  FlowGlyphs,
  GrowBar,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GOLD = "hsl(50,80%,60%)";
const GREEN = "hsl(130,60%,55%)";
const RED = "hsl(0,65%,60%)";
const BLUE = "hsl(200,70%,60%)";

export function LearnEspacioLatente() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Latent Space" : "Espacio Latente"}
      subtitle={
        en
          ? "The 'mental world' where AI stores concepts"
          : "El 'mundo mental' donde la IA guarda los conceptos"
      }
      hue={290}
      sat={70}
      slides={[
        WhatSlide,
        DimensionsSlide,
        CompressionSlide,
        NavigateSlide,
        AppsSlide,
        EmbeddingsSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Dark "space" disc with faint orbit rings and twinkling stars. */
function SpaceDisc({
  cx,
  cy,
  r,
  delay = 0,
}: {
  cx: number;
  cy: number;
  r: number;
  delay?: number;
}) {
  const { tone, reduced } = useDeck();
  return (
    <Reveal from="scale" delay={delay}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={tone(9)}
        stroke={tone(30)}
        strokeWidth="1.5"
        strokeDasharray="4 5"
      />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = i * 2.4;
        const d = r * (0.15 + ((i * 37) % 80) / 100);
        return (
          <m.circle
            key={i}
            cx={cx + Math.cos(a) * d}
            cy={cy + Math.sin(a) * d}
            r={1.2}
            fill="hsl(0,0%,85%)"
            animate={reduced ? undefined : { opacity: [0.15, 0.8, 0.15] }}
            transition={{
              duration: 2 + (i % 4) * 0.6,
              repeat: Infinity,
              delay: (i % 5) * 0.4,
            }}
          />
        );
      })}
    </Reveal>
  );
}

/* ───────────── 0. What is latent space? Concepts cluster by meaning ───────────── */

/** SVG path for an ellipse (so DrawPath can trace it). */
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0 Z`;

function WhatSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const dots: {
    x: number;
    y: number;
    icon: LucideIcon;
    name: string;
    color: string;
  }[] = [
    { x: 292, y: 196, icon: Cat, name: en ? "cat" : "gato", color: BLUE },
    {
      x: 318,
      y: 234,
      icon: PawPrint,
      name: en ? "tiger" : "tigre",
      color: BLUE,
    },
    { x: 342, y: 276, icon: Dog, name: en ? "dog" : "perro", color: BLUE },
    { x: 314, y: 314, icon: PawPrint, name: en ? "wolf" : "lobo", color: BLUE },
    { x: 456, y: 206, icon: Car, name: en ? "car" : "auto", color: GOLD },
    { x: 480, y: 246, icon: Bus, name: "bus", color: GOLD },
    { x: 454, y: 338, icon: House, name: en ? "house" : "casa", color: GREEN },
    {
      x: 412,
      y: 366,
      icon: Building2,
      name: en ? "building" : "edificio",
      color: GREEN,
    },
  ];
  // Neighbours inside each cluster are joined by faint, pulsing links.
  const links = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 2],
    [4, 5],
    [6, 7],
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "A mathematical universe where AI's 'ideas' live"
            : "Un universo matemático donde viven las 'ideas' de la IA"
        }
      >
        {en ? "What is Latent Space?" : "¿Qué es el Espacio Latente?"}
      </SlideTitle>
      <SpaceDisc cx={400} cy={272} r={160} delay={0.2} />

      {/* Cluster outlines draw themselves; each one encloses its dots and their labels */}
      <DrawPath
        d={ellipse(346, 256, 84, 92)}
        stroke={BLUE}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={1.6}
        duration={1}
      />
      <FadeText
        x="346"
        y="156"
        textAnchor="middle"
        fill={BLUE}
        fontSize="13"
        fontWeight="700"
        delay={1.8}
      >
        {en ? "Animals" : "Animales"}
      </FadeText>
      <DrawPath
        d={ellipse(493, 225, 58, 46)}
        stroke={GOLD}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={1.8}
        duration={0.9}
      />
      <DrawPath
        d={ellipse(464, 350, 72, 38)}
        stroke={GREEN}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={2}
        duration={0.9}
      />

      {links.map(([a, b], i) => (
        <m.line
          key={i}
          x1={dots[a].x}
          y1={dots[a].y}
          x2={dots[b].x}
          y2={dots[b].y}
          stroke={dots[a].color}
          strokeWidth="1.2"
          initial={{ opacity: 0 }}
          animate={reduced ? { opacity: 0.35 } : { opacity: [0.1, 0.5, 0.1] }}
          transition={{
            duration: 2.4,
            delay: 1.4 + i * 0.15,
            repeat: reduced ? 0 : Infinity,
          }}
        />
      ))}

      {dots.map((d, i) => (
        <m.g
          key={d.name}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
            delay: 0.5 + i * 0.12,
          }}
        >
          <m.g
            animate={
              reduced
                ? undefined
                : { x: [0, i % 2 ? 2 : -2, 0], y: [0, (i % 3) - 1.5, 0] }
            }
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <circle
              cx={d.x}
              cy={d.y}
              r="5"
              fill={d.color}
              filter={`url(#${ids.glow})`}
            />
            <d.icon
              x={d.x + 9}
              y={d.y - 8}
              width={15}
              height={15}
              color={d.color}
            />
            <text x={d.x + 28} y={d.y + 4} fill={INK.body} fontSize="12.5">
              {d.name}
            </text>
          </m.g>
        </m.g>
      ))}

      <FadeText
        x="400"
        y="470"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="15"
        fontWeight="700"
        delay={2.4}
      >
        {en
          ? "Similar concepts are close, different ones are far"
          : "Conceptos similares están cerca, diferentes están lejos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Dimensions: beyond 3D ───────────── */

function DimensionsSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const wander = (x: number[], y: number[], duration: number) => ({
    animate: reduced ? undefined : { x, y },
    transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
  });
  const dims = [
    { x: 130, dim: "1D", desc: en ? "A line" : "Una línea" },
    { x: 300, dim: "2D", desc: en ? "A plane" : "Un plano" },
    { x: 470, dim: "3D", desc: en ? "A cube" : "Un cubo" },
    { x: 640, dim: "768D", desc: en ? "BERT embedding" : "Embedding BERT" },
  ];
  const models = [
    { model: "Word2Vec", dims: "300", n: 300, color: BLUE },
    { model: "BERT", dims: "768", n: 768, color: "hsl(260,60%,65%)" },
    { model: "GPT-3", dims: "12,288", n: 12288, color: tone(65) },
    { model: "DALL-E 3", dims: "~1,024", n: 1024, color: "hsl(330,65%,65%)" },
  ];
  const cy = 182;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Latent spaces can have hundreds or thousands of dimensions"
            : "Los espacios latentes pueden tener cientos o miles de dimensiones"
        }
      >
        {en ? "Dimensions: Beyond 3D" : "Dimensiones: Más allá del 3D"}
      </SlideTitle>

      {dims.map((d, i) => {
        const delay = 0.2 + i * 0.3;
        return (
          <g key={d.dim}>
            <Card
              x={d.x - 70}
              y={100}
              w={140}
              h={150}
              r={14}
              delay={delay}
              stroke={tone(30 + i * 8)}
            >
              <text
                x={d.x}
                y="128"
                textAnchor="middle"
                fill={tone(70)}
                fontSize="17"
                fontWeight="800"
              >
                {d.dim}
              </text>
              <text
                x={d.x}
                y="242"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {d.desc}
              </text>
            </Card>
            <Reveal from="scale" delay={delay + 0.4}>
              {i === 0 && (
                <g>
                  <line
                    x1={d.x - 40}
                    y1={cy}
                    x2={d.x + 40}
                    y2={cy}
                    stroke={tone(50)}
                    strokeWidth="2.5"
                  />
                  <m.circle
                    cx={d.x}
                    cy={cy}
                    r="5"
                    fill={GOLD}
                    filter={`url(#${ids.glow})`}
                    {...wander([-36, 36, -36], [0, 0, 0], 3)}
                  />
                </g>
              )}
              {i === 1 && (
                <g>
                  <rect
                    x={d.x - 32}
                    y={cy - 32}
                    width="64"
                    height="64"
                    fill={tone(14)}
                    stroke={tone(50)}
                    strokeWidth="2"
                  />
                  <m.circle
                    cx={d.x}
                    cy={cy}
                    r="5"
                    fill={GOLD}
                    filter={`url(#${ids.glow})`}
                    {...wander([-24, 24, 10, -24], [-20, 6, 24, -20], 4)}
                  />
                </g>
              )}
              {i === 2 && (
                <g>
                  <rect
                    x={d.x - 30}
                    y={cy - 20}
                    width="44"
                    height="44"
                    fill="none"
                    stroke={tone(50)}
                    strokeWidth="1.8"
                  />
                  <rect
                    x={d.x - 16}
                    y={cy - 34}
                    width="44"
                    height="44"
                    fill="none"
                    stroke={tone(35)}
                    strokeWidth="1.5"
                  />
                  {[
                    [-30, -20],
                    [14, -20],
                    [14, 24],
                    [-30, 24],
                  ].map(([dx, dy], k) => (
                    <line
                      key={k}
                      x1={d.x + dx}
                      y1={cy + dy}
                      x2={d.x + dx + 14}
                      y2={cy + dy - 14}
                      stroke={tone(40)}
                      strokeWidth="1.2"
                    />
                  ))}
                  <m.circle
                    cx={d.x - 8}
                    cy={cy - 2}
                    r="5"
                    fill={GOLD}
                    filter={`url(#${ids.glow})`}
                    {...wander([-14, 20, 6, -14], [14, -6, -22, 14], 4.4)}
                  />
                </g>
              )}
              {i === 3 && (
                <g>
                  {Array.from({ length: 12 }).map((_, k) => (
                    <m.rect
                      key={k}
                      x={d.x - 46 + k * 8}
                      y={cy - 28}
                      width="5"
                      height="50"
                      rx="2"
                      fill={tone(55 + (k % 3) * 8)}
                      style={{ transformOrigin: "50% 100%" }}
                      initial={{ scaleY: 0.5 }}
                      animate={
                        reduced
                          ? { scaleY: 0.3 + ((k * 7) % 10) / 14 }
                          : {
                              scaleY: [
                                0.2 + ((k * 3) % 7) / 10,
                                0.9 - ((k * 5) % 6) / 10,
                                0.2 + ((k * 3) % 7) / 10,
                              ],
                            }
                      }
                      transition={{
                        duration: 1.6 + (k % 4) * 0.3,
                        repeat: reduced ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                  <text
                    x={d.x}
                    y={cy + 39}
                    textAnchor="middle"
                    fill={INK.muted}
                    fontSize="13"
                  >
                    ∞
                  </text>
                </g>
              )}
            </Reveal>
          </g>
        );
      })}

      {models.map((mdl, i) => {
        const x = 50 + i * 180;
        const delay = 1.4 + i * 0.2;
        const w = (Math.log10(mdl.n) / Math.log10(12288)) * 128;
        return (
          <g key={mdl.model}>
            <Card
              x={x}
              y={280}
              w={160}
              h={88}
              r={12}
              delay={delay}
              stroke={mdl.color}
            >
              <text
                x={x + 80}
                y="306"
                textAnchor="middle"
                fill={mdl.color}
                fontSize="14"
                fontWeight="800"
              >
                {mdl.model}
              </text>
              <text
                x={x + 80}
                y="327"
                textAnchor="middle"
                fill={INK.muted}
                fontSize="12"
              >
                {mdl.dims} dims
              </text>
              <rect
                x={x + 16}
                y="342"
                width="128"
                height="10"
                rx="5"
                fill={INK.panelHi}
              />
            </Card>
            <GrowBar
              x={x + 16}
              y={342}
              w={w}
              h={10}
              r={5}
              fill={mdl.color}
              delay={delay + 0.4}
              duration={1.1}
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
        delay={2.4}
      >
        {en
          ? "More dimensions = richer representation of concepts"
          : "Más dimensiones = representación más rica de conceptos"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Compression: reality → latent → generated ───────────── */

function CompressionSlide() {
  const { en, tone, ids, reduced } = useDeck();
  return (
    <g>
      <SlideTitle>
        {en
          ? "Compression: Reality → Latent"
          : "Compresión: Realidad → Latente"}
      </SlideTitle>

      {/* Real data: many flickering pixels */}
      <Card
        x={40}
        y={110}
        w={170}
        h={196}
        r={14}
        delay={0.2}
        stroke={INK.stroke}
      >
        <text
          x="125"
          y="138"
          textAnchor="middle"
          fill={INK.text}
          fontSize="14"
          fontWeight="700"
        >
          {en ? "Real Data" : "Datos Reales"}
        </text>
        <text
          x="125"
          y="276"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "High dimension" : "Alta dimensión"}
        </text>
        <text x="125" y="294" textAnchor="middle" fill={INK.dim} fontSize="12">
          {en ? "(millions of pixels)" : "(millones de píxeles)"}
        </text>
      </Card>
      {[Camera, Music, FileText].map((Icon, i) => (
        <IconBadge
          key={i}
          icon={Icon}
          x={85 + i * 40}
          y={170}
          size={32}
          color={[BLUE, GOLD, GREEN][i]}
          delay={0.4 + i * 0.12}
          ripple={false}
        />
      ))}
      {Array.from({ length: 40 }).map((_, i) => (
        <m.rect
          key={i}
          x={70 + (i % 10) * 11}
          y={200 + Math.floor(i / 10) * 11}
          width="9"
          height="9"
          rx="1.5"
          fill={`hsl(${(i * 47) % 360},55%,55%)`}
          initial={{ opacity: 0 }}
          animate={reduced ? { opacity: 0.7 } : { opacity: [0.2, 0.9, 0.2] }}
          transition={{
            duration: 1.4 + (i % 5) * 0.3,
            delay: 0.6 + (i % 7) * 0.12,
            repeat: reduced ? 0 : Infinity,
          }}
        />
      ))}

      {/* Encoder funnel: wide → narrow */}
      <Reveal from="left" delay={0.7}>
        <path
          d="M222,132 L332,182 L332,234 L222,284 Z"
          fill={tone(14, 0.6)}
          stroke={tone(45)}
          strokeWidth="1.5"
        />
        <text
          x="277"
          y="122"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="13"
          fontWeight="700"
        >
          Encoder
        </text>
      </Reveal>
      <FlowDots
        path="M214,150 L336,204"
        count={2}
        dur={1.6}
        r={2.5}
        color={BLUE}
        delay={1.2}
      />
      <FlowDots
        path="M214,208 L336,208"
        count={2}
        dur={1.4}
        r={2.5}
        color={GOLD}
        delay={1.4}
      />
      <FlowDots
        path="M214,266 L336,212"
        count={2}
        dur={1.6}
        r={2.5}
        color={GREEN}
        delay={1.6}
      />

      {/* The compact latent space */}
      <Reveal from="scale" spring delay={1}>
        <Pulse scale={1.05} duration={2.6}>
          <rect
            x="340"
            y="148"
            width="120"
            height="120"
            rx="22"
            fill={tone(10)}
            stroke={tone(55)}
            strokeWidth="2"
            filter={`url(#${ids.glow})`}
          />
          <text
            x="400"
            y="190"
            textAnchor="middle"
            fill={tone(78)}
            fontSize="14"
            fontWeight="800"
          >
            {en ? "Latent" : "Espacio"}
          </text>
          <text
            x="400"
            y="208"
            textAnchor="middle"
            fill={tone(78)}
            fontSize="14"
            fontWeight="800"
          >
            {en ? "Space" : "Latente"}
          </text>
          <text
            x="400"
            y="252"
            textAnchor="middle"
            fill={INK.muted}
            fontSize="12"
          >
            {en ? "Compressed" : "Comprimido"}
          </text>
        </Pulse>
      </Reveal>
      {[0, 1, 2].map((k) => (
        <m.circle
          key={k}
          cx={400}
          cy={226}
          r="3"
          fill={[BLUE, GOLD, GREEN][k]}
          animate={
            reduced
              ? undefined
              : {
                  x: [-20 + k * 20, -10 + k * 10, -20 + k * 20],
                  y: [-4, 6, -4],
                }
          }
          transition={{
            duration: 2 + k * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Decoder funnel: narrow → wide */}
      <Reveal from="right" delay={1.3}>
        <path
          d="M468,182 L578,132 L578,284 L468,234 Z"
          fill={tone(14, 0.6)}
          stroke={tone(45)}
          strokeWidth="1.5"
        />
        <text
          x="523"
          y="122"
          textAnchor="middle"
          fill={tone(68)}
          fontSize="13"
          fontWeight="700"
        >
          Decoder
        </text>
      </Reveal>
      <FlowDots
        path="M464,204 L586,150"
        count={2}
        dur={1.6}
        r={2.5}
        color={BLUE}
        delay={1.8}
      />
      <FlowDots
        path="M464,208 L586,208"
        count={2}
        dur={1.4}
        r={2.5}
        color={GOLD}
        delay={2}
      />
      <FlowDots
        path="M464,212 L586,266"
        count={2}
        dur={1.6}
        r={2.5}
        color={GREEN}
        delay={2.2}
      />

      {/* Generated output */}
      <Card x={590} y={110} w={170} h={196} r={14} delay={1.6} stroke={GREEN}>
        <text
          x="675"
          y="138"
          textAnchor="middle"
          fill={GREEN}
          fontSize="14"
          fontWeight="700"
        >
          {en ? "Generated" : "Generado"}
        </text>
        <text
          x="675"
          y="276"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en ? "Reconstructed" : "Reconstruido"}
        </text>
        <text x="675" y="294" textAnchor="middle" fill={INK.dim} fontSize="12">
          {en ? "(new content!)" : "(¡contenido nuevo!)"}
        </text>
      </Card>
      {[Sparkles, Palette, MessageSquare].map((Icon, i) => (
        <IconBadge
          key={i}
          icon={Icon}
          x={635 + i * 40}
          y={196}
          size={34}
          color={[GOLD, tone(65), BLUE][i]}
          delay={2 + i * 0.15}
        />
      ))}

      {/* Key insight + melody vs raw sound wave */}
      <Card
        x={110}
        y={332}
        w={580}
        h={64}
        r={14}
        delay={2.2}
        stroke={tone(45)}
        fill={tone(7)}
        glow
      >
        <text
          x="400"
          y="359"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "Key: The model learns WHAT MATTERS, discards the rest"
            : "Clave: El modelo aprende LO QUE IMPORTA, descarta el resto"}
        </text>
        <text
          x="400"
          y="382"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "Like remembering a melody, not every sound wave"
            : "Como recordar una melodía, no cada onda sonora"}
        </text>
      </Card>
      <DrawPath
        d={`M190,448 ${Array.from({ length: 36 })
          .map(
            (_, i) =>
              `L${195 + i * 5},${448 + Math.sin(i * 1.7) * (6 + ((i * 7) % 9))}`,
          )
          .join(" ")}`}
        stroke={INK.dim}
        strokeWidth="1.4"
        delay={2.6}
        duration={1}
      />
      <DrawLine
        x1={384}
        y1={448}
        x2={420}
        y2={448}
        stroke={tone(55)}
        strokeWidth="2"
        delay={3.2}
        duration={0.3}
      />
      <DrawPath
        d="M430,448 C450,428 470,428 490,448 C510,468 530,468 550,448 C570,428 590,428 610,448"
        stroke={tone(65)}
        strokeWidth="2.5"
        delay={3.4}
        duration={0.9}
      />
      <Reveal from="scale" spring delay={3.8}>
        <Music x={618} y={436} width={22} height={22} color={GOLD} />
      </Reveal>
    </g>
  );
}

/* ───────────── 3. Navigating latent space: interpolation and vector math ───────────── */

function NavigateSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const happy = { x: 320, y: 186 };
  const sad = { x: 480, y: 186 };
  const man = { x: 340, y: 318 };
  const woman = { x: 460, y: 318 };
  const points = [
    {
      ...happy,
      icon: Smile,
      label: en ? "Happy face" : "Cara feliz",
      color: GREEN,
    },
    {
      ...sad,
      icon: Frown,
      label: en ? "Sad face" : "Cara triste",
      color: BLUE,
    },
    { ...man, icon: User, label: en ? "Man" : "Hombre", color: GOLD },
    {
      ...woman,
      icon: User,
      label: en ? "Woman" : "Mujer",
      color: "hsl(330,65%,68%)",
    },
  ];
  const smile = "M-9,3 Q0,12 9,3";
  const frown = "M-9,8 Q0,-1 9,8";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Moving through it creates new content"
            : "Moverse por él crea nuevo contenido"
        }
      >
        {en ? "Navigating Latent Space" : "Navegando el Espacio Latente"}
      </SlideTitle>
      <SpaceDisc cx={400} cy={248} r={148} delay={0.2} />

      {points.map((p, i) => (
        <Reveal key={p.label} from="scale" spring delay={0.5 + i * 0.2}>
          <circle
            cx={p.x}
            cy={p.y}
            r="6"
            fill={p.color}
            filter={`url(#${ids.glow})`}
          />
          <p.icon
            x={p.x - 9}
            y={p.y + 10}
            width={18}
            height={18}
            color={p.color}
          />
          <text
            x={p.x}
            y={p.y - 20}
            textAnchor="middle"
            fill={INK.body}
            fontSize="12.5"
          >
            {p.label}
          </text>
        </Reveal>
      ))}

      {/* Interpolation: a face slides between happy and sad and its mouth morphs */}
      <DrawLine
        x1={happy.x}
        y1={happy.y}
        x2={sad.x}
        y2={sad.y}
        stroke={GOLD}
        strokeWidth="1.5"
        strokeDasharray="5 4"
        delay={1.3}
        duration={0.6}
      />
      <Reveal from="fade" delay={1.6}>
        <g>
          <Meh x={331} y={124} width={16} height={16} color={GOLD} />
          <text x={353} y={137} fill={GOLD} fontSize="12.5" fontWeight="700">
            {en ? "Neutral (interpolation)" : "Neutral (interpolación)"}
          </text>
        </g>
        <m.g
          initial={{ x: 0 }}
          animate={reduced ? { x: 0 } : { x: [-46, 46, -46] }}
          transition={{
            duration: 5,
            repeat: reduced ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <g transform={`translate(400,${happy.y})`}>
            <circle
              r="15"
              fill={INK.panelHi}
              stroke={GOLD}
              strokeWidth="2"
              filter={`url(#${ids.glow})`}
            />
            <circle cx="-5" cy="-4" r="2" fill={GOLD} />
            <circle cx="5" cy="-4" r="2" fill={GOLD} />
            <m.path
              d="M-9,6 Q0,6 9,6"
              fill="none"
              stroke={GOLD}
              strokeWidth="2"
              strokeLinecap="round"
              animate={reduced ? undefined : { d: [smile, frown, smile] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </m.g>
      </Reveal>

      {/* The "gender direction" is the same arrow wherever you start */}
      <DrawLine
        x1={man.x + 10}
        y1={man.y}
        x2={woman.x - 12}
        y2={woman.y}
        stroke={tone(60)}
        strokeWidth="2"
        delay={2.2}
        duration={0.6}
      />
      <Reveal from="fade" delay={2.6}>
        <path d={`M${woman.x - 12},${woman.y} l-8,-5 v10 z`} fill={tone(60)} />
      </Reveal>
      <FlowDots
        path={`M${man.x + 10},${man.y} L${woman.x - 14},${woman.y}`}
        count={1}
        dur={1.6}
        r={3}
        color={tone(80)}
        delay={2.8}
      />

      <Card
        x={130}
        y={406}
        w={540}
        h={58}
        r={14}
        delay={2.4}
        stroke={tone(50)}
        fill={tone(7)}
        glow
      >
        <Typewriter
          x="400"
          y="430"
          textAnchor="middle"
          fill={tone(78)}
          fontSize="15"
          fontWeight="700"
          fontFamily="monospace"
          delay={2.7}
          speed={24}
          text={
            en ? "king - man + woman ≈ queen" : "rey - hombre + mujer ≈ reina"
          }
        />
        <text
          x="400"
          y="452"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12.5"
        >
          {en
            ? "Vector arithmetic works in latent space!"
            : "¡La aritmética vectorial funciona en el espacio latente!"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. Real applications ───────────── */

function AppsSlide() {
  const { en, tone, reduced } = useDeck();
  const apps = [
    {
      icon: Palette,
      app: "DALL-E / Midjourney",
      desc: en
        ? "Navigate latent space of images to create art"
        : "Navegan el espacio latente de imágenes para crear arte",
      color: "hsl(330,65%,65%)",
    },
    {
      icon: MessageSquare,
      app: "GPT / Claude",
      desc: en
        ? "Search latent space for the best next token"
        : "Buscan en su espacio latente el mejor siguiente token",
      color: tone(68),
    },
    {
      icon: Search,
      app: en ? "Semantic Search" : "Búsqueda Semántica",
      desc: en
        ? "Find things by meaning, not exact words"
        : "Encuentran cosas por significado, no palabras exactas",
      color: BLUE,
    },
    {
      icon: Dna,
      app: "AlphaFold",
      desc: en
        ? "Latent space of protein shapes"
        : "Espacio latente de formas de proteínas",
      color: GREEN,
    },
    {
      icon: Music,
      app: "MusicLM / Suno",
      desc: en
        ? "Navigate latent space of sounds and melodies"
        : "Navegan el espacio latente de sonidos y melodías",
      color: GOLD,
    },
    {
      icon: Gamepad2,
      app: en ? "Game AI" : "IA en Juegos",
      desc: en
        ? "Latent space of strategies and game states"
        : "Espacio latente de estrategias y estados de juego",
      color: RED,
    },
  ];
  return (
    <g>
      <SlideTitle>
        {en ? "Real Applications" : "Aplicaciones Reales"}
      </SlideTitle>
      {apps.map((a, i) => {
        const y = 78 + i * 60;
        const d = 0.2 + i * 0.18;
        return (
          <g key={a.app}>
            <Card x={60} y={y} w={680} h={50} r={12} delay={d} stroke={a.color}>
              <text
                x="132"
                y={y + 21}
                fill={a.color}
                fontSize="14.5"
                fontWeight="800"
              >
                {a.app}
              </text>
              <text x="132" y={y + 40} fill={INK.body} fontSize="12.5">
                {a.desc}
              </text>
            </Card>
            <IconBadge
              icon={a.icon}
              x={96}
              y={y + 25}
              size={34}
              color={a.color}
              delay={d + 0.15}
              ripple={false}
            />
            {/* Mini latent space with a point exploring it */}
            <Reveal from="scale" delay={d + 0.3}>
              <circle
                cx="690"
                cy={y + 25}
                r="18"
                fill={tone(9)}
                stroke={a.color}
                strokeOpacity="0.5"
                strokeDasharray="3 3"
              />
              {[-8, 4, 9].map((dx, k) => (
                <circle
                  key={k}
                  cx={690 + dx}
                  cy={y + 25 + (k - 1) * 7}
                  r="1.6"
                  fill={INK.muted}
                />
              ))}
              <m.circle
                cx="690"
                cy={y + 25}
                r="3.5"
                fill={a.color}
                animate={
                  reduced
                    ? undefined
                    : { x: [-10, 8, 2, -10], y: [-6, -2, 9, -6] }
                }
                transition={{
                  duration: 3 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </Reveal>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="452"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={1.6}
      >
        {en
          ? "Every generative model works in a latent space"
          : "Todo modelo generativo trabaja en un espacio latente"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Embeddings = coordinates ───────────── */

function EmbeddingsSlide() {
  const { en, tone } = useDeck();
  const pairs = [
    {
      a: en ? "cat" : "gato",
      b: en ? "kitten" : "gatito",
      sim: 0.92,
      color: GREEN,
    },
    { a: en ? "cat" : "gato", b: en ? "dog" : "perro", sim: 0.75, color: GOLD },
    { a: en ? "cat" : "gato", b: en ? "car" : "auto", sim: 0.15, color: RED },
  ];
  return (
    <g>
      <SlideTitle>
        {en
          ? "Embeddings = Coordinates in Latent Space"
          : "Embeddings = Coordenadas en el Espacio Latente"}
      </SlideTitle>

      <Card x={40} y={84} w={220} h={50} r={12} delay={0.2} stroke={INK.stroke}>
        <text x="150" y="114" textAnchor="middle" fill={INK.text} fontSize="14">
          "{en ? "The cat sleeps" : "El gato duerme"}"
        </text>
      </Card>
      <DrawLine
        x1={266}
        y1={109}
        x2={330}
        y2={109}
        stroke={tone(50)}
        strokeWidth="2"
        delay={0.5}
        duration={0.4}
      />
      {/* Short 68px gap: two numbers (34px apart, each ≤29px wide) riding above the connector */}
      <FlowGlyphs
        path="M266,97 L334,97"
        glyphs={["0.2", "-0.8"]}
        dur={1.8}
        color={tone(75)}
        delay={0.8}
        fontSize={12}
      />
      <Card
        x={340}
        y={84}
        w={420}
        h={50}
        r={12}
        delay={0.6}
        stroke={tone(45)}
        fill={tone(8)}
      >
        <Typewriter
          x="550"
          y="114"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="13"
          fontFamily="monospace"
          delay={1}
          speed={40}
          text="[0.23, -0.87, 0.45, 0.12, ..., -0.34]"
        />
      </Card>

      <FadeText
        x="400"
        y="172"
        textAnchor="middle"
        fill={INK.text}
        fontSize="15"
        fontWeight="700"
        delay={1.6}
      >
        {en ? "Cosine Similarity" : "Similitud Coseno"}
      </FadeText>

      {pairs.map((p, i) => {
        const y = 190 + i * 64;
        const d = 1.8 + i * 0.3;
        const ang = Math.acos(p.sim);
        const ox = 112;
        const oy = y + 40;
        const len = 34;
        return (
          <g key={p.b}>
            <Card
              x={70}
              y={y}
              w={660}
              h={52}
              r={12}
              delay={d}
              stroke={INK.stroke}
            >
              <text
                x="210"
                y={y + 31}
                textAnchor="middle"
                fill={INK.text}
                fontSize="14"
              >
                {p.a}
              </text>
              <text
                x="270"
                y={y + 31}
                textAnchor="middle"
                fill={INK.dim}
                fontSize="14"
              >
                ↔
              </text>
              <text
                x="335"
                y={y + 31}
                textAnchor="middle"
                fill={INK.text}
                fontSize="14"
              >
                {p.b}
              </text>
              <rect
                x="420"
                y={y + 20}
                width="200"
                height="14"
                rx="7"
                fill={INK.panelHi}
              />
            </Card>
            {/* Two vectors whose angle opens up: small angle = similar */}
            <line
              x1={ox}
              y1={oy}
              x2={ox + len}
              y2={oy}
              stroke={INK.body}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <m.line
              x1={ox}
              y1={oy}
              stroke={p.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ x2: ox + len, y2: oy }}
              animate={{
                x2: ox + Math.cos(ang) * len,
                y2: oy - Math.sin(ang) * len,
              }}
              transition={{ duration: 1, delay: d + 0.4, ease: "easeOut" }}
            />
            <GrowBar
              x={420}
              y={y + 20}
              w={p.sim * 200}
              h={14}
              r={7}
              fill={p.color}
              delay={d + 0.4}
              duration={1}
            />
            <CountUp
              x="640"
              y={y + 32}
              fill={p.color}
              fontSize="15"
              fontWeight="800"
              to={p.sim}
              decimals={2}
              delay={d + 0.4}
              duration={1}
            />
          </g>
        );
      })}

      <FadeText
        x="400"
        y="440"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="700"
        delay={2.9}
      >
        {en
          ? "Embeddings power search, recommendations, and understanding"
          : "Los embeddings potencian búsqueda, recomendaciones y comprensión"}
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
      <Card
        x={70}
        y={70}
        w={660}
        h={364}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={124}
        y={110}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Orbit,
                  text: "Mathematical universe where AI stores concepts",
                  color: tone(68),
                },
                {
                  icon: Minimize2,
                  text: "Compresses complex info into coordinates",
                  color: BLUE,
                },
                {
                  icon: Handshake,
                  text: "Similar things are close in this space",
                  color: GREEN,
                },
                {
                  icon: Compass,
                  text: "Navigating it = generating new content",
                  color: GOLD,
                },
                {
                  icon: BarChart3,
                  text: "Embeddings = coordinates for concepts",
                  color: "hsl(330,65%,65%)",
                },
                {
                  icon: Plus,
                  text: "Vector math works: king-man+woman=queen",
                  color: tone(68),
                },
                {
                  icon: Brain,
                  text: "It's the 'inner brain' of every model",
                  color: RED,
                },
              ]
            : [
                {
                  icon: Orbit,
                  text: "Universo matemático donde la IA guarda conceptos",
                  color: tone(68),
                },
                {
                  icon: Minimize2,
                  text: "Comprime información compleja en coordenadas",
                  color: BLUE,
                },
                {
                  icon: Handshake,
                  text: "Cosas similares están cerca en este espacio",
                  color: GREEN,
                },
                {
                  icon: Compass,
                  text: "Navegarlo = generar contenido nuevo",
                  color: GOLD,
                },
                {
                  icon: BarChart3,
                  text: "Embeddings = coordenadas para conceptos",
                  color: "hsl(330,65%,65%)",
                },
                {
                  icon: Plus,
                  text: "Aritmética vectorial: rey-hombre+mujer=reina",
                  color: tone(68),
                },
                {
                  icon: Brain,
                  text: "Es el 'cerebro interno' de cada modelo",
                  color: RED,
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
