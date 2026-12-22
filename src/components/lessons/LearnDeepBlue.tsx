import type { ReactNode } from "react";
import { m } from "./kit/motion";
import {
  Angry,
  BrainCircuit,
  Calculator,
  Check,
  Cog,
  Crown,
  Database,
  Frown,
  Handshake,
  Monitor,
  Newspaper,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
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
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Timeline,
  useDeck,
} from "./kit";

const BLUE = "hsl(212,80%,62%)";
const GOLD = "hsl(45,80%,60%)";
const GREEN = "hsl(130,45%,55%)";
const RED = "hsl(0,60%,60%)";
const CYAN = "hsl(180,60%,55%)";
const PURPLE = "hsl(280,55%,64%)";
const GRAY = "hsl(0,0%,62%)";

export function LearnDeepBlue() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Deep Blue vs. Kasparov"
      subtitle={
        en
          ? "When a machine defeated the greatest chess player in history"
          : "Cuando una máquina venció al mejor ajedrecista de la historia"
      }
      hue={212}
      sat={75}
      slides={[
        MatchSlide,
        GamesSlide,
        Game2Slide,
        HowSlide,
        BruteSlide,
        LegacySlide,
        TakeawaysSlide,
      ]}
    />
  );
}

/* ───────────── Shared chess pieces ───────────── */

/** n×n chessboard whose squares ripple in. */
function Board({
  x,
  y,
  sq,
  n = 8,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  sq: number;
  n?: number;
  delay?: number;
  children?: ReactNode;
}) {
  const { tone } = useDeck();
  return (
    <g>
      <Reveal from="scale" delay={delay}>
        <rect
          x={x - 4}
          y={y - 4}
          width={sq * n + 8}
          height={sq * n + 8}
          rx="6"
          fill={INK.panel}
          stroke={tone(45)}
          strokeWidth="1.5"
        />
      </Reveal>
      {Array.from({ length: n * n }).map((_, k) => {
        const r = Math.floor(k / n);
        const c = k % n;
        return (
          <m.rect
            key={k}
            x={x + c * sq}
            y={y + r * sq}
            width={sq}
            height={sq}
            fill={(r + c) % 2 ? tone(26) : "hsl(212,25%,78%)"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay + 0.2 + (r + c) * 0.03 }}
          />
        );
      })}
      {children}
    </g>
  );
}

/** A chess glyph that hops between squares in a loop. */
function Piece({
  glyph,
  path,
  size,
  color,
  dur = 4,
  delay = 0,
}: {
  glyph: string;
  path: [number, number][];
  size: number;
  color: string;
  dur?: number;
  delay?: number;
}) {
  const { reduced } = useDeck();
  const xs = path.map((p) => p[0] - path[0][0]);
  const ys = path.map((p) => p[1] - path[0][1]);
  return (
    <m.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
    >
      <m.text
        x={path[0][0]}
        y={path[0][1]}
        textAnchor="middle"
        dy="0.35em"
        fontSize={size}
        fill={color}
        stroke={color === "#fff" ? "hsl(212,30%,20%)" : "hsl(0,0%,95%)"}
        strokeWidth="0.6"
        animate={reduced ? undefined : { x: xs, y: ys }}
        transition={{
          duration: dur,
          repeat: Infinity,
          repeatDelay: 0.6,
          ease: "easeInOut",
          delay: delay + 0.6,
        }}
      >
        {glyph}
      </m.text>
    </m.g>
  );
}

/** A humming server rack with blinking lights (Deep Blue). */
function ServerRack({
  x,
  y,
  s = 1,
  delay = 0,
}: {
  x: number;
  y: number;
  s?: number;
  delay?: number;
}) {
  const { reduced, ids } = useDeck();
  return (
    <Reveal from="up" spring delay={delay}>
      <rect
        x={x - 30 * s}
        y={y - 40 * s}
        width={60 * s}
        height={84 * s}
        rx={6 * s}
        fill={INK.panelHi}
        stroke={BLUE}
        strokeWidth={2 * s}
      />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect
            x={x - 22 * s}
            y={y - 32 * s + r * 19 * s}
            width={44 * s}
            height={13 * s}
            rx={2 * s}
            fill={INK.panel}
          />
          {[0, 1, 2].map((c) => (
            <m.circle
              key={c}
              cx={x - 14 * s + c * 7 * s}
              cy={y - 25.5 * s + r * 19 * s}
              r={2 * s}
              fill={c === 1 ? GREEN : BLUE}
              filter={`url(#${ids.glow})`}
              animate={reduced ? undefined : { opacity: [1, 0.2, 1] }}
              transition={{
                duration: 0.5 + ((r * 3 + c) % 4) * 0.25,
                repeat: Infinity,
                delay: (r + c) * 0.13,
              }}
            />
          ))}
          <line
            x1={x + 4 * s}
            y1={y - 25.5 * s + r * 19 * s}
            x2={x + 18 * s}
            y2={y - 25.5 * s + r * 19 * s}
            stroke={BLUE}
            strokeOpacity="0.5"
            strokeWidth={1.5 * s}
          />
        </g>
      ))}
    </Reveal>
  );
}

