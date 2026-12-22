import { m, paced } from "./kit/motion";
import {
  Bone,
  Bot,
  Brain,
  Car,
  Compass,
  Dog,
  Factory,
  Gamepad2,
  Globe,
  Joystick,
  MessageSquare,
  RefreshCw,
  Scale,
  ScrollText,
  Trophy,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  DrawPath,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Pulse,
  Reveal,
  Robot,
  SlideTitle,
  useDeck,
} from "./kit";

const BLUE = "hsl(200,65%,62%)";
const ORANGE = "hsl(25,90%,60%)";
const RED = "hsl(0,65%,60%)";
const GOLD = "hsl(42,85%,60%)";
const PURPLE = "hsl(280,55%,68%)";

export function LearnRefuerzo() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={
        en ? "Reinforcement Learning (RL)" : "Aprendizaje por Refuerzo (RL)"
      }
      subtitle={
        en
          ? "Learning through rewards and penalties, like training a dog"
          : "Aprender a base de premios y castigos, como entrenar a un perro"
      }
      hue={150}
      sat={60}
      slides={[
        CycleSlide,
        DogSlide,
        ConceptsSlide,
        ExploreSlide,
        FamousSlide,
        AdvancedSlide,
        SummarySlide,
      ]}
    />
  );
}

/* ───────────── 0. The cycle: actions go out, rewards come back ───────────── */

