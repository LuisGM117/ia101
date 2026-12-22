import { m } from "./kit/motion";
import { Brain, Crown, FlaskConical, GitBranch, Grid3x3, Lightbulb, MessageCircleQuestion, RefreshCw, Scale, Sparkles, Swords, Target, Trophy } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
  CountUp,
  DrawPath,
  FadeText,
  FlowDots,
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Reveal,
  Robot,
  SlideTitle,
  SPRING,
  Timeline,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(215,75%,66%)";
const GOLD = "hsl(45,80%,58%)";
const RED = "hsl(0,65%,62%)";
const WOOD = "hsl(38,48%,46%)";
const WOOD_LINE = "hsl(32,45%,24%)";
const BLACK_STONE = "hsl(0,0%,9%)";
const WHITE_STONE = "hsl(40,20%,92%)";

export function LearnAlphaGo() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="AlphaGo (2016)"
      subtitle={en ? "The machine that learned the game nobody could program" : "La máquina que aprendió el juego que nadie sabía programar"}
      hue={95}
      sat={48}
      slides={[WhyGoSlide, HowSlide, MatchSlide, Move37Slide, ZeroSlide, LegacySlide, SummarySlide]}
    />
  );
}

/** A Go board of n×n lines. Stones are placed on [column, row] crossings, 1-based. */
function GoBoard({ x, y, size, n, delay = 0, stones = [] }: { x: number; y: number; size: number; n: number; delay?: number; stones?: [number, number, "b" | "w"][] }) {
  const step = size / (n + 1);
  const at = (k: number) => k * step;
  const lines = Array.from({ length: n }, (_, i) => {
    const k = at(i + 1);
    return `M${x + step},${y + k} H${x + at(n)} M${x + k},${y + step} V${y + at(n)}`;
  }).join(" ");
  return (
    <Reveal delay={delay} from="scale">
      <rect x={x} y={y} width={size} height={size} rx={6} fill={WOOD} />
      <path d={lines} stroke={WOOD_LINE} strokeWidth={n > 12 ? 0.8 : 1.1} fill="none" />
      {stones.map(([c, r, s], i) => (
        <m.circle
          key={i}
          cx={x + at(c)}
          cy={y + at(r)}
          r={step * 0.46}
          fill={s === "b" ? BLACK_STONE : WHITE_STONE}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...SPRING, delay: delay + 0.4 + i * 0.05 }}
        />
      ))}
    </Reveal>
  );
}

/* ───────────── 0. Why Go was so hard: chess tree vs Go tree ───────────── */