/* ───────────── 0. The match of the century ───────────── */

function MatchSlide() {
  const { en, tone, ids } = useDeck();
  const dbStats = en
    ? [
        "200M positions/second",
        "1.4 tons of hardware",
        "480 specialized chess chips",
        "700K grandmaster games in DB",
      ]
    : [
        "200M posiciones/segundo",
        "1.4 toneladas de hardware",
        "480 chips especializados de ajedrez",
        "700K partidas de GMs en su BD",
      ];
  const gkStats = en
    ? [
        "Peak ELO 2851: record until 2013",
        "World #1 for 20 years",
        "Considered the GOAT",
        "Beat Deep Blue in 1996",
      ]
    : [
        "Récord de ELO hasta 2013: 2851",
        "Nº1 mundial por 20 años",
        "Considerado el mejor de la historia",
        "Venció a Deep Blue en 1996",
      ];
  const sq = 18;
  const bx = 328;
  const by = 150;
  const c = (col: number, row: number): [number, number] => [
    bx + col * sq + sq / 2,
    by + row * sq + sq / 2,
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "May 11, 1997 — New York City"
            : "11 de mayo de 1997 — Nueva York"
        }
      >
        {en ? "The Match of the Century" : "El Duelo del Siglo"}
      </SlideTitle>

      {/* Deep Blue */}
      <Card
        x={28}
        y={94}
        w={292}
        h={250}
        r={20}
        delay={0.2}
        stroke={BLUE}
        fill="hsl(212,35%,7%)"
      >
        <text
          x="174"
          y="208"
          textAnchor="middle"
          fill={BLUE}
          fontSize="18"
          fontWeight="800"
        >
          Deep Blue
        </text>
        <text
          x="174"
          y="226"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          IBM
        </text>
      </Card>
      <ServerRack x={174} y={146} s={0.95} delay={0.4} />
      {dbStats.map((t, i) => (
        <FadeText
          key={t}
          x="174"
          y={254 + i * 21}
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
          delay={0.8 + i * 0.15}
        >
          {t}
        </FadeText>
      ))}

      {/* Kasparov */}
      <Card
        x={480}
        y={94}
        w={292}
        h={250}
        r={20}
        delay={0.4}
        stroke={GOLD}
        fill="hsl(45,25%,7%)"
      >
        <text
          x="626"
          y="208"
          textAnchor="middle"
          fill={GOLD}
          fontSize="18"
          fontWeight="800"
        >
          Garry Kasparov
        </text>
        <text
          x="626"
          y="226"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "World Champion" : "Campeón Mundial"}
        </text>
      </Card>
      <Person
        x={626}
        y={147}
        s={0.82}
        color="hsl(220,25%,28%)"
        hair="hsl(20,30%,15%)"
        delay={0.6}
      >
        <Crown x={614} y={104} width={24} height={24} color={GOLD} />
      </Person>
      {gkStats.map((t, i) => (
        <FadeText
          key={t}
          x="626"
          y={254 + i * 21}
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
          delay={1 + i * 0.15}
        >
          {t}
        </FadeText>
      ))}

      {/* The board between them, pieces in play */}
      <Board x={bx} y={by} sq={sq} delay={0.6}>
        <Piece
          glyph="♞"
          path={[c(1, 7), c(2, 5), c(4, 4), c(2, 5), c(1, 7)]}
          size={16}
          color="#fff"
          dur={5}
          delay={1.6}
        />
        <Piece
          glyph="♛"
          path={[c(3, 0), c(3, 3), c(6, 3), c(3, 0)]}
          size={16}
          color="hsl(212,40%,12%)"
          dur={5}
          delay={1.9}
        />
        <Piece
          glyph="♚"
          path={[c(4, 7), c(4, 7)]}
          size={16}
          color="#fff"
          delay={1.7}
        />
        <Piece
          glyph="♜"
          path={[c(0, 0), c(0, 2), c(0, 0)]}
          size={16}
          color="hsl(212,40%,12%)"
          dur={3}
          delay={2.1}
        />
      </Board>
      <Reveal from="scale" spring delay={1.2}>
        <Pulse scale={1.12} duration={1.6}>
          <text
            x="400"
            y="130"
            textAnchor="middle"
            fill={RED}
            fontSize="28"
            fontWeight="900"
            filter={`url(#${ids.glow})`}
          >
            VS
          </text>
        </Pulse>
      </Reveal>

      <Card
        x={140}
        y={366}
        w={520}
        h={52}
        r={16}
        delay={2}
        stroke={tone(45)}
        fill={tone(8)}
      >
        <text x="400" y="397" textAnchor="middle" fill={INK.text} fontSize="14">
          {en
            ? "6 games. The whole world watching. History at stake."
            : "6 partidas. El mundo entero mirando. La historia en juego."}
        </text>
      </Card>
      <FlowDots
        path="M60,450 L740,450"
        count={4}
        dur={6}
        r={2.5}
        color={tone(60)}
        delay={2.4}
      />
    </g>
  );
}