function CycleSlide() {
  const { en, tone, reduced } = useDeck();
  const top = "M270,210 Q400,120 530,210";
  const bottom = "M530,290 Q400,380 270,290";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Act → Observe → Get reward → Learn → Repeat"
            : "Actuar → Observar → Recibir recompensa → Aprender → Repetir"
        }
      >
        {en ? "The Reinforcement Cycle" : "El Ciclo de Refuerzo"}
      </SlideTitle>

      <Reveal from="scale" delay={0.2}>
        <circle
          cx="200"
          cy="250"
          r="62"
          fill={tone(10)}
          stroke={tone(45)}
          strokeWidth="2.5"
        />
      </Reveal>
      <Robot x={200} y={232} s={1} delay={0.3} />
      <FadeText
        x="200"
        y="336"
        textAnchor="middle"
        fill={tone(65)}
        fontSize="13.5"
        fontWeight="900"
        delay={0.5}
      >
        {en ? "AGENT" : "AGENTE"}
      </FadeText>

      <Reveal from="scale" delay={0.4}>
        <circle
          cx="600"
          cy="250"
          r="62"
          fill="hsl(200,30%,10%)"
          stroke={BLUE}
          strokeWidth="2.5"
        />
        <m.g
          style={{ transformOrigin: "50% 50%" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          <Globe
            x={572}
            y={222}
            width={56}
            height={56}
            color={BLUE}
            strokeWidth={1.5}
          />
        </m.g>
      </Reveal>
      <FadeText
        x="600"
        y="336"
        textAnchor="middle"
        fill={BLUE}
        fontSize="13.5"
        fontWeight="900"
        delay={0.6}
      >
        {en ? "ENVIRONMENT" : "ENTORNO"}
      </FadeText>

      <DrawPath
        d={top}
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.5"
        delay={0.8}
        duration={0.7}
      />
      <m.path
        d="M518,196 L530,210 L512,208"
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      />
      <FlowDots
        path={top}
        count={2}
        dur={1.8}
        r={5}
        color={ORANGE}
        delay={1.5}
      />
      <Reveal from="down" delay={1}>
        <rect
          x="336"
          y="126"
          width="128"
          height="28"
          rx="14"
          fill="hsl(25,60%,10%)"
          stroke={ORANGE}
        />
        <Zap x={354} y={133} width={14} height={14} color={ORANGE} />
        <text
          x="410"
          y="145"
          textAnchor="middle"
          fill={ORANGE}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "Action" : "Acción"}
        </text>
      </Reveal>

      <DrawPath
        d={bottom}
        fill="none"
        stroke={tone(55)}
        strokeWidth="2.5"
        delay={1.4}
        duration={0.7}
      />
      <m.path
        d="M282,304 L270,290 L288,292"
        fill="none"
        stroke={tone(55)}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      />
      <FlowDots
        path={bottom}
        count={2}
        dur={1.8}
        r={5}
        color={GOLD}
        delay={2.4}
      />
      <Reveal from="up" delay={1.6}>
        <rect
          x="262"
          y="346"
          width="276"
          height="28"
          rx="14"
          fill={tone(10)}
          stroke={tone(45)}
        />
        <Trophy x={282} y={353} width={14} height={14} color={GOLD} />
        <text
          x="410"
          y="365"
          textAnchor="middle"
          fill={tone(66)}
          fontSize="12.5"
          fontWeight="800"
        >
          {en ? "Reward + New State" : "Recompensa + Nuevo Estado"}
        </text>
      </Reveal>

      {/* Reward pops at the agent each time a reward arrives */}
      {!reduced && (
        <m.text
          x="252"
          y="196"
          fill={GOLD}
          fontSize="16"
          fontWeight="900"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, -18, -30] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            repeatDelay: 0.9,
            delay: 3.3,
          }}
        >
          +1
        </m.text>
      )}

      <Reveal from="up" delay={2.4}>
        <m.g
          style={{ transformOrigin: "50% 50%" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <RefreshCw x={128} y={414} width={16} height={16} color={INK.body} />
        </m.g>
        <text
          x="410"
          y="427"
          textAnchor="middle"
          fill={INK.body}
          fontSize="13.5"
        >
          {en
            ? "Repeats millions of times until the agent masters the task"
            : "Se repite millones de veces hasta que el agente domina la tarea"}
        </text>
      </Reveal>
      <FadeText
        x="400"
        y="466"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "No labeled data needed — the reward signal IS the teacher"
          : "No necesita datos etiquetados — la señal de recompensa ES el profesor"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Training a dog ───────────── */

function DogSlide() {
  const { en, tone, reduced } = useDeck();
  const good = tone(58);
  const rows = en
    ? [
        {
          action: "Dog sits on command",
          result: "Treat!",
          reward: "+1",
          ok: true,
        },
        {
          action: "Dog chews the couch",
          result: "Scolded",
          reward: "-1",
          ok: false,
        },
        {
          action: "Dog fetches the ball",
          result: "Treat!",
          reward: "+1",
          ok: true,
        },
        {
          action: "Dog barks at guests",
          result: "No treat",
          reward: "-1",
          ok: false,
        },
      ]
    : [
        {
          action: "Perro se sienta al ordenarlo",
          result: "¡Premio!",
          reward: "+1",
          ok: true,
        },
        {
          action: "Perro muerde el sofá",
          result: "Regaño",
          reward: "-1",
          ok: false,
        },
        {
          action: "Perro trae la pelota",
          result: "¡Premio!",
          reward: "+1",
          ok: true,
        },
        {
          action: "Perro ladra a los invitados",
          result: "Sin premio",
          reward: "-1",
          ok: false,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "RL works just like positive and negative reinforcement"
            : "El RL funciona igual que el refuerzo positivo y negativo"
        }
      >
        {en ? "Analogy: Training a Dog" : "Analogía: Entrenar un Perro"}
      </SlideTitle>
      {rows.map((r, i) => {
        const y = 94 + i * 78;
        const d = 0.2 + i * 0.35;
        const c = r.ok ? good : RED;
        return (
          <g key={r.action}>
            <Card
              x={60}
              y={y}
              w={680}
              h={64}
              r={14}
              delay={d}
              stroke={c}
              fill={r.ok ? tone(7) : "hsl(0,30%,8%)"}
            />
            <m.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: d + 0.1 }}
            >
              <m.g
                style={{ transformOrigin: "50% 100%" }}
                animate={
                  reduced
                    ? undefined
                    : r.ok
                      ? { rotate: [0, -6, 6, 0] }
                      : { y: [0, 2, 0] }
                }
                transition={{
                  duration: r.ok ? 0.6 : 1.4,
                  repeat: Infinity,
                  repeatDelay: r.ok ? 0.8 : 0,
                }}
              >
                <Dog
                  x={82}
                  y={y + 16}
                  width={32}
                  height={32}
                  color={INK.text}
                />
              </m.g>
            </m.g>
            <FadeText
              x="132"
              y={y + 37}
              fill={INK.text}
              fontSize="13.5"
              delay={d + 0.15}
            >
              {r.action}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 0.45,
              }}
            >
              {r.ok ? (
                <Bone x={454} y={y + 22} width={20} height={20} color={GOLD} />
              ) : (
                <X
                  x={454}
                  y={y + 22}
                  width={20}
                  height={20}
                  color={RED}
                  strokeWidth={3}
                />
              )}
              <text
                x="482"
                y={y + 37}
                fill={INK.text}
                fontSize="13.5"
                fontWeight="700"
              >
                {r.result}
              </text>
            </m.g>
            <m.g
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 12,
                delay: d + 0.65,
              }}
            >
              <rect
                x="652"
                y={y + 18}
                width="62"
                height="28"
                rx="14"
                fill={r.ok ? tone(16) : "hsl(0,40%,15%)"}
                stroke={c}
              />
              <text
                x="683"
                y={y + 37}
                textAnchor="middle"
                fill={c}
                fontSize="14"
                fontWeight="900"
              >
                {r.reward}
              </text>
            </m.g>
          </g>
        );
      })}
      <Card
        x={120}
        y={418}
        w={560}
        h={42}
        r={21}
        delay={1.8}
        stroke={tone(35)}
        fill={tone(8)}
      >
        <text
          x="390"
          y="444"
          textAnchor="middle"
          fill={tone(66)}
          fontSize="13.5"
          fontWeight="700"
        >
          {en
            ? "Over time, the dog learns to maximize treats!"
            : "Con el tiempo, ¡el perro aprende a maximizar premios!"}
        </text>
      </Card>
      <Reveal from="scale" spring delay={2.1}>
        <Pulse scale={1.2} duration={1.2}>
          <Bone x={636} y={429} width={20} height={20} color={GOLD} />
        </Pulse>
      </Reveal>
    </g>
  );
}