function WhyGoSlide() {
  const { en, tone } = useDeck();
  /** Two-level tree that fans out to the right. */
  const tree = (x: number, y: number, first: number, second: number) => {
    let d = "";
    for (let i = 0; i < first; i++) {
      const y1 = y - 62 + (124 * i) / (first - 1);
      d += `M${x},${y} L${x + 60},${y1} `;
      for (let k = 0; k < second; k++) d += `M${x + 60},${y1} L${x + 136},${y1 - 9 + (18 * k) / (second - 1)} `;
    }
    return d;
  };
  const games = [
    { x: 40, name: en ? "Chess" : "Ajedrez", color: BLUE, options: 35, turns: 80, d: 0.2, tree: tree(218, 178, 4, 2) },
    { x: 410, name: "Go", color: tone(62), options: 250, turns: 150, d: 0.8, tree: tree(588, 178, 14, 4) },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Why Was Go So Hard?" : "¿Por Qué el Go Era Tan Difícil?"}</SlideTitle>
      {games.map((g, gi) => (
        <g key={g.name}>
          <Card x={g.x} y={74} w={350} h={274} r={14} delay={g.d} stroke={g.color} />
          <FadeText x={g.x + 80} y="102" textAnchor="middle" fill={g.color} fontSize="16" fontWeight="800" delay={g.d + 0.1}>
            {g.name}
          </FadeText>
          {gi === 0 ? (
            <Reveal delay={g.d + 0.2} from="scale">
              {Array.from({ length: 64 }).map((_, k) => (
                <rect key={k} x={g.x + 20 + (k % 8) * 15} y={118 + Math.floor(k / 8) * 15} width="15" height="15" fill={(k + Math.floor(k / 8)) % 2 ? "hsl(215,30%,34%)" : "hsl(215,25%,78%)"} />
              ))}
            </Reveal>
          ) : (
            <GoBoard x={g.x + 20} y={118} size={120} n={19} delay={g.d + 0.2} stones={[[4, 4, "b"], [16, 4, "w"], [4, 16, "w"], [16, 16, "b"], [10, 10, "b"], [14, 6, "w"]]} />
          )}
          <DrawPath d={g.tree} stroke={g.color} strokeWidth={gi === 0 ? 1.8 : 0.9} delay={g.d + 0.5} duration={1.4} />
          <CountUp x={g.x + 96} y={288} textAnchor="end" fill={g.color} fontSize="24" fontWeight="900" to={g.options} prefix="~" delay={g.d + 0.5} />
          <FadeText x={g.x + 110} y={286} fill={INK.body} fontSize="13" delay={g.d + 0.6}>
            {en ? "possible moves per turn" : "jugadas posibles por turno"}
          </FadeText>
          <CountUp x={g.x + 96} y={326} textAnchor="end" fill={g.color} fontSize="24" fontWeight="900" to={g.turns} prefix="~" delay={g.d + 0.7} />
          <FadeText x={g.x + 110} y={324} fill={INK.body} fontSize="13" delay={g.d + 0.8}>
            {en ? "turns in a game" : "turnos en una partida"}
          </FadeText>
        </g>
      ))}
      <FadeText x="400" y="386" textAnchor="middle" fill={INK.text} fontSize="15" fontWeight="700" delay={2}>
        {en ? "Legal Go positions: ~10¹⁷⁰" : "Posiciones legales en Go: ~10¹⁷⁰"}
      </FadeText>
      <FadeText x="400" y="412" textAnchor="middle" fill={INK.muted} fontSize="13.5" delay={2.2}>
        {en ? "Atoms in the observable universe: ~10⁸⁰" : "Átomos en el universo observable: ~10⁸⁰"}
      </FadeText>
      <FadeText x="400" y="452" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.6}>
        {en ? "The brute force that worked in chess was not enough here" : "La fuerza bruta que sirvió en ajedrez aquí no alcanzaba"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Two networks guide a search tree ───────────── */

function HowSlide() {
  const { en, tone } = useDeck();
  const parts = [
    { icon: Lightbulb, title: en ? "Policy network" : "Red de políticas", lines: en ? ["Which moves are", "worth looking at?"] : ["¿Qué jugadas vale", "la pena mirar?"], color: GOLD },
    { icon: GitBranch, title: en ? "Tree search" : "Búsqueda en árbol", lines: en ? ["Explores only the", "promising branches"] : ["Explora solo las", "ramas prometedoras"], color: tone(64) },
    { icon: Scale, title: en ? "Value network" : "Red de valor", lines: en ? ["Who is winning", "in this position?"] : ["¿Quién va ganando", "en esta posición?"], color: BLUE },
  ];
  const root = { x: 400, y: 238 };
  const kids = [160, 280, 400, 520, 640];
  const good = [1, 3];
  const best = `M400,238 L520,300 L544,362`;
  return (
    <g>
      <SlideTitle>{en ? "Two Networks and a Tree" : "Dos Redes y un Árbol"}</SlideTitle>
      {parts.map((p, i) => {
        const x = 40 + i * 250;
        const d = 0.2 + i * 0.35;
        return (
          <g key={p.title}>
            <Card x={x} y={76} w={220} h={116} r={14} delay={d} stroke={p.color} />
            <IconBadge icon={p.icon} x={x + 32} y={108} size={32} color={p.color} delay={d + 0.1} ripple={false} />
            <FadeText x={x + 60} y="113" fill={p.color} fontSize="14" fontWeight="800" delay={d + 0.15}>
              {p.title}
            </FadeText>
            {p.lines.map((l, k) => (
              <FadeText key={l} x={x + 20} y={148 + k * 20} fill={INK.body} fontSize="13" delay={d + 0.25 + k * 0.05}>
                {l}
              </FadeText>
            ))}
          </g>
        );
      })}
      {kids.map((kx, i) => {
        const on = good.includes(i);
        const c = on ? tone(58) : INK.stroke;
        const d = 1.3 + i * 0.08;
        return (
          <g key={kx}>
            <DrawPath d={`M${root.x},${root.y} L${kx},300`} stroke={c} strokeWidth={on ? 2.2 : 1.4} strokeDasharray={on ? undefined : "4 5"} delay={d} duration={0.5} />
            {on &&
              [-24, 24].map((o) => (
                <g key={o}>
                  <DrawPath d={`M${kx},300 L${kx + o},362`} stroke={c} strokeWidth="1.8" delay={d + 0.5} duration={0.4} />
                  <Reveal delay={d + 0.8} from="scale">
                    <circle cx={kx + o} cy={362} r="8" fill={tone(20)} stroke={c} strokeWidth="1.5" />
                  </Reveal>
                </g>
              ))}
            <Reveal delay={d + 0.3} from="scale">
              <circle cx={kx} cy={300} r="11" fill={on ? tone(24) : INK.panel} stroke={c} strokeWidth="1.8" />
            </Reveal>
            {!on && (
              <FadeText x={kx} y="330" textAnchor="middle" fill={INK.dim} fontSize="11.5" delay={d + 0.6}>
                {en ? "skipped" : "descartada"}
              </FadeText>
            )}
          </g>
        );
      })}
      <Reveal delay={1.2} from="scale">
        <circle cx={root.x} cy={root.y} r="13" fill={tone(30)} stroke={tone(66)} strokeWidth="2" />
      </Reveal>
      <DrawPath d={best} stroke={GOLD} strokeWidth="3.5" delay={2.6} duration={0.9} />
      <FlowDots path={best} count={2} dur={1.8} color={GOLD} delay={3.4} />
      <FadeText x="400" y="418" textAnchor="middle" fill={INK.body} fontSize="13.5" delay={2.8}>
        {en ? "First it learned from 30M human positions; then it played against itself" : "Primero aprendió de 30M de posiciones humanas; luego jugó contra sí mismo"}
      </FadeText>
      <FadeText x="400" y="452" textAnchor="middle" fill={tone(68)} fontSize="13.5" fontWeight="700" delay={3.1}>
        {en ? "Deep Blue followed hand-written rules. AlphaGo learned what to look at." : "Deep Blue seguía reglas escritas a mano. AlphaGo aprendió qué mirar."}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. The match, game by game ───────────── */

function MatchSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const games = [
    { day: "9", win: true },
    { day: "10", win: true },
    { day: "12", win: true },
    { day: "13", win: false },
    { day: "15", win: true },
  ];
  return (
    <g>
      <SlideTitle sub={en ? "Seoul, March 9–15, 2016" : "Seúl, 9 al 15 de marzo de 2016"}>AlphaGo vs. Lee Sedol</SlideTitle>
      <Robot x={170} y={148} s={1.4} color={c} delay={0.2} />
      <Person x={630} y={138} s={1.4} color="hsl(215,35%,34%)" hair="hsl(0,0%,10%)" delay={0.3} />
      <FadeText x="170" y="244" textAnchor="middle" fill={c} fontSize="15" fontWeight="800" delay={0.4}>
        AlphaGo
      </FadeText>
      <FadeText x="170" y="263" textAnchor="middle" fill={INK.muted} fontSize="12" delay={0.45}>
        DeepMind (Google)
      </FadeText>
      <FadeText x="630" y="244" textAnchor="middle" fill={BLUE} fontSize="15" fontWeight="800" delay={0.5}>
        Lee Sedol
      </FadeText>
      <FadeText x="630" y="263" textAnchor="middle" fill={INK.muted} fontSize="12" delay={0.55}>
        {en ? "18 world titles" : "18 títulos mundiales"}
      </FadeText>
      <CountUp x={340} y={196} textAnchor="middle" fill={c} fontSize="64" fontWeight="900" to={4} delay={0.8} duration={2.4} />
      <FadeText x="400" y="190" textAnchor="middle" fill={INK.dim} fontSize="44" fontWeight="700" delay={0.6}>
        –
      </FadeText>
      <CountUp x={460} y={196} textAnchor="middle" fill={BLUE} fontSize="64" fontWeight="900" to={1} delay={2} duration={0.8} />
      {games.map((g, i) => {
        const x = 60 + i * 138;
        const d = 0.8 + i * 0.45;
        const color = g.win ? c : BLUE;
        return (
          <g key={g.day}>
            <Card x={x} y={286} w={128} h={78} r={12} delay={d} stroke={color} fill={g.win ? tone(9) : "hsl(215,40%,10%)"} />
            <FadeText x={x + 64} y={307} textAnchor="middle" fill={INK.muted} fontSize="11.5" delay={d + 0.1}>
              {en ? `Game ${i + 1}` : `Partida ${i + 1}`}
            </FadeText>
            <FadeText x={x + 64} y={352} textAnchor="middle" fill={INK.dim} fontSize="11.5" delay={d + 0.3}>
              {en ? `March ${g.day}` : `${g.day} de marzo`}
            </FadeText>
            <FadeText x={x + 64} y={331} textAnchor="middle" fill={color} fontSize="15" fontWeight="800" delay={d + 0.2}>
              {g.win ? "AlphaGo" : "Lee Sedol"}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="406" textAnchor="middle" fill={INK.body} fontSize="13.5" delay={3.2}>
        {en ? "Five months earlier it had beaten Fan Hui, European champion, 5–0" : "Cinco meses antes ya había vencido 5–0 a Fan Hui, campeón de Europa"}
      </FadeText>
      <FadeText x="400" y="444" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={3.5}>
        {en ? "Many experts thought this was still a decade away" : "Muchos expertos creían que faltaba una década"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Move 37 ───────────── */

function Move37Slide() {
  const { en, tone, reduced } = useDeck();
  const size = 320;
  const step = size / 20;
  const mx = 50 + 15 * step;
  const my = 84 + 10 * step;
  return (
    <g>
      <SlideTitle>{en ? "Move 37" : "La Jugada 37"}</SlideTitle>
      <GoBoard
        x={50}
        y={84}
        size={size}
        n={19}
        delay={0.1}
        stones={[
          [16, 4, "b"], [4, 4, "w"], [4, 16, "b"], [16, 16, "w"], [3, 6, "b"], [6, 3, "w"], [14, 17, "b"], [17, 14, "w"],
          [17, 10, "w"], [17, 6, "b"], [10, 4, "b"], [5, 10, "w"], [10, 16, "b"], [6, 17, "w"], [13, 15, "w"], [12, 17, "b"],
        ]}
      />
      {/* The stone falls onto the fifth line and rings spread from it */}
      <m.circle
        cx={mx}
        cy={my}
        r={step * 0.5}
        fill={BLACK_STONE}
        stroke={GOLD}
        strokeWidth="2.5"
        initial={{ opacity: 0, y: -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 1.9 }}
      />
      {!reduced &&
        [0, 1].map((k) => (
          <m.circle
            key={k}
            cx={mx}
            cy={my}
            r="10"
            fill="none"
            stroke={GOLD}
            strokeWidth="2"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0.9, 0], scale: [1, 3.6] }}
            transition={{ duration: 2.4, delay: 2.3 + k * 1.2, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      <FadeText x="210" y="424" textAnchor="middle" fill={INK.dim} fontSize="11.5" delay={0.6}>
        {en ? "Schematic board, not the real position" : "Tablero esquemático, no la posición real"}
      </FadeText>
      <ConceptList
        x={424}
        y={112}
        dy={56}
        delay={1}
        stagger={0.45}
        fontSize={13.5}
        badge={32}
        items={[
          { icon: Target, text: en ? "Game 2: a stone on the fifth line" : "Partida 2: una piedra en la 5.ª línea", color: GOLD },
          { icon: Brain, text: en ? "A human would play it 1 in 10,000" : "Un humano la haría 1 vez de 10,000", color: BLUE },
          { icon: MessageCircleQuestion, text: en ? "Commentators thought: a mistake?" : "Los comentaristas: ¿es un error?", color: RED },
          { icon: Trophy, text: en ? "It turned out to be decisive" : "Resultó decisiva para ganar", color: GREEN },
          { icon: Sparkles, text: en ? "Game 4: Lee answered with move 78" : "Partida 4: Lee respondió con la 78", color: BLUE },
          { icon: Swords, text: en ? "Just as unlikely, and he won" : "Igual de improbable, y ganó", color: tone(62) },
        ]}
      />
      <FadeText x="400" y="462" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={4}>
        {en ? "It wasn't copying anyone: it found something humans had missed" : "No copiaba a nadie: encontró algo que los humanos no veían"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. AlphaGo Zero: learning without human games ───────────── */

function ZeroSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const forth = "M100,122 C130,70 290,70 320,122";
  const back = "M320,262 C290,312 130,312 100,262";
  return (
    <g>
      <SlideTitle>{en ? "AlphaGo Zero: No Human Teachers" : "AlphaGo Zero: Sin Maestros Humanos"}</SlideTitle>
      <DrawPath d={forth} stroke={tone(35)} strokeWidth="2" strokeDasharray="5 5" delay={0.6} />
      <DrawPath d={back} stroke={tone(35)} strokeWidth="2" strokeDasharray="5 5" delay={0.8} />
      <FlowDots path={forth} count={2} dur={2} color={c} delay={1.4} />
      <FlowDots path={back} count={2} dur={2} color={GOLD} delay={2.2} />
      <Robot x={90} y={180} s={1.05} color={c} delay={0.2} />
      <Robot x={330} y={180} s={1.05} color={GOLD} delay={0.35} />
      <GoBoard x={155} y={138} size={110} n={9} delay={0.4} stones={[[3, 3, "b"], [7, 3, "w"], [7, 7, "b"], [3, 7, "w"], [5, 5, "b"], [5, 3, "w"], [6, 6, "w"], [4, 6, "b"], [2, 5, "w"]]} />
      <CountUp x={210} y={344} textAnchor="middle" fill={c} fontSize="26" fontWeight="900" to={4.9} decimals={1} suffix={en ? " million" : " millones"} delay={0.8} duration={2} />
      <FadeText x="210" y="368" textAnchor="middle" fill={INK.muted} fontSize="13" delay={1}>
        {en ? "of games against itself" : "de partidas contra sí mismo"}
      </FadeText>
      {[
        { y: 78, name: "AlphaGo (2016)", from: en ? "humans and itself" : "humanos y de sí mismo", color: BLUE },
        { y: 158, name: "AlphaGo Zero (2017)", from: en ? "itself, from scratch" : "sí mismo, desde cero", color: c },
      ].map((r, i) => (
        <Card key={r.name} x={430} y={r.y} w={330} h={66} r={12} delay={0.8 + i * 0.4} stroke={r.color}>
          <text x="450" y={r.y + 27} fill={r.color} fontSize="14.5" fontWeight="800">
            {r.name}
          </text>
          <text x="450" y={r.y + 49} fill={INK.body} fontSize="13">
            {(en ? "Learns from: " : "Aprende de: ") + r.from}
          </text>
        </Card>
      ))}
      <Card x={430} y={242} w={330} h={132} r={14} delay={1.8} stroke={GOLD} fill="hsl(45,40%,8%)" glow>
        <text x="595" y="268" textAnchor="middle" fill={INK.body} fontSize="13">
          {en ? "After 3 days of training" : "Tras 3 días de entrenamiento"}
        </text>
        <text x="595" y="352" textAnchor="middle" fill={INK.muted} fontSize="12.5">
          {en ? "Zero vs. the version that beat Lee" : "Zero contra la versión que venció a Lee"}
        </text>
      </Card>
      <CountUp x={595} y={322} textAnchor="middle" fill={GOLD} fontSize="42" fontWeight="900" to={100} suffix=" – 0" delay={2.2} duration={2.2} />
      <FadeText x="400" y="424" textAnchor="middle" fill={INK.body} fontSize="14" delay={3}>
        {en ? "Human knowledge wasn't helping it: it was limiting it" : "El conocimiento humano no lo ayudaba: lo limitaba"}
      </FadeText>
      <FadeText x="400" y="454" textAnchor="middle" fill={tone(68)} fontSize="13.5" fontWeight="700" delay={3.3}>
        {en ? "This is reinforcement learning: you'll see it in phase 1" : "Esto es aprendizaje por refuerzo: lo verás en la fase 1"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. Legacy ───────────── */

function LegacySlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle sub={en ? "From a board to science" : "De un tablero a la ciencia"}>{en ? "What Came Next" : "Lo Que Vino Después"}</SlideTitle>
      <Timeline
        x={110}
        y={120}
        dy={68}
        delay={0.2}
        stagger={0.4}
        items={[
          { year: "2017", icon: Crown, title: en ? "Beats Ke Jie 3–0" : "Vence 3–0 a Ke Jie", desc: en ? "The world number one. AlphaGo then retired from competition" : "El número uno del mundo. Después, AlphaGo se retiró", color: GOLD },
          { year: "2017", icon: Grid3x3, title: "AlphaZero", desc: en ? "One method learns Go, chess and shogi from scratch" : "Un mismo método aprende Go, ajedrez y shogi desde cero", color: tone(62) },
          { year: "2019", icon: RefreshCw, title: "MuZero", desc: en ? "It learns without even being told the rules" : "Aprende sin que le den ni siquiera las reglas", color: BLUE },
          { year: "2020", icon: FlaskConical, title: "AlphaFold 2", desc: en ? "It predicts the 3D shape of proteins" : "Predice la forma en 3D de las proteínas", color: GREEN },
          { year: "2024", icon: Trophy, title: en ? "Nobel Prize in Chemistry" : "Premio Nobel de Química", desc: en ? "Hassabis and Jumper for AlphaFold (shared with David Baker)" : "Hassabis y Jumper por AlphaFold (compartido con David Baker)", color: GOLD },
        ]}
      />
      <FadeText x="400" y="462" textAnchor="middle" fill={tone(68)} fontSize="14" fontWeight="700" delay={2.8}>
        {en ? "Games were the training ground, not the destination" : "Los juegos eran el campo de pruebas, no el destino"}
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
          { icon: Grid3x3, text: en ? "Go has too many positions for brute force" : "El Go tiene demasiadas posiciones para la fuerza bruta", color: tone(62) },
          { icon: Brain, text: en ? "Two neural networks guide the search" : "Dos redes neuronales guían la búsqueda", color: BLUE },
          { icon: Trophy, text: en ? "March 2016: 4–1 against Lee Sedol" : "Marzo de 2016: 4–1 contra Lee Sedol", color: GOLD },
          { icon: Sparkles, text: en ? "Move 37: a move almost no human would make" : "Jugada 37: una que casi ningún humano haría", color: RED },
          { icon: RefreshCw, text: en ? "AlphaGo Zero learned with no human games" : "AlphaGo Zero aprendió sin partidas humanas", color: GREEN },
          { icon: FlaskConical, text: en ? "The same ideas led to AlphaFold and a Nobel" : "La misma línea llevó a AlphaFold y a un Nobel", color: BLUE },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