/* ───────────── 1. Game by game, with a live tug-of-war score ───────────── */

function GamesSlide() {
  const { en, tone, reduced } = useDeck();
  const games = en
    ? [
        {
          game: "Game 1",
          result: "Kasparov wins",
          detail: "Classical positional play",
          icon: Crown,
          color: GOLD,
        },
        {
          game: "Game 2",
          result: "Deep Blue wins",
          detail: "The game that shook Kasparov",
          icon: Monitor,
          color: BLUE,
        },
        {
          game: "Game 3",
          result: "Draw",
          detail: "Tense strategic battle",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Game 4",
          result: "Draw",
          detail: "Kasparov plays cautiously",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Game 5",
          result: "Draw",
          detail: "Equal forces throughout",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Game 6",
          result: "Deep Blue wins!",
          detail: "Kasparov resigned in 19 moves",
          icon: Trophy,
          color: BLUE,
        },
      ]
    : [
        {
          game: "Partida 1",
          result: "Kasparov gana",
          detail: "Juego posicional clásico",
          icon: Crown,
          color: GOLD,
        },
        {
          game: "Partida 2",
          result: "Deep Blue gana",
          detail: "La partida que sacudió a Kasparov",
          icon: Monitor,
          color: BLUE,
        },
        {
          game: "Partida 3",
          result: "Empate",
          detail: "Batalla estratégica tensa",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Partida 4",
          result: "Empate",
          detail: "Kasparov juega con cautela",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Partida 5",
          result: "Empate",
          detail: "Fuerzas iguales todo el tiempo",
          icon: Handshake,
          color: GRAY,
        },
        {
          game: "Partida 6",
          result: "¡Deep Blue gana!",
          detail: "Kasparov abandonó en 19 jugadas",
          icon: Trophy,
          color: BLUE,
        },
      ];
  const step = 0.35;
  const diffs = [0, -1, 0, 0, 0, 0, 1]; // Deep Blue minus Kasparov after each game
  const start = 0.4;
  return (
    <g>
      <SlideTitle>{en ? "Game by Game" : "Partida por Partida"}</SlideTitle>
      {games.map((g, i) => {
        const y = 78 + i * 52;
        const d = start + i * step;
        const last = i === games.length - 1;
        return (
          <g key={g.game}>
            <Card
              x={80}
              y={y}
              w={640}
              h={44}
              r={12}
              delay={d}
              stroke={g.color}
              glow={last}
            >
              <text
                x="104"
                y={y + 27}
                fill={INK.muted}
                fontSize="13"
                fontWeight="700"
              >
                {g.game}
              </text>
              <text
                x="258"
                y={y + 20}
                fill={g.color}
                fontSize="14"
                fontWeight="800"
              >
                {g.result}
              </text>
              <text x="258" y={y + 37} fill={INK.muted} fontSize="12">
                {g.detail}
              </text>
            </Card>
            <IconBadge
              icon={g.icon}
              x={226}
              y={y + 22}
              size={30}
              color={g.color}
              delay={d + 0.15}
              ripple={last}
            />
          </g>
        );
      })}

      {/* Tug-of-war score bar */}
      <Reveal delay={0.4}>
        <rect
          x="240"
          y="400"
          width="320"
          height="10"
          rx="5"
          fill={INK.panelHi}
        />
        <line
          x1="400"
          y1="394"
          x2="400"
          y2="416"
          stroke={INK.dim}
          strokeWidth="2"
        />
        <text
          x="232"
          y="410"
          textAnchor="end"
          fill={GOLD}
          fontSize="12"
          fontWeight="800"
        >
          Kasparov
        </text>
        <text x="568" y="410" fill={BLUE} fontSize="12" fontWeight="800">
          Deep Blue
        </text>
      </Reveal>
      <m.circle
        cy="405"
        r="10"
        fill={INK.text}
        stroke={tone(60)}
        strokeWidth="3"
        cx={400}
        initial={{ x: 0 }}
        animate={reduced ? { x: 80 } : { x: diffs.map((d) => d * 80) }}
        transition={{
          duration: start + 5 * step + 0.3,
          times: diffs.map((_, i) =>
            i === 0
              ? 0
              : (start + (i - 1) * step + 0.3) / (start + 5 * step + 0.3),
          ),
          ease: "easeInOut",
        }}
      />

      <Card
        x={200}
        y={432}
        w={400}
        h={40}
        r={12}
        delay={2.8}
        stroke={BLUE}
        fill="hsl(212,40%,8%)"
        glow
      >
        <text
          x="400"
          y="457"
          textAnchor="middle"
          fill={BLUE}
          fontSize="14.5"
          fontWeight="800"
        >
          {en
            ? "Final score: Deep Blue 3½ — Kasparov 2½"
            : "Resultado final: Deep Blue 3½ — Kasparov 2½"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. The controversial game 2 ───────────── */

function Game2Slide() {
  const { en, tone } = useDeck();
  const sq = 28;
  const bx = 76;
  const by = 104;
  const c = (col: number, row: number): [number, number] => [
    bx + col * sq + sq / 2,
    by + row * sq + sq / 2,
  ];
  const [qx, qy] = c(1, 3);
  const [gx, gy] = c(3, 1);
  const [px, py] = c(0, 2);
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The move that changed everything"
            : "La jugada que lo cambió todo"
        }
      >
        {en ? "The Controversial Game 2" : "La Polémica Partida 2"}
      </SlideTitle>

      <Card x={60} y={92} w={680} h={136} r={16} delay={0.2} stroke={BLUE} />
      {/* Mini board: the greedy capture is declined, the quiet move is played */}
      <Board x={bx} y={by} sq={sq} n={4} delay={0.3}>
        <Piece
          glyph="♜"
          path={[
            [gx, gy],
            [gx, gy],
          ]}
          size={20}
          color="hsl(212,40%,12%)"
          delay={0.8}
        />
        <Piece
          glyph="♝"
          path={[
            [qx, qy],
            [qx, qy],
            [px, py],
            [px, py],
            [qx, qy],
          ]}
          size={20}
          color="#fff"
          dur={5}
          delay={2.6}
        />
      </Board>
      <DrawPath
        d={`M${qx + 10},${qy - 10} L${gx - 10},${gy + 10}`}
        stroke={RED}
        strokeWidth="2.5"
        strokeDasharray="4 4"
        delay={1.2}
        duration={0.5}
      />
      <Reveal from="scale" spring delay={1.8}>
        <X
          x={(qx + gx) / 2 - 9}
          y={(qy + gy) / 2 - 9}
          width={18}
          height={18}
          color={RED}
          strokeWidth={3}
        />
      </Reveal>
      <DrawPath
        d={`M${qx - 9},${qy - 9} L${px + 9},${py + 9}`}
        stroke={GREEN}
        strokeWidth="2.5"
        delay={2.2}
        duration={0.4}
      />

      <FadeText
        x="214"
        y="124"
        fill={BLUE}
        fontSize="15.5"
        fontWeight="800"
        delay={0.5}
      >
        {en
          ? "Move 36: Deep Blue played like a human"
          : "Jugada 36: Deep Blue jugó como un humano"}
      </FadeText>
      {(en
        ? [
            "It declined to grab material and chose a quiet positional move.",
            "Kasparov didn't believe a machine could play like that.",
            "(The famous 'bug' was in game 1, move 44 — not this one.)",
          ]
        : [
            "Rechazó ganar material y eligió una jugada posicional tranquila.",
            "Kasparov no creyó que una máquina pudiera jugar así.",
            "(El famoso 'bug' fue en la partida 1, jugada 44 — no en esta.)",
          ]
      ).map((line, i) => (
        <FadeText
          key={line}
          x="214"
          y={156 + i * 22}
          fill={i === 2 ? INK.muted : INK.body}
          fontSize="12.5"
          fontStyle={i === 2 ? "italic" : "normal"}
          delay={0.9 + i * 0.35}
        >
          {line}
        </FadeText>
      ))}

      <FadeText
        x="400"
        y="272"
        textAnchor="middle"
        fill={RED}
        fontSize="16"
        fontWeight="800"
        delay={2.2}
      >
        {en ? "The Psychological Impact" : "El Impacto Psicológico"}
      </FadeText>
      <ConceptList
        x={190}
        y={312}
        dy={46}
        delay={2.4}
        fontSize={14}
        items={
          en
            ? [
                {
                  icon: Frown,
                  text: "Kasparov was shaken and lost his composure",
                  color: RED,
                },
                {
                  icon: Search,
                  text: "He accused IBM of cheating (human help)",
                  color: GOLD,
                },
                {
                  icon: Angry,
                  text: "He demanded a rematch — IBM refused and retired DB",
                  color: RED,
                },
              ]
            : [
                {
                  icon: Frown,
                  text: "Kasparov quedó afectado y perdió la concentración",
                  color: RED,
                },
                {
                  icon: Search,
                  text: "Acusó a IBM de trampa (ayuda humana)",
                  color: GOLD,
                },
                {
                  icon: Angry,
                  text: "Exigió revancha — IBM rechazó y desmanteló DB",
                  color: RED,
                },
              ]
        }
      />
      <Person
        x={668}
        y={346}
        s={0.8}
        color="hsl(220,25%,28%)"
        hair="hsl(20,30%,15%)"
        delay={2.6}
      >
        <m.path
          d="M686,326 q4,8 0,12 q-4,-4 0,-12 z"
          fill={tone(70)}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: [0, 1, 0], y: [-4, 8] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 3 }}
        />
      </Person>
    </g>
  );
}