/* ───────────── 2. Key concepts, all visible in one little grid world ───────────── */

function ConceptsSlide() {
  const { en, tone, reduced } = useDeck();
  const items: {
    icon: LucideIcon;
    title: string;
    desc: string;
    example: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Bot,
          title: "Agent",
          desc: "The learner / decision-maker",
          example: "A robot, an AI player, a self-driving car",
          color: tone(60),
        },
        {
          icon: Globe,
          title: "Environment",
          desc: "The world the agent interacts with",
          example: "A game board, a road, a market",
          color: BLUE,
        },
        {
          icon: Zap,
          title: "Action",
          desc: "What the agent chooses to do",
          example: "Move left, place a piece, accelerate",
          color: ORANGE,
        },
        {
          icon: Trophy,
          title: "Reward",
          desc: "Numerical feedback for each action",
          example: "+10 for winning, -1 for each step",
          color: GOLD,
        },
        {
          icon: ScrollText,
          title: "Policy",
          desc: "The agent's strategy (state → action)",
          example: "If obstacle ahead → turn right",
          color: PURPLE,
        },
      ]
    : [
        {
          icon: Bot,
          title: "Agente",
          desc: "El aprendiz / tomador de decisiones",
          example: "Un robot, un jugador IA, un auto autónomo",
          color: tone(60),
        },
        {
          icon: Globe,
          title: "Entorno",
          desc: "El mundo con el que interactúa el agente",
          example: "Un tablero de juego, una carretera, un mercado",
          color: BLUE,
        },
        {
          icon: Zap,
          title: "Acción",
          desc: "Lo que el agente elige hacer",
          example: "Moverse izquierda, colocar pieza, acelerar",
          color: ORANGE,
        },
        {
          icon: Trophy,
          title: "Recompensa",
          desc: "Retroalimentación numérica por cada acción",
          example: "+10 por ganar, -1 por cada paso",
          color: GOLD,
        },
        {
          icon: ScrollText,
          title: "Política (Policy)",
          desc: "La estrategia del agente (estado → acción)",
          example: "Si hay obstáculo → girar a la derecha",
          color: PURPLE,
        },
      ];
  // Grid world: 4×4 cells
  const gx = 558;
  const gy = 150;
  const cell = 46;
  const c = (col: number, row: number) => ({
    x: gx + col * cell + cell / 2,
    y: gy + row * cell + cell / 2,
  });
  const path = [
    [0, 3],
    [0, 2],
    [1, 2],
    [2, 2],
    [2, 1],
    [3, 1],
    [3, 0],
  ];
  const walls = [
    [1, 1],
    [1, 3],
    [2, 0],
  ];
  const arrows = ["↑", "→", "→", "↑", "→", "↑"];
  const xs = path.map(([col, row]) => c(col, row).x);
  const ys = path.map(([col, row]) => c(col, row).y);
  const goal = c(3, 0);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The building blocks of Reinforcement Learning"
            : "Los pilares del Aprendizaje por Refuerzo"
        }
      >
        {en ? "Key Concepts" : "Conceptos Clave"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 92 + i * 70;
        const d = 0.2 + i * 0.2;
        return (
          <g key={it.title}>
            <Card
              x={36}
              y={y}
              w={484}
              h={64}
              r={12}
              delay={d}
              stroke={it.color}
            />
            <IconBadge
              icon={it.icon}
              x={70}
              y={y + 32}
              size={36}
              color={it.color}
              delay={d + 0.1}
              ripple={false}
            />
            <FadeText
              x="102"
              y={y + 21}
              fill={INK.text}
              fontSize="14"
              fontWeight="800"
              delay={d + 0.15}
            >
              {it.title}
            </FadeText>
            <FadeText
              x="102"
              y={y + 39}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {it.desc}
            </FadeText>
            <FadeText
              x="102"
              y={y + 56}
              fill={INK.muted}
              fontSize="12"
              fontStyle="italic"
              delay={d + 0.25}
            >
              {it.example}
            </FadeText>
          </g>
        );
      })}

      {/* Environment */}
      <Reveal from="scale" delay={0.4}>
        <rect
          x={gx - 8}
          y={gy - 8}
          width={cell * 4 + 16}
          height={cell * 4 + 16}
          rx="14"
          fill="hsl(200,30%,8%)"
          stroke={BLUE}
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3].flatMap((col) =>
          [0, 1, 2, 3].map((row) => {
            const wall = walls.some(([wc, wr]) => wc === col && wr === row);
            return (
              <rect
                key={`${col}-${row}`}
                x={gx + col * cell + 2}
                y={gy + row * cell + 2}
                width={cell - 4}
                height={cell - 4}
                rx="6"
                fill={wall ? INK.stroke : INK.panelHi}
              />
            );
          }),
        )}
      </Reveal>
      {/* Policy arrows appear along the learned route */}
      {path.slice(0, -1).map(([col, row], i) => (
        <FadeText
          key={i}
          x={c(col, row).x}
          y={c(col, row).y + 5}
          textAnchor="middle"
          fill={PURPLE}
          fontSize="15"
          fontWeight="900"
          delay={1.6 + i * 0.12}
        >
          {arrows[i]}
        </FadeText>
      ))}
      {/* Reward */}
      <Pulse scale={1.15} duration={1.4} delay={1}>
        <Trophy
          x={goal.x - 13}
          y={goal.y - 13}
          width={26}
          height={26}
          color={GOLD}
        />
      </Pulse>
      {/* Agent taking actions */}
      <m.circle
        r="12"
        fill={tone(55)}
        stroke={INK.bg}
        strokeWidth="2"
        initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
        animate={
          reduced
            ? { cx: xs[0], cy: ys[0], opacity: 1 }
            : { cx: xs, cy: ys, opacity: 1 }
        }
        transition={
          reduced
            ? { delay: 1 }
            : {
                cx: {
                  duration: 3.5,
                  repeat: Infinity,
                  repeatDelay: 1,
                  delay: 1.2,
                },
                cy: {
                  duration: 3.5,
                  repeat: Infinity,
                  repeatDelay: 1,
                  delay: 1.2,
                },
                opacity: { delay: 1 },
              }
        }
      />
      {!reduced && (
        <m.text
          x={goal.x}
          y={goal.y - 22}
          textAnchor="middle"
          fill={GOLD}
          fontSize="14"
          fontWeight="900"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, -10, -16] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatDelay: 3.5,
            delay: 4.7,
          }}
        >
          +10
        </m.text>
      )}
    </g>
  );
}