/* ───────────── 3. How Deep Blue worked: a pruned search tree ───────────── */

function HowSlide() {
  const { en, tone } = useDeck();
  const features = en
    ? [
        {
          icon: Zap,
          title: "Speed",
          desc: "Evaluated 200 million positions per second",
        },
        {
          icon: Calculator,
          title: "Algorithm",
          desc: "Alpha-beta pruning: discard bad branches early",
        },
        {
          icon: Database,
          title: "Database",
          desc: "700,000 grandmaster games for opening & endgame",
        },
        {
          icon: Cog,
          title: "Hardware",
          desc: "480 custom chess chips + RS/6000 SP supercomputer",
        },
      ]
    : [
        {
          icon: Zap,
          title: "Velocidad",
          desc: "Evaluaba 200 millones de posiciones por segundo",
        },
        {
          icon: Calculator,
          title: "Algoritmo",
          desc: "Poda alfa-beta: descartar ramas malas temprano",
        },
        {
          icon: Database,
          title: "Base de datos",
          desc: "700,000 partidas de grandes maestros",
        },
        {
          icon: Cog,
          title: "Hardware",
          desc: "480 chips de ajedrez + supercomputadora RS/6000 SP",
        },
      ];
  // Search tree: root → 3 → 9 leaves, some branches pruned
  const root = { x: 180, y: 150 };
  const mid = [80, 180, 280].map((x) => ({ x, y: 240 }));
  const leaves = mid.flatMap((p) =>
    [-28, 0, 28].map((dx) => ({ x: p.x + dx, y: 330 })),
  );
  const pruned = new Set([2, 5, 6, 7]);
  return (
    <g>
      <SlideTitle>
        {en ? "How Deep Blue Worked" : "Cómo Funcionaba Deep Blue"}
      </SlideTitle>
      <Card
        x={60}
        y={82}
        w={250}
        h={42}
        r={14}
        delay={0.2}
        stroke={tone(55)}
        fill={tone(10)}
      >
        <text
          x="185"
          y="109"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "Brute Force Search" : "Búsqueda por Fuerza Bruta"}
        </text>
      </Card>

      {mid.map((p, i) => (
        <DrawLine
          key={i}
          x1={root.x}
          y1={root.y}
          x2={p.x}
          y2={p.y}
          stroke={tone(45)}
          strokeWidth="2"
          delay={0.5 + i * 0.1}
          duration={0.4}
        />
      ))}
      {leaves.map((l, i) => {
        const p = mid[Math.floor(i / 3)];
        const cut = pruned.has(i);
        return (
          <g key={i}>
            <DrawLine
              x1={p.x}
              y1={p.y}
              x2={l.x}
              y2={l.y}
              stroke={tone(45)}
              strokeWidth="1.5"
              delay={0.9 + i * 0.06}
              duration={0.3}
            />
            {cut && (
              <m.line
                x1={p.x}
                y1={p.y}
                x2={l.x}
                y2={l.y}
                stroke={RED}
                strokeWidth="2.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.5] }}
                transition={{ duration: 0.6, delay: 1.9 + i * 0.12 }}
              />
            )}
            <m.circle
              cx={l.x}
              cy={l.y}
              r="7"
              fill={cut ? INK.panelHi : tone(60)}
              stroke={cut ? RED : tone(70)}
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1, opacity: cut ? 0.4 : 1 }}
              transition={{
                duration: 0.4,
                delay: 1.1 + i * 0.06,
                opacity: { delay: 2.2 + i * 0.12 },
              }}
            />
          </g>
        );
      })}
      {mid.map((p, i) => (
        <Reveal key={i} from="scale" spring delay={0.7 + i * 0.1}>
          <circle
            cx={p.x}
            cy={p.y}
            r="10"
            fill={INK.panel}
            stroke={tone(60)}
            strokeWidth="2"
          />
        </Reveal>
      ))}
      <Reveal from="scale" spring delay={0.4}>
        <circle
          cx={root.x}
          cy={root.y}
          r="14"
          fill={tone(30)}
          stroke={tone(70)}
          strokeWidth="2.5"
        />
      </Reveal>
      <FlowDots
        path={`M${root.x},${root.y} L${mid[0].x},${mid[0].y} L${leaves[1].x},${leaves[1].y}`}
        count={1}
        dur={1.6}
        r={3.5}
        color={GOLD}
        delay={2.6}
      />
      <FlowDots
        path={`M${root.x},${root.y} L${mid[1].x},${mid[1].y} L${leaves[4].x},${leaves[4].y}`}
        count={1}
        dur={1.6}
        r={3.5}
        color={GOLD}
        delay={3}
      />
      <FlowDots
        path={`M${root.x},${root.y} L${mid[2].x},${mid[2].y} L${leaves[8].x},${leaves[8].y}`}
        count={1}
        dur={1.6}
        r={3.5}
        color={GOLD}
        delay={3.4}
      />
      <CountUp
        x="185"
        y="384"
        textAnchor="middle"
        fill={GOLD}
        fontSize="22"
        fontWeight="900"
        to={200}
        suffix="M/s"
        delay={1.2}
        duration={2}
      />

      {features.map((f, i) => {
        const y = 82 + i * 80;
        const d = 0.6 + i * 0.3;
        return (
          <g key={f.title}>
            <Card
              x={326}
              y={y}
              w={448}
              h={66}
              r={12}
              delay={d}
              stroke={tone(40)}
            >
              <text
                x="384"
                y={y + 26}
                fill={tone(70)}
                fontSize="14.5"
                fontWeight="800"
              >
                {f.title}
              </text>
              <text x="384" y={y + 48} fill={INK.body} fontSize="12">
                {f.desc}
              </text>
            </Card>
            <IconBadge
              icon={f.icon}
              x={355}
              y={y + 33}
              size={32}
              delay={d + 0.2}
              ripple={false}
            />
          </g>
        );
      })}
      <Card
        x={120}
        y={412}
        w={560}
        h={46}
        r={14}
        delay={2.6}
        stroke={tone(50)}
        fill={tone(8)}
        glow
      >
        <text
          x="400"
          y="440"
          textAnchor="middle"
          fill={tone(75)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? 'It didn\'t "think" — it calculated faster than any human'
            : 'No "pensaba" — calculaba más rápido que cualquier humano'}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. Brute force vs intelligence ───────────── */