/* ───────────── 3. Exploration vs exploitation ───────────── */

function ExploreSlide() {
  const { en, tone, reduced } = useDeck();
  const green = tone(58);
  const explore = en
    ? [
        "Try unknown actions",
        "Might find better strategies",
        "Risk of bad rewards short-term",
      ]
    : [
        "Probar acciones desconocidas",
        "Podría encontrar mejores estrategias",
        "Riesgo de malas recompensas a corto plazo",
      ];
  const exploit = en
    ? [
        "Use the best known action",
        "Guaranteed decent reward",
        "Might miss better options",
      ]
    : [
        "Usar la mejor acción conocida",
        "Recompensa decente garantizada",
        "Podría perder mejores opciones",
      ];
  const wander =
    "M110,222 C130,180 160,240 190,200 S240,170 250,214 S300,236 320,190";
  const bullets = (items: string[], x: number, color: string, d: number) =>
    items.map((t, i) => (
      <g key={t}>
        <m.circle
          cx={x}
          cy={276 + i * 24}
          r="3"
          fill={color}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: d + i * 0.15 }}
        />
        <FadeText
          x={x + 12}
          y={280 + i * 24}
          fill={INK.body}
          fontSize="12"
          delay={d + i * 0.15}
        >
          {t}
        </FadeText>
      </g>
    ));
  const balance = en ? "The best agents balance both!" : "¡Los mejores agentes equilibran ambos!";
  // Scale icon + gap + text, centred as one group (monospaced font: 0.6em per glyph at 14px)
  const balanceX = 400 - (28 + balance.length * 14 * 0.6) / 2;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The fundamental dilemma of Reinforcement Learning"
            : "El dilema fundamental del Aprendizaje por Refuerzo"
        }
      >
        {en ? "Exploration vs. Exploitation" : "Exploración vs. Explotación"}
      </SlideTitle>

      <Card
        x={30}
        y={90}
        w={360}
        h={292}
        r={16}
        delay={0.1}
        stroke={BLUE}
        fill="hsl(200,30%,7%)"
      />
      <Compass x={132} y={103} width={18} height={18} color={BLUE} />
      <text
        x="222"
        y="118"
        textAnchor="middle"
        fill={BLUE}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Exploration" : "Exploración"}
      </text>
      <FadeText
        x="210"
        y="148"
        textAnchor="middle"
        fill={INK.text}
        fontSize="13"
        fontStyle="italic"
        delay={0.3}
      >
        {en ? '"Try something new!"' : '"¡Probar algo nuevo!"'}
      </FadeText>
      {[150, 230, 300].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={[196, 240, 206][i]}
          r="5"
          fill={i === 2 ? GOLD : INK.dim}
        />
      ))}
      <DrawPath
        d={wander}
        fill="none"
        stroke={BLUE}
        strokeWidth="2"
        strokeDasharray="4 4"
        delay={0.6}
        duration={1.6}
      />
      {!reduced && (
        <circle r="7" fill={BLUE}>
          <animateMotion
            dur={`${paced(3.2)}s`}
            repeatCount="indefinite"
            path={wander}
            begin={`${paced(0.6)}s`}
          />
        </circle>
      )}
      {bullets(explore, 62, BLUE, 1)}
      <FadeText
        x="210"
        y="364"
        textAnchor="middle"
        fill={BLUE}
        fontSize="12.5"
        delay={1.6}
      >
        {en
          ? "Example: Try a new restaurant"
          : "Ejemplo: Probar un restaurante nuevo"}
      </FadeText>

      <Card
        x={410}
        y={90}
        w={360}
        h={292}
        r={16}
        delay={0.2}
        stroke={green}
        fill={tone(7)}
      />
      <Trophy x={508} y={103} width={18} height={18} color={green} />
      <text
        x="602"
        y="118"
        textAnchor="middle"
        fill={green}
        fontSize="16"
        fontWeight="900"
      >
        {en ? "Exploitation" : "Explotación"}
      </text>
      <FadeText
        x="590"
        y="148"
        textAnchor="middle"
        fill={INK.text}
        fontSize="13"
        fontStyle="italic"
        delay={0.4}
      >
        {en ? '"Stick with what works!"' : '"¡Quedarse con lo que funciona!"'}
      </FadeText>
      <line
        x1="490"
        y1="214"
        x2="682"
        y2="214"
        stroke={green}
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <Pulse scale={1.15} duration={1.4} delay={0.8}>
        <Trophy x={684} y={201} width={26} height={26} color={GOLD} />
      </Pulse>
      <m.circle
        cy="214"
        r="7"
        fill={green}
        initial={{ cx: 490 }}
        animate={reduced ? { cx: 676 } : { cx: [490, 676] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 1.4,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeIn",
                delay: 0.8,
              }
        }
      />
      {bullets(exploit, 442, green, 1.2)}
      <FadeText
        x="590"
        y="364"
        textAnchor="middle"
        fill={green}
        fontSize="12.5"
        delay={1.8}
      >
        {en
          ? "Example: Go to your favorite restaurant"
          : "Ejemplo: Ir a tu restaurante favorito"}
      </FadeText>

      <Card
        x={90}
        y={400}
        w={620}
        h={64}
        r={16}
        delay={2}
        stroke={GOLD}
        fill="hsl(40,30%,8%)"
      >
        <text
          x={balanceX + 28}
          y="426"
          fill={GOLD}
          fontSize="14"
          fontWeight="800"
        >
          {balance}
        </text>
        <text
          x="400"
          y="450"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Start exploring more, gradually exploit more (ε-greedy strategy)"
            : "Empezar explorando más, gradualmente explotar más (estrategia ε-greedy)"}
        </text>
      </Card>
      <m.g
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0 }}
        animate={
          reduced ? { opacity: 1 } : { opacity: 1, rotate: [-10, 10, -10] }
        }
        transition={
          reduced
            ? { delay: 2.2 }
            : {
                opacity: { delay: 2.2 },
                rotate: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
              }
        }
      >
        <Scale x={balanceX} y={410} width={20} height={20} color={GOLD} />
      </m.g>
    </g>
  );
}