function BruteSlide() {
  const { en } = useDeck();
  const db = en
    ? [
        { t: "Played chess at superhuman level", ok: true },
        { t: "Couldn't play checkers", ok: false },
        { t: "Couldn't have a conversation", ok: false },
        { t: "No creativity or intuition", ok: false },
        { t: "No understanding of the game", ok: false },
      ]
    : [
        { t: "Jugaba ajedrez a nivel sobrehumano", ok: true },
        { t: "No podía jugar damas", ok: false },
        { t: "No podía tener una conversación", ok: false },
        { t: "Sin creatividad ni intuición", ok: false },
        { t: "Sin comprensión del juego", ok: false },
      ];
  const gk = en
    ? [
        "Strategic intuition",
        "Creative, original ideas",
        "Understood why moves work",
        "Could play any board game",
        "Could teach and explain chess",
      ]
    : [
        "Intuición estratégica",
        "Ideas creativas y originales",
        "Entendía por qué funcionan las jugadas",
        "Podía jugar cualquier juego de mesa",
        "Podía enseñar y explicar ajedrez",
      ];
  const panels = [
    {
      x: 28,
      color: BLUE,
      fill: "hsl(212,30%,6%)",
      title: "Deep Blue",
      rows: db,
    },
    {
      x: 412,
      color: GOLD,
      fill: "hsl(45,25%,6%)",
      title: "Kasparov",
      rows: gk.map((t) => ({ t, ok: true })),
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Was Deep Blue really intelligent?"
            : "¿Era Deep Blue realmente inteligente?"
        }
      >
        {en ? "Brute Force vs. Intelligence" : "Fuerza Bruta vs. Inteligencia"}
      </SlideTitle>
      {panels.map((p, pi) => {
        const d = 0.2 + pi * 0.3;
        return (
          <g key={p.title}>
            <Card
              x={p.x}
              y={94}
              w={360}
              h={260}
              r={16}
              delay={d}
              stroke={p.color}
              fill={p.fill}
            >
              <text
                x={p.x + 190}
                y="130"
                textAnchor="middle"
                fill={p.color}
                fontSize="17"
                fontWeight="800"
              >
                {p.title}
              </text>
            </Card>
            {pi === 0 ? (
              <ServerRack x={p.x + 64} y={124} s={0.38} delay={d + 0.2} />
            ) : (
              <Person
                x={p.x + 64}
                y={118}
                s={0.45}
                color="hsl(220,25%,28%)"
                hair="hsl(20,30%,15%)"
                delay={d + 0.2}
              />
            )}
            {p.rows.map((r, i) => {
              const y = 172 + i * 36;
              const rd = d + 0.5 + i * 0.18;
              return (
                <g key={r.t}>
                  <m.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 14,
                      delay: rd,
                    }}
                  >
                    <circle
                      cx={p.x + 34}
                      cy={y - 4}
                      r="9"
                      fill={r.ok ? "hsl(130,40%,14%)" : "hsl(0,40%,14%)"}
                    />
                    {r.ok ? (
                      <Check
                        x={p.x + 27}
                        y={y - 11}
                        width={14}
                        height={14}
                        color={GREEN}
                        strokeWidth={3}
                      />
                    ) : (
                      <X
                        x={p.x + 27}
                        y={y - 11}
                        width={14}
                        height={14}
                        color={RED}
                        strokeWidth={3}
                      />
                    )}
                  </m.g>
                  <FadeText
                    x={p.x + 52}
                    y={y}
                    fill={pi === 0 ? (r.ok ? GREEN : INK.body) : INK.body}
                    fontSize="13"
                    delay={rd + 0.05}
                  >
                    {r.t}
                  </FadeText>
                </g>
              );
            })}
          </g>
        );
      })}
      <Card
        x={100}
        y={374}
        w={600}
        h={76}
        r={16}
        delay={2}
        stroke={PURPLE}
        fill="hsl(280,25%,7%)"
        glow
      >
        <text
          x="422"
          y="404"
          textAnchor="middle"
          fill={PURPLE}
          fontSize="15"
          fontWeight="800"
        >
          {en
            ? "Deep Blue was ANI: Artificial Narrow Intelligence"
            : "Deep Blue era ANI: Inteligencia Artificial Estrecha"}
        </text>
        <text x="422" y="430" textAnchor="middle" fill={INK.body} fontSize="13">
          {en
            ? "Superhuman at ONE task, useless at everything else"
            : "Sobrehumano en UNA tarea, inútil en todo lo demás"}
        </text>
      </Card>
      <IconBadge
        icon={Target}
        x={140}
        y={412}
        size={34}
        color={PURPLE}
        delay={2.3}
      />
    </g>
  );
}