/* ───────────── 4. Famous examples ───────────── */

function FamousSlide() {
  const { en, tone } = useDeck();
  const apps: {
    icon: LucideIcon;
    title: string;
    desc: string;
    stat: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Gamepad2,
          title: "AlphaGo (2016)",
          desc: "Beat world champion Lee Sedol at Go",
          stat: "DeepMind",
          color: BLUE,
        },
        {
          icon: Joystick,
          title: "Atari Games (2013)",
          desc: "DQN learned 49 Atari games from raw pixels",
          stat: "DeepMind",
          color: PURPLE,
        },
        {
          icon: Bot,
          title: "Robotics",
          desc: "Robots learn to walk and grasp without programming",
          stat: "OpenAI",
          color: tone(58),
        },
        {
          icon: Car,
          title: "Self-Driving Cars",
          desc: "Learn driving policies via simulation",
          stat: "Waymo, Tesla",
          color: GOLD,
        },
        {
          icon: MessageSquare,
          title: "ChatGPT (RLHF)",
          desc: "Uses RL with Human Feedback to align responses",
          stat: "OpenAI",
          color: ORANGE,
        },
      ]
    : [
        {
          icon: Gamepad2,
          title: "AlphaGo (2016)",
          desc: "Venció al campeón mundial Lee Sedol en Go",
          stat: "DeepMind",
          color: BLUE,
        },
        {
          icon: Joystick,
          title: "Juegos de Atari (2013)",
          desc: "DQN aprendió 49 juegos de Atari desde píxeles",
          stat: "DeepMind",
          color: PURPLE,
        },
        {
          icon: Bot,
          title: "Robótica",
          desc: "Robots aprenden a caminar sin programación",
          stat: "OpenAI",
          color: tone(58),
        },
        {
          icon: Car,
          title: "Autos Autónomos",
          desc: "Aprenden políticas de conducción en simulación",
          stat: "Waymo, Tesla",
          color: GOLD,
        },
        {
          icon: MessageSquare,
          title: "ChatGPT (RLHF)",
          desc: "Usa RL con Feedback Humano para alinear respuestas",
          stat: "OpenAI",
          color: ORANGE,
        },
      ];
  return (
    <g>
      <SlideTitle>{en ? "Famous Examples" : "Ejemplos Famosos"}</SlideTitle>
      {apps.map((a, i) => {
        const y = 76 + i * 76;
        const d = 0.2 + i * 0.2;
        const pillW = a.stat.length * 7.4 + 26;
        return (
          <g key={a.title}>
            <Card
              x={40}
              y={y}
              w={720}
              h={64}
              r={14}
              delay={d}
              stroke={a.color}
            />
            <IconBadge
              icon={a.icon}
              x={78}
              y={y + 32}
              size={38}
              color={a.color}
              delay={d + 0.1}
            />
            <FadeText
              x="112"
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {a.title}
            </FadeText>
            <FadeText
              x="112"
              y={y + 48}
              fill={INK.muted}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {a.desc}
            </FadeText>
            <m.g
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.45,
              }}
            >
              <rect
                x={744 - pillW}
                y={y + 20}
                width={pillW}
                height="24"
                rx="12"
                fill={INK.panelHi}
                stroke={a.color}
              />
              <text
                x={744 - pillW / 2}
                y={y + 37}
                textAnchor="middle"
                fill={a.color}
                fontSize="12.5"
                fontWeight="800"
              >
                {a.stat}
              </text>
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. Advanced RL ───────────── */

function AdvancedSlide() {
  const { en, tone } = useDeck();
  const items: {
    icon: LucideIcon;
    title: string;
    desc: string;
    example: string;
    color: string;
  }[] = en
    ? [
        {
          icon: Users,
          title: "Multi-Agent RL (MARL)",
          desc: "Multiple agents learn simultaneously, cooperating or competing",
          example: "OpenAI Five: 5 AIs playing Dota 2 as a team",
          color: BLUE,
        },
        {
          icon: Factory,
          title: "Sim-to-Real Transfer",
          desc: "Train in a simulator, deploy in the real world",
          example:
            "Robot hands trained in simulation, then applied to real hardware",
          color: PURPLE,
        },
        {
          icon: Brain,
          title: "Model-Based RL",
          desc: "The agent builds an internal model of the world to plan ahead",
          example: "MuZero: masters Go, Chess, Atari without knowing the rules",
          color: GOLD,
        },
        {
          icon: RefreshCw,
          title: "Inverse RL",
          desc: "Instead of giving rewards, learn the reward function from expert demonstrations",
          example: "Self-driving cars learning from human drivers",
          color: tone(58),
        },
      ]
    : [
        {
          icon: Users,
          title: "RL Multi-Agente (MARL)",
          desc: "Múltiples agentes aprenden simultáneamente, cooperando o compitiendo",
          example: "OpenAI Five: 5 IAs jugando Dota 2 en equipo",
          color: BLUE,
        },
        {
          icon: Factory,
          title: "Transferencia Sim-to-Real",
          desc: "Entrenar en un simulador, desplegar en el mundo real",
          example:
            "Manos robóticas entrenadas en simulación, luego aplicadas a hardware real",
          color: PURPLE,
        },
        {
          icon: Brain,
          title: "RL Basado en Modelo",
          desc: "El agente construye un modelo interno del mundo para planificar",
          example: "MuZero: domina Go, Ajedrez, Atari sin conocer las reglas",
          color: GOLD,
        },
        {
          icon: RefreshCw,
          title: "RL Inverso",
          desc: "En vez de dar recompensas, aprende la función de recompensa de demostraciones",
          example: "Autos autónomos aprendiendo de conductores humanos",
          color: tone(58),
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The cutting-edge frontiers of Reinforcement Learning"
            : "Las fronteras de vanguardia del Aprendizaje por Refuerzo"
        }
      >
        {en
          ? "Advanced RL: Multi-Agent & Sim-to-Real"
          : "RL Avanzado: Multi-Agente y Sim-to-Real"}
      </SlideTitle>
      {items.map((it, i) => {
        const y = 92 + i * 94;
        const d = 0.2 + i * 0.3;
        return (
          <g key={it.title}>
            <Card
              x={30}
              y={y}
              w={740}
              h={82}
              r={14}
              delay={d}
              stroke={it.color}
            />
            <IconBadge
              icon={it.icon}
              x={70}
              y={y + 41}
              size={42}
              color={it.color}
              delay={d + 0.1}
            />
            {i === 2 && (
              <FlowDots
                path={`M70,${y + 41} m-24,0 a24,24 0 1,0 48,0 a24,24 0 1,0 -48,0`}
                count={2}
                dur={2.4}
                r={2.5}
                color={GOLD}
                delay={d + 0.4}
              />
            )}
            <FadeText
              x="106"
              y={y + 26}
              fill={INK.text}
              fontSize="14.5"
              fontWeight="800"
              delay={d + 0.15}
            >
              {it.title}
            </FadeText>
            <FadeText
              x="106"
              y={y + 47}
              fill={INK.body}
              fontSize="12.5"
              delay={d + 0.2}
            >
              {it.desc}
            </FadeText>
            <FadeText
              x="106"
              y={y + 67}
              fill={INK.muted}
              fontSize="12"
              fontStyle="italic"
              delay={d + 0.25}
            >
              {it.example}
            </FadeText>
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
      <Card
        x={60}
        y={70}
        w={680}
        h={362}
        r={20}
        delay={0.1}
        fill={tone(7, 0.85)}
      />
      <ConceptList
        x={108}
        y={106}
        dy={49}
        delay={0.4}
        fontSize={14.5}
        badge={32}
        items={
          en
            ? [
                {
                  icon: RefreshCw,
                  text: "Cycle: Action → Reward → Adjust strategy → Repeat",
                  color: c,
                },
                {
                  icon: Dog,
                  text: "Like training a dog with treats and scolding",
                  color: GOLD,
                },
                {
                  icon: Bot,
                  text: "Agent, Environment, Action, Reward, Policy",
                  color: BLUE,
                },
                {
                  icon: Scale,
                  text: "Must balance Exploration vs. Exploitation",
                  color: PURPLE,
                },
                {
                  icon: Gamepad2,
                  text: "Powers AlphaGo, robots, self-driving, game AI",
                  color: c,
                },
                {
                  icon: MessageSquare,
                  text: "Foundation of RLHF — how ChatGPT is aligned",
                  color: ORANGE,
                },
                {
                  icon: Zap,
                  text: "No labeled data needed — learns by trial and error",
                  color: GOLD,
                },
              ]
            : [
                {
                  icon: RefreshCw,
                  text: "Ciclo: Acción → Recompensa → Ajustar estrategia → Repetir",
                  color: c,
                },
                {
                  icon: Dog,
                  text: "Como entrenar un perro con premios y regaños",
                  color: GOLD,
                },
                {
                  icon: Bot,
                  text: "Agente, Entorno, Acción, Recompensa, Política",
                  color: BLUE,
                },
                {
                  icon: Scale,
                  text: "Debe equilibrar Exploración vs. Explotación",
                  color: PURPLE,
                },
                {
                  icon: Gamepad2,
                  text: "Impulsa AlphaGo, robots, autos autónomos, juegos",
                  color: c,
                },
                {
                  icon: MessageSquare,
                  text: "Base del RLHF — cómo se alinea ChatGPT",
                  color: ORANGE,
                },
                {
                  icon: Zap,
                  text: "No necesita datos etiquetados — aprende probando",
                  color: GOLD,
                },
              ]
        }
      />
      <CompleteCTA y={466} />
    </g>
  );
}