/* ───────────── 5. Legacy: from Deep Blue to MuZero ───────────── */

function LegacySlide() {
  const { en, tone } = useDeck();
  const items = en
    ? [
        {
          year: "1997",
          title: "Deep Blue",
          desc: "Brute force chess",
          approach: "200M pos/sec, no learning",
          color: BLUE,
          icon: Monitor,
        },
        {
          year: "2011",
          title: "Watson",
          desc: "Won Jeopardy!",
          approach: "NLP + knowledge retrieval",
          color: CYAN,
          icon: Search,
        },
        {
          year: "2016",
          title: "AlphaGo",
          desc: "Beat Go world champion",
          approach: "Deep Learning + Monte Carlo",
          color: GREEN,
          icon: BrainCircuit,
        },
        {
          year: "2017",
          title: "AlphaZero",
          desc: "Mastered chess, Go, shogi",
          approach: "Self-play only, no human data",
          color: GOLD,
          icon: Crown,
        },
        {
          year: "2020",
          title: "MuZero",
          desc: "Learned game rules by itself",
          approach: "No rules given, learned everything",
          color: PURPLE,
          icon: Sparkles,
        },
      ]
    : [
        {
          year: "1997",
          title: "Deep Blue",
          desc: "Ajedrez por fuerza bruta",
          approach: "200M pos/seg, sin aprendizaje",
          color: BLUE,
          icon: Monitor,
        },
        {
          year: "2011",
          title: "Watson",
          desc: "Ganó Jeopardy!",
          approach: "NLP + recuperación de conocimiento",
          color: CYAN,
          icon: Search,
        },
        {
          year: "2016",
          title: "AlphaGo",
          desc: "Venció al campeón mundial de Go",
          approach: "Deep Learning + Monte Carlo",
          color: GREEN,
          icon: BrainCircuit,
        },
        {
          year: "2017",
          title: "AlphaZero",
          desc: "Dominó ajedrez, Go, shogi",
          approach: "Solo auto-juego, sin datos humanos",
          color: GOLD,
          icon: Crown,
        },
        {
          year: "2020",
          title: "MuZero",
          desc: "Aprendió las reglas solo",
          approach: "Sin reglas dadas, aprendió todo",
          color: PURPLE,
          icon: Sparkles,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en ? "How game-playing AI evolved" : "Cómo evolucionó la IA jugadora"
        }
      >
        {en
          ? "The Legacy: From Deep Blue to AlphaGo"
          : "El Legado: De Deep Blue a AlphaGo"}
      </SlideTitle>
      <Timeline x={86} y={112} dy={70} items={items} />
      {items.map((it, i) => (
        <m.g
          key={it.year}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 + i * 0.28 }}
        >
          <rect
            x="474"
            y={112 + i * 70 - 14}
            width="270"
            height="28"
            rx="14"
            fill={it.color}
            fillOpacity="0.13"
            stroke={it.color}
            strokeOpacity="0.5"
          />
          <text
            x="609"
            y={112 + i * 70 + 4.5}
            textAnchor="middle"
            fill={it.color}
            fontSize="12"
            fontWeight="700"
          >
            {it.approach}
          </text>
        </m.g>
      ))}
      <FadeText
        x="400"
        y="472"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14"
        fontWeight="700"
        delay={2.2}
      >
        {en
          ? "From brute force → to self-taught intelligence"
          : "De fuerza bruta → a inteligencia autodidacta"}
      </FadeText>
    </g>
  );
}

/* ───────────── 6. Key takeaways ───────────── */

function TakeawaysSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "Key Takeaways" : "Conclusiones Clave"}</SlideTitle>
      <Card
        x={90}
        y={80}
        w={620}
        h={330}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={146}
        y={124}
        dy={50}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Crown,
                  text: "1997: Deep Blue beat Kasparov 3½–2½",
                  color: BLUE,
                },
                {
                  icon: Monitor,
                  text: "It used brute force calculation, not 'thinking'",
                  color: CYAN,
                },
                {
                  icon: Target,
                  text: "Perfect example of ANI: superhuman at ONE task",
                  color: GOLD,
                },
                {
                  icon: Frown,
                  text: "The psychological battle was as important as the chess",
                  color: RED,
                },
                {
                  icon: Newspaper,
                  text: "Made AI front-page news worldwide",
                  color: GREEN,
                },
                {
                  icon: Sparkles,
                  text: "Paved the way for AlphaGo, AlphaZero, and AlphaFold",
                  color: PURPLE,
                },
              ]
            : [
                {
                  icon: Crown,
                  text: "1997: Deep Blue venció a Kasparov 3½–2½",
                  color: BLUE,
                },
                {
                  icon: Monitor,
                  text: "Usaba cálculo por fuerza bruta, no 'pensamiento'",
                  color: CYAN,
                },
                {
                  icon: Target,
                  text: "Ejemplo perfecto de ANI: sobrehumano en UNA tarea",
                  color: GOLD,
                },
                {
                  icon: Frown,
                  text: "La batalla psicológica fue tan importante como el ajedrez",
                  color: RED,
                },
                {
                  icon: Newspaper,
                  text: "Puso la IA en portadas de todo el mundo",
                  color: GREEN,
                },
                {
                  icon: Sparkles,
                  text: "Abrió el camino a AlphaGo, AlphaZero y AlphaFold",
                  color: PURPLE,
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
