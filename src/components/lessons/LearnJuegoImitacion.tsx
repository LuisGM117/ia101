import { m } from "./kit/motion";
import {
  BarChart3,
  Brain,
  EyeOff,
  FileText,
  Fish,
  Lightbulb,
  MessageSquare,
  MessagesSquare,
  Timer,
  Trophy,
  Bot,
  VenetianMask,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  ChatBubble,
  DrawLine,
  DrawPath,
  FadeText,
  FlowDots,
  GrowBar,
  IconBadge,
  IconCardGrid,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  Robot,
  SPRING,
  SlideTitle,
  Timeline,
  Typewriter,
  useDeck,
} from "./kit";

const HUMAN = "hsl(150,55%,45%)";
const MACHINE = "hsl(270,60%,62%)";

export function LearnJuegoImitacion() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "The Imitation Game" : "El Juego de la Imitación"}
      subtitle={
        en
          ? 'The origin of the question "Can machines think?"'
          : 'El origen de la pregunta "¿pueden las máquinas pensar?"'
      }
      hue={205}
      sat={80}
      slides={[
        TuringSlide,
        ActorsSlide,
        RulesSlide,
        VerdictSlide,
        MilestonesSlide,
        CriticismSlide,
        TodaySlide,
      ]}
    />
  );
}

/* ───────────── 0. Alan Turing turns a vague question into an experiment ───────────── */

function TuringSlide() {
  const { en, tone, reduced } = useDeck();
  const doubts = en
    ? [
        { t: "what is thinking?", x: 122, y: 158 },
        { t: "consciousness?", x: 290, y: 170 },
        { t: "a mind?", x: 108, y: 262 },
        { t: "feelings?", x: 300, y: 270 },
      ]
    : [
        { t: "¿qué es pensar?", x: 122, y: 158 },
        { t: "¿conciencia?", x: 290, y: 170 },
        { t: "¿mente?", x: 108, y: 262 },
        { t: "¿sentir?", x: 300, y: 270 },
      ];
  return (
    <g>
      <SlideTitle sub='"Computing Machinery and Intelligence"'>Alan Turing, 1950</SlideTitle>

      {/* Left: the philosophical question, surrounded by undefinable words */}
      <Card x={40} y={94} w={330} h={240} delay={0.1} stroke={INK.stroke}>
        <text x="205" y="118" textAnchor="middle" fill={INK.muted} fontSize="12" fontWeight="800" letterSpacing="1.5">
          {en ? "PHILOSOPHICAL QUESTION" : "PREGUNTA FILOSÓFICA"}
        </text>
      </Card>
      {doubts.map((d, i) => (
        <m.g
          key={d.t}
          initial={{ opacity: 0 }}
          animate={{ opacity: reduced ? 0.8 : [0, 0.9, 0] }}
          transition={reduced ? { delay: 0.6 + i * 0.2 } : { opacity: { duration: 3.2, repeat: Infinity, delay: 0.6 + i * 0.8, ease: "easeInOut" } }}
        >
          <m.g
            animate={reduced ? undefined : { y: [4, -10] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: 0.6 + i * 0.8, ease: "linear" }}
          >
            <text x={d.x} y={d.y} textAnchor="middle" fill={INK.muted} fontSize="11.5" fontStyle="italic">
              {d.t}
            </text>
          </m.g>
        </m.g>
      ))}
      <m.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ duration: 2.6, times: [0, 0.12, 0.85, 1], delay: 0.3 }}>
        <text x="205" y="211" textAnchor="middle" fill={INK.text} fontSize="15" fontWeight="800">
          {en ? '"Can machines think?"' : '"¿Pueden las máquinas pensar?"'}
        </text>
      </m.g>
      <DrawLine x1={en ? 104 : 72} y1={206} x2={en ? 306 : 338} y2={206} stroke={INK.bad} strokeWidth="2.5" delay={2.5} duration={0.5} />
      <FadeText x="205" y="322" textAnchor="middle" fill={INK.bad} fontSize="11.5" fontWeight="600" delay={2.8}>
        {en ? "✕ No clear definition: can't be measured" : "✕ Sin definición clara: no se puede medir"}
      </FadeText>

      {/* Middle: Turing's paper carries the idea across */}
      <FlowDots path="M372,209 L428,209" count={2} dur={1.2} r={3} color={tone(75)} delay={1.3} />
      <IconBadge icon={FileText} x={400} y={209} size={38} delay={1.1} />
      <FadeText x="400" y="248" textAnchor="middle" fill={tone(70)} fontSize="10.5" fontWeight="700" delay={1.3}>
        Turing
      </FadeText>

      {/* Right: a concrete, repeatable test */}
      <Card x={430} y={94} w={330} h={240} delay={1.5} stroke={tone(50)} fill={tone(7)} glow>
        <text x="595" y="118" textAnchor="middle" fill={tone(75)} fontSize="12" fontWeight="800" letterSpacing="1.5">
          {en ? "EXPERIMENT" : "EXPERIMENTO"}
        </text>
      </Card>
      <Reveal from="fade" delay={1.7}>
        <rect x="452" y="132" width="286" height="112" rx="10" fill={INK.bg} stroke={INK.stroke} />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={466 + k * 10} cy={142} r="2.8" fill={INK.stroke} />
        ))}
      </Reveal>
      <MiniBubble x={464} y={152} text={en ? "What did you do yesterday?" : "¿Qué hiciste ayer?"} color="hsl(205,60%,32%)" delay={2} />
      <MiniBubble x={726} y={184} align="end" text={en ? "Went to the movies with friends" : "Fui al cine con amigos"} color="hsl(270,35%,32%)" delay={2.6} />
      <TypingDots x={464} y={216} color="hsl(205,60%,32%)" delay={3.2} />

      <FadeText x="595" y="264" textAnchor="middle" fill={tone(78)} fontSize="12" fontWeight="700" delay={3}>
        {en ? "Human or machine?" : "¿Humano o máquina?"}
      </FadeText>
      <Reveal from="up" delay={3.1}>
        {[
          { cx: 545, t: en ? "Human" : "Humano", c: HUMAN },
          { cx: 645, t: en ? "Machine" : "Máquina", c: MACHINE },
        ].map((chip) => (
          <g key={chip.cx}>
            <rect x={chip.cx - 43} y="274" width="86" height="24" rx="12" fill={INK.panelHi} stroke={chip.c} strokeOpacity="0.6" />
            <text x={chip.cx} y="290" textAnchor="middle" fill={chip.c} fontSize="11.5" fontWeight="700">
              {chip.t}
            </text>
          </g>
        ))}
      </Reveal>
      {!reduced && (
        <m.rect
          y="271"
          width="92"
          height="30"
          rx="15"
          fill="none"
          stroke={tone(80)}
          strokeWidth="2"
          initial={{ x: 499, opacity: 0 }}
          animate={{ x: [499, 499, 599, 599, 499], opacity: 1 }}
          transition={{ x: { duration: 3, times: [0, 0.4, 0.5, 0.9, 1], repeat: Infinity, delay: 3.6 }, opacity: { delay: 3.6 } }}
        />
      )}
      <FadeText x="595" y="322" textAnchor="middle" fill={INK.good} fontSize="11.5" fontWeight="600" delay={3.4}>
        {en ? "✓ Observable: measurable and repeatable" : "✓ Observable: se puede medir y repetir"}
      </FadeText>

      {/* The reformulated question */}
      <FadeText x="400" y="366" textAnchor="middle" fill={INK.muted} fontSize="13" delay={3.6}>
        {en ? "Turing swapped it for a question that can be tested:" : "Turing la cambió por una pregunta que se puede comprobar:"}
      </FadeText>
      <Card x={80} y={378} w={640} h={46} r={23} delay={3.8} stroke={tone(55)} fill={tone(10)} glow>
        <Typewriter
          x="400"
          y="407"
          textAnchor="middle"
          fill={tone(85)}
          fontSize="15"
          fontWeight="700"
          delay={4}
          text={en ? '"Can a machine imitate a human in conversation?"' : '"¿Puede una máquina imitar a un humano conversando?"'}
        />
      </Card>
      <FadeText x="400" y="464" textAnchor="middle" fill={tone(66)} fontSize="14" fontWeight="600" delay={5.6}>
        {en ? "This became known as the Turing Test" : "Esto se conoció como el Test de Turing"}
      </FadeText>
    </g>
  );
}

/** Small chat bubble sized to its text. `x` is the left edge, or the right edge when `align` is "end". */
function MiniBubble({
  x,
  y,
  text,
  color,
  delay,
  align = "start",
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  delay: number;
  align?: "start" | "end";
}) {
  const w = text.length * 6.9 + 22;
  const left = align === "end" ? x - w : x;
  return (
    <m.g
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...SPRING, delay }}
      style={{ transformOrigin: align === "end" ? "100% 100%" : "0% 100%" }}
    >
      <rect x={left} y={y} width={w} height={24} rx={11} fill={color} />
      <text x={left + w / 2} y={y + 16} textAnchor="middle" fill="hsl(0,0%,96%)" fontSize="11.5">
        {text}
      </text>
    </m.g>
  );
}

/** A bubble with bouncing dots: someone is typing. */
function TypingDots({ x, y, color, delay }: { x: number; y: number; color: string; delay: number }) {
  const { reduced } = useDeck();
  return (
    <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay }}>
      <rect x={x} y={y} width={46} height={20} rx={10} fill={color} />
      {[0, 1, 2].map((i) => (
        <m.circle
          key={i}
          cx={x + 13 + i * 10}
          cy={y + 10}
          r="2.6"
          fill="hsla(0,0%,100%,0.85)"
          animate={reduced ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: delay + i * 0.12 }}
        />
      ))}
    </m.g>
  );
}

/* ───────────── 1. The three actors: from parlor game to Turing's version ───────────── */

const SWAP = 3.2;

function ActorsSlide() {
  const { en, tone, reduced, ids } = useDeck();
  const seatTop = 132;
  return (
    <g>
      <SlideTitle sub={en ? "Turing started from a parlor game" : "Turing partió de un juego de salón"}>
        {en ? "The Three Actors" : "Los Tres Actores"}
      </SlideTitle>

      {/* Version switch: original game → Turing's version */}
      <Reveal from="fade" delay={0.1}>
        <rect x="225" y="93" width="350" height="28" rx="14" fill={INK.panel} stroke={INK.stroke} />
      </Reveal>
      <m.rect
        y="96"
        width="168"
        height="22"
        rx="11"
        fill={tone(22)}
        stroke={tone(60)}
        initial={{ x: 229, opacity: 0 }}
        animate={{ x: reduced ? 403 : [229, 229, 403], opacity: 1 }}
        transition={{ x: { duration: SWAP, times: [0, 0.88, 1], ease: "easeInOut" }, opacity: { delay: 0.2 } }}
      />
      <FadeText x="313" y="111" textAnchor="middle" fill={INK.body} fontSize="11.5" fontWeight="700" delay={0.2}>
        {en ? "Parlor game" : "Juego de salón"}
      </FadeText>
      <FadeText x="487" y="111" textAnchor="middle" fill={tone(82)} fontSize="11.5" fontWeight="700" delay={0.2}>
        {en ? "Turing's version" : "Versión de Turing"}
      </FadeText>

      {/* Walls with a message slot */}
      {[250, 540].map((wx) => (
        <Reveal key={wx} from="down" delay={0.3}>
          <rect x={wx} y={seatTop} width="10" height="82" rx="3" fill={INK.panelHi} stroke={INK.stroke} />
          <rect x={wx} y={seatTop + 98} width="10" height="82" rx="3" fill={INK.panelHi} stroke={INK.stroke} />
        </Reveal>
      ))}

      {/* Messages through the slots */}
      <FlowDots path={`M282,${seatTop + 90} L226,${seatTop + 90}`} count={1} dur={1.6} r={3.5} color={tone(75)} delay={1.2} />
      <FlowDots path={`M226,${seatTop + 90} L282,${seatTop + 90}`} count={1} dur={1.6} r={3.5} color={MACHINE} delay={2} />
      <FlowDots path={`M518,${seatTop + 90} L574,${seatTop + 90}`} count={1} dur={1.6} r={3.5} color={tone(75)} delay={1.4} />
      <FlowDots path={`M574,${seatTop + 90} L518,${seatTop + 90}`} count={1} dur={1.6} r={3.5} color={HUMAN} delay={2.2} />

      {/* Judge in the middle room */}
      <Card x={280} y={seatTop} w={240} h={180} delay={0.2} stroke={tone(50)} fill={tone(7)} glow />
      <Person x={400} y={seatTop + 40} s={0.8} color="hsl(215,30%,30%)" delay={0.4} />
      <Reveal from="up" delay={0.6}>
        <rect x="326" y={seatTop + 84} width="148" height="58" rx="7" fill={INK.bg} stroke={tone(45)} />
        {[0, 1].map((k) => {
          const px = 334 + k * 70;
          return (
            <g key={k}>
              <rect x={px} y={seatTop + 91} width="62" height="44" rx="4" fill={INK.panel} />
              <text x={px + 8} y={seatTop + 104} fill={tone(78)} fontSize="11" fontWeight="900">
                {k === 0 ? "X" : "Y"}
              </text>
              <Pulse scale={1.25} duration={1.6} delay={k * 0.4}>
                <text x={px + 50} y={seatTop + 105} textAnchor="middle" fill={INK.warn} fontSize="12" fontWeight="900">
                  ?
                </text>
              </Pulse>
              <GrowBar x={px + 8} y={seatTop + 113} w={42} h={4} r={2} fill={INK.stroke} delay={1.2 + k * 0.3} />
              <GrowBar x={px + 8} y={seatTop + 123} w={30} h={4} r={2} fill={INK.stroke} delay={1.5 + k * 0.3} />
            </g>
          );
        })}
      </Reveal>
      <FadeText x="400" y={seatTop + 164} textAnchor="middle" fill={tone(78)} fontSize="12" fontWeight="800" delay={0.7}>
        {en ? "C · JUDGE" : "C · JUEZ"}
      </FadeText>

      {/* Seat X: player A (a man in the parlor game, then a machine) */}
      <Seat x={40} top={seatTop} tag="X" color={MACHINE} delay={0.5} />
      <m.g initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: SWAP - 0.3, duration: 0.4 }}>
        <Person x={135} y={seatTop + 72} s={0.8} color="hsl(215,25%,42%)" delay={0.6} />
        <FadeText x="135" y={seatTop + 164} textAnchor="middle" fill={INK.body} fontSize="12" fontWeight="800" delay={0.8}>
          {en ? "A · Man" : "A · Hombre"}
        </FadeText>
      </m.g>
      {!reduced && (
        <m.circle
          cx={135}
          cy={seatTop + 84}
          r={30}
          fill="none"
          stroke={MACHINE}
          strokeWidth="2"
          filter={`url(#${ids.glow})`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.6, 2] }}
          transition={{ duration: 0.9, delay: SWAP - 0.1 }}
          style={{ transformOrigin: "50% 50%" }}
        />
      )}
      <Robot x={135} y={seatTop + 76} s={0.8} color={MACHINE} delay={SWAP} />
      <FadeText x="135" y={seatTop + 164} textAnchor="middle" fill={MACHINE} fontSize="12" fontWeight="800" delay={SWAP + 0.1}>
        {en ? "A · Machine" : "A · Máquina"}
      </FadeText>

      {/* Seat Y: player B, a human who helps the judge */}
      <Seat x={570} top={seatTop} tag="Y" color={HUMAN} delay={0.6} />
      <Person x={665} y={seatTop + 72} s={0.8} color={HUMAN} delay={0.7} />
      <m.g initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: SWAP - 0.3, duration: 0.4 }}>
        <FadeText x="665" y={seatTop + 164} textAnchor="middle" fill={HUMAN} fontSize="12" fontWeight="800" delay={0.9}>
          {en ? "B · Woman" : "B · Mujer"}
        </FadeText>
      </m.g>
      <FadeText x="665" y={seatTop + 164} textAnchor="middle" fill={HUMAN} fontSize="12" fontWeight="800" delay={SWAP + 0.1}>
        {en ? "B · Human" : "B · Humano"}
      </FadeText>

      {/* What each one wants (Turing's version) */}
      <IconCardGrid
        cols={3}
        x={40}
        y={328}
        w={230}
        h={100}
        gapX={15}
        fontSize={11.5}
        delay={SWAP + 0.4}
        items={[
          {
            icon: VenetianMask,
            title: en ? "Machine (A)" : "Máquina (A)",
            color: MACHINE,
            text: en ? "Imitates a human to fool the judge" : "Imita a un humano para engañar al juez",
          },
          {
            icon: MessagesSquare,
            title: en ? "Judge (C)" : "Juez (C)",
            color: tone(70),
            text: en ? "Asks in writing and decides who is the machine" : "Pregunta por escrito y decide quién es la máquina",
          },
          {
            icon: MessageSquare,
            title: en ? "Human (B)" : "Humano (B)",
            color: HUMAN,
            text: en ? "Tells the truth to help the judge" : "Dice la verdad para ayudar al juez",
          },
        ]}
      />
      <FadeText x="400" y="462" textAnchor="middle" fill={tone(66)} fontSize="14" fontWeight="600" delay={SWAP + 1.2}>
        {en ? 'The judge only sees "X" and "Y": who is who?' : "El juez solo ve «X» e «Y»: ¿quién es quién?"}
      </FadeText>
    </g>
  );
}

/** A player's booth with the anonymous tag the judge sees. */
function Seat({ x, top, tag, color, delay }: { x: number; top: number; tag: string; color: string; delay: number }) {
  return (
    <Card x={x} y={top} w={190} h={180} delay={delay} stroke={INK.stroke}>
      <rect x={x + 12} y={top + 12} width="30" height="22" rx="6" fill={INK.panelHi} stroke={color} strokeOpacity="0.7" />
      <text x={x + 27} y={top + 28} textAnchor="middle" fill={color} fontSize="12" fontWeight="900">
        {tag}
      </text>
    </Card>
  );
}

/* ───────────── 2. The rules: a wall and a text-only chat ───────────── */

function RulesSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "The Rules" : "Las Reglas"}</SlideTitle>

      {/* Wall with message slots */}
      <Reveal from="down" delay={0.1}>
        <rect
          x="388"
          y="74"
          width="24"
          height="320"
          rx="6"
          fill={INK.panelHi}
          stroke={INK.stroke}
        />
        <text
          x="400"
          y="234"
          textAnchor="middle"
          fill={INK.dim}
          fontSize="11"
          fontWeight="700"
          transform="rotate(-90,400,234)"
        >
          {en ? "SCREEN / WALL" : "PANTALLA / MURO"}
        </text>
      </Reveal>

      {/* Judge side */}
      <Person x={150} y={104} s={0.85} color="hsl(215,30%,30%)" delay={0.3} />
      <FadeText
        x="150"
        y="170"
        textAnchor="middle"
        fill={tone(75)}
        fontSize="13"
        fontWeight="700"
        delay={0.4}
      >
        {en ? "Judge" : "Juez"}
      </FadeText>

      {/* Hidden players side */}
      <Person x={600} y={104} s={0.75} color={HUMAN} delay={0.4} />
      <Robot x={690} y={108} s={0.75} color={MACHINE} delay={0.5} />
      <FadeText
        x="645"
        y="170"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.6}
      >
        {en ? "Hidden from the judge" : "Ocultos del juez"}
      </FadeText>

      {/* Conversation crossing the wall */}
      <ChatBubble
        x={70}
        y={190}
        w={240}
        side="left"
        color="hsl(205,60%,32%)"
        delay={0.8}
        text={
          en ? "What's your favorite color?" : "¿Cuál es tu color favorito?"
        }
      />
      <FlowDots
        path="M320,207 L480,207"
        count={1}
        dur={1.4}
        r={4}
        color={tone(75)}
        delay={1.6}
      />
      <ChatBubble
        x={740}
        y={238}
        w={200}
        side="right"
        color="hsl(150,40%,26%)"
        delay={1.8}
        text={en ? "Blue, like the sky" : "Azul, como el cielo"}
      />
      <FlowDots
        path="M530,255 L320,255"
        count={1}
        dur={1.4}
        r={4}
        color={HUMAN}
        delay={2.6}
      />
      <ChatBubble
        x={740}
        y={290}
        w={240}
        side="right"
        color="hsl(270,40%,30%)"
        delay={2.6}
        text={en ? "I also love blue! 💙" : "¡Yo también amo el azul! 💙"}
      />
      <FlowDots
        path="M500,307 L320,307"
        count={1}
        dur={1.4}
        r={4}
        color={MACHINE}
        delay={3.4}
      />
      <ChatBubble
        x={70}
        y={340}
        w={250}
        side="left"
        color="hsl(205,60%,26%)"
        delay={3.4}
        text={en ? "Which one is the machine...?" : "¿Cuál es la máquina...?"}
      />

      {/* Rules */}
      {[
        {
          x: 140,
          icon: MessageSquare,
          text: en ? "Text-only communication" : "Solo comunicación por texto",
        },
        {
          x: 400,
          icon: EyeOff,
          text: en ? "No voice, no appearance" : "Sin voz, sin apariencia",
        },
        {
          x: 660,
          icon: Timer,
          text: en
            ? "Limited time for questions"
            : "Tiempo limitado para preguntar",
        },
      ].map((r, i) => (
        <g key={r.x}>
          <IconBadge
            icon={r.icon}
            x={r.x}
            y={428}
            size={30}
            delay={4 + i * 0.2}
            ripple={false}
          />
          <FadeText
            x={r.x}
            y="468"
            textAnchor="middle"
            fill={INK.body}
            fontSize="13"
            delay={4.1 + i * 0.2}
          >
            {r.text}
          </FadeText>
        </g>
      ))}
    </g>
  );
}

/* ───────────── 3. Pass or fail ───────────── */

function VerdictSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How do we determine the result?"
            : "¿Cómo se determina el resultado?"
        }
      >
        {en ? "Pass or Fail?" : "¿Pasa o No Pasa?"}
      </SlideTitle>

      {/* Passes: the judge can't tell, 50/50 */}
      <Card
        x={60}
        y={98}
        w={320}
        h={264}
        r={16}
        delay={0.2}
        stroke={INK.good}
        fill="hsl(150,30%,6%)"
      >
        <text
          x="220"
          y="128"
          textAnchor="middle"
          fill={INK.good}
          fontSize="17"
          fontWeight="800"
        >
          ✓ {en ? "PASSES" : "PASA"}
        </text>
        <text
          x="220"
          y="226"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
          fontStyle="italic"
        >
          {en
            ? '"I can\'t tell which is the machine"'
            : '"No distingo cuál es la máquina"'}
        </text>
        <text
          x="220"
          y="349"
          textAnchor="middle"
          fill={INK.good}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "Machine shows intelligence"
            : "La máquina muestra inteligencia"}
        </text>
      </Card>
      <Person x={220} y={160} s={0.75} color="hsl(215,30%,30%)" delay={0.5} />
      <Person x={150} y={262} s={0.55} color={HUMAN} delay={0.9} />
      <Robot x={290} y={264} s={0.55} color={MACHINE} delay={1} />
      {[150, 290].map((x, i) => (
        <g key={x}>
          <rect
            x={x - 40}
            y="298"
            width="80"
            height="10"
            rx="5"
            fill={INK.panelHi}
          />
          <GrowBar
            x={x - 40}
            y={298}
            w={40}
            h={10}
            r={5}
            fill={i ? MACHINE : HUMAN}
            delay={1.3}
          />
          <FadeText
            x={x}
            y="323"
            textAnchor="middle"
            fill={INK.body}
            fontSize="13"
            fontWeight="700"
            delay={1.5}
          >
            50%
          </FadeText>
        </g>
      ))}

      {/* Fails: the machine is obvious */}
      <Card
        x={420}
        y={98}
        w={320}
        h={264}
        r={16}
        delay={0.6}
        stroke={INK.bad}
        fill="hsl(0,30%,6%)"
      >
        <text
          x="580"
          y="128"
          textAnchor="middle"
          fill={INK.bad}
          fontSize="17"
          fontWeight="800"
        >
          ✗ {en ? "FAILS" : "NO PASA"}
        </text>
        <text
          x="580"
          y="226"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
          fontStyle="italic"
        >
          {en
            ? '"That one is clearly the machine"'
            : '"Ese es claramente la máquina"'}
        </text>
        <text
          x="580"
          y="349"
          textAnchor="middle"
          fill={INK.bad}
          fontSize="13"
          fontWeight="700"
        >
          {en
            ? "Machine is easily detected"
            : "La máquina es fácilmente detectada"}
        </text>
      </Card>
      <Person x={580} y={160} s={0.75} color="hsl(215,30%,30%)" delay={0.9} />
      <Person x={510} y={262} s={0.55} color={HUMAN} delay={1.3} />
      <Robot x={650} y={264} s={0.55} color={MACHINE} delay={1.4} />
      <Reveal from="scale" spring delay={1.8}>
        <circle
          cx="510"
          cy="318"
          r="12"
          fill="hsl(150,40%,12%)"
          stroke={INK.good}
          strokeWidth="2"
        />
        <path
          d="M504,318 L509,323 L517,313"
          stroke={INK.good}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </Reveal>
      <Reveal from="scale" spring delay={2}>
        <circle
          cx="650"
          cy="318"
          r="12"
          fill="hsl(0,40%,12%)"
          stroke={INK.bad}
          strokeWidth="2"
        />
        <path
          d="M645,313 L655,323 M655,313 L645,323"
          stroke={INK.bad}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </Reveal>

      <Card
        x={190}
        y={386}
        w={420}
        h={42}
        r={21}
        delay={2.3}
        fill={tone(10)}
        stroke={tone(50)}
        glow
      >
        <text
          x="400"
          y="412"
          textAnchor="middle"
          fill={tone(82)}
          fontSize="14"
          fontWeight="700"
        >
          {en
            ? "The key: behavior, not consciousness"
            : "La clave: comportamiento, no conciencia"}
        </text>
      </Card>
      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={2.8}
      >
        {en
          ? "Turing focused on observable behavior, not inner experience"
          : "Turing se enfocó en el comportamiento observable, no la experiencia interna"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Historical milestones ───────────── */

function MilestonesSlide() {
  const { en } = useDeck();
  return (
    <g>
      <SlideTitle>
        {en ? "Historical Milestones" : "Hitos Históricos"}
      </SlideTitle>
      <Timeline
        x={110}
        y={98}
        dy={68}
        items={[
          {
            year: "1950",
            icon: FileText,
            color: "hsl(205,70%,55%)",
            title: en
              ? "Turing publishes his paper"
              : "Turing publica su paper",
            desc: '"Computing Machinery and Intelligence"',
          },
          {
            year: "1966",
            icon: MessagesSquare,
            color: "hsl(150,55%,48%)",
            title: en ? "ELIZA is created" : "Se crea ELIZA",
            desc: en
              ? "First chatbot — fooled some humans"
              : "Primer chatbot — engañó a algunos humanos",
          },
          {
            year: "1990",
            icon: Trophy,
            color: "hsl(40,85%,55%)",
            title: en ? "Loebner Prize begins" : "Comienza el Premio Loebner",
            desc: en
              ? "Annual Turing Test competition"
              : "Competencia anual del Test de Turing",
          },
          {
            year: "2011",
            icon: Brain,
            color: "hsl(270,55%,62%)",
            title: en ? "Watson wins Jeopardy!" : "Watson gana en Jeopardy!",
            desc: en
              ? "IBM's system beats human champions"
              : "El sistema de IBM vence a campeones humanos",
          },
          {
            year: "2014",
            icon: Bot,
            color: "hsl(0,60%,58%)",
            title: en ? 'Eugene Goostman "passes"' : 'Eugene Goostman "pasa"',
            desc: en
              ? "Controversial: posed as a 13-year-old"
              : "Controvertido: se hizo pasar por un niño de 13",
          },
          {
            year: "2022+",
            icon: Zap,
            color: "hsl(205,85%,60%)",
            title: en
              ? "ChatGPT reignites the debate"
              : "ChatGPT reaviva el debate",
            desc: en
              ? "LLMs blur the line dramatically"
              : "Los LLMs difuminan la línea drásticamente",
          },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. Criticisms ───────────── */

function CriticismSlide() {
  const { en } = useDeck();
  const items = en
    ? [
        {
          icon: Brain,
          title: "Chinese Room (Searle, 1980)",
          desc: "Following rules ≠ understanding",
          detail:
            "A person following Chinese translation rules doesn't understand Chinese",
          color: "hsl(0,60%,58%)",
        },
        {
          icon: VenetianMask,
          title: "It tests deception, not intelligence",
          desc: "Fooling a judge isn't the same as thinking",
          detail: "ELIZA fooled people with simple pattern matching",
          color: "hsl(40,85%,58%)",
        },
        {
          icon: Fish,
          title: "Non-human intelligence is excluded",
          desc: "Animals and alien minds would fail",
          detail: "A dolphin is intelligent but can't chat in English",
          color: "hsl(270,55%,64%)",
        },
        {
          icon: BarChart3,
          title: "Too subjective",
          desc: "Results depend on the judge's skill",
          detail: "An expert and a novice will reach different conclusions",
          color: "hsl(205,70%,58%)",
        },
      ]
    : [
        {
          icon: Brain,
          title: "Habitación China (Searle, 1980)",
          desc: "Seguir reglas ≠ comprender",
          detail:
            "Una persona siguiendo reglas de traducción al chino no entiende chino",
          color: "hsl(0,60%,58%)",
        },
        {
          icon: VenetianMask,
          title: "Evalúa el engaño, no la inteligencia",
          desc: "Engañar a un juez no es lo mismo que pensar",
          detail:
            "ELIZA engañó a personas con simple reconocimiento de patrones",
          color: "hsl(40,85%,58%)",
        },
        {
          icon: Fish,
          title: "Excluye inteligencia no humana",
          desc: "Animales y mentes alienígenas fallarían",
          detail: "Un delfín es inteligente pero no puede chatear en inglés",
          color: "hsl(270,55%,64%)",
        },
        {
          icon: BarChart3,
          title: "Demasiado subjetivo",
          desc: "Los resultados dependen de la habilidad del juez",
          detail: "Un experto y un novato llegarán a conclusiones distintas",
          color: "hsl(205,70%,58%)",
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Is the Turing Test really a good measure?"
            : "¿Es realmente el Test de Turing una buena medida?"
        }
      >
        {en ? "Criticisms of the Test" : "Críticas al Test"}
      </SlideTitle>
      {items.map((item, i) => {
        const y = 98 + i * 92;
        const d = 0.3 + i * 0.3;
        return (
          <g key={i}>
            <Card
              x={70}
              y={y}
              w={660}
              h={80}
              r={14}
              delay={d}
              stroke={item.color}
              fill={INK.panel}
            >
              <text
                x="160"
                y={y + 28}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {item.title}
              </text>
              <text x="160" y={y + 49} fill={INK.body} fontSize="13">
                {item.desc}
              </text>
              <text
                x="160"
                y={y + 68}
                fill={INK.muted}
                fontSize="12"
                fontStyle="italic"
              >
                {item.detail}
              </text>
            </Card>
            <IconBadge
              icon={item.icon}
              x={114}
              y={y + 40}
              size={46}
              color={item.color}
              delay={d + 0.2}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 6. Today: beyond the Turing Test ───────────── */

function TodaySlide() {
  const { en, tone } = useDeck();
  const old = en
    ? ["✦ Subjective evaluation", "✦ Text-only", "✦ Binary pass/fail"]
    : ["✦ Evaluación subjetiva", "✦ Solo texto", "✦ Pasa / no pasa binario"];
  const modern = en
    ? ["✦ MMLU, ARC, HellaSwag", "✦ Multimodal tasks", "✦ Quantitative scoring"]
    : [
        "✦ MMLU, ARC, HellaSwag",
        "✦ Tareas multimodales",
        "✦ Puntuación cuantitativa",
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "New benchmarks for measuring AI"
            : "Nuevos referentes para medir la IA"
        }
      >
        {en
          ? "Today: Beyond the Turing Test"
          : "Hoy: Más Allá del Test de Turing"}
      </SlideTitle>

      <Card
        x={60}
        y={96}
        w={300}
        h={142}
        r={14}
        delay={0.2}
        stroke={INK.stroke}
      >
        <text
          x="210"
          y="124"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "TURING TEST (1950)" : "TEST DE TURING (1950)"}
        </text>
        <text x="210" y="150" textAnchor="middle" fill={INK.body} fontSize="13">
          {en ? "Can it fool a human?" : "¿Puede engañar a un humano?"}
        </text>
        {old.map((t, i) => (
          <text
            key={t}
            x="210"
            y={176 + i * 20}
            textAnchor="middle"
            fill={INK.dim}
            fontSize="12.5"
          >
            {t}
          </text>
        ))}
      </Card>

      <DrawLine
        x1={372}
        y1={167}
        x2={424}
        y2={167}
        stroke={tone(60)}
        strokeWidth="3"
        delay={0.7}
        duration={0.5}
      />
      <DrawPath
        d="M416,158 L428,167 L416,176"
        stroke={tone(65)}
        strokeWidth="3"
        delay={1}
        duration={0.3}
      />
      <FlowDots
        path="M370,167 L428,167"
        count={2}
        dur={1}
        r={3}
        color={tone(80)}
        delay={1.2}
      />

      <Card
        x={440}
        y={96}
        w={300}
        h={142}
        r={14}
        delay={0.8}
        stroke={tone(50)}
        fill={tone(8)}
        glow
      >
        <text
          x="590"
          y="124"
          textAnchor="middle"
          fill={tone(72)}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "MODERN BENCHMARKS" : "BENCHMARKS MODERNOS"}
        </text>
        <text x="590" y="150" textAnchor="middle" fill={INK.body} fontSize="13">
          {en ? "Can it reason and solve?" : "¿Puede razonar y resolver?"}
        </text>
        {modern.map((t, i) => (
          <text
            key={t}
            x="590"
            y={176 + i * 20}
            textAnchor="middle"
            fill={tone(70)}
            fontSize="12.5"
          >
            {t}
          </text>
        ))}
      </Card>

      <Card
        x={60}
        y={250}
        w={680}
        h={82}
        r={14}
        delay={1.4}
        stroke="hsl(40,70%,45%)"
        fill="hsl(40,40%,7%)"
      >
        <text
          x="138"
          y="274"
          fill="hsl(40,85%,68%)"
          fontSize="14"
          fontWeight="700"
        >
          {en ? "The Turing Test's legacy:" : "El legado del Test de Turing:"}
        </text>
        <text x="138" y="296" fill={INK.body} fontSize="13">
          {en
            ? "It defined the philosophical framework for AI —"
            : "Definió el marco filosófico de la IA —"}
        </text>
        <text x="138" y="316" fill={INK.body} fontSize="13">
          {en
            ? "even if the test itself is outdated"
            : "aunque el test en sí esté superado"}
        </text>
      </Card>
      <IconBadge
        icon={Lightbulb}
        x={100}
        y={291}
        size={38}
        color="hsl(40,90%,60%)"
        delay={1.6}
      />

      {(en
        ? [
            { x: 160, name: "GPT-4.5", label: "Taken for human: 73%" },
            { x: 400, name: "Claude", label: "Nuanced answers" },
            { x: 640, name: "Gemini", label: "Multimodal" },
          ]
        : [
            { x: 160, name: "GPT-4.5", label: "Pasó por humano: 73%" },
            { x: 400, name: "Claude", label: "Respuestas matizadas" },
            { x: 640, name: "Gemini", label: "Multimodal" },
          ]
      ).map((mdl, i) => (
        <Reveal key={mdl.name} from="up" spring delay={2 + i * 0.2}>
          <rect
            x={mdl.x - 105}
            y="346"
            width="210"
            height="72"
            rx="12"
            fill={INK.panel}
            stroke={tone(35)}
          />
          <Robot x={mdl.x - 82} y={374} s={0.42} delay={2.1 + i * 0.2} />
          <text
            x={mdl.x + 20}
            y="376"
            textAnchor="middle"
            fill={INK.text}
            fontSize="14"
            fontWeight="700"
          >
            {mdl.name}
          </text>
          <text
            x={mdl.x + 20}
            y="396"
            textAnchor="middle"
            fill={INK.muted}
            fontSize="11.5"
          >
            {mdl.label}
          </text>
        </Reveal>
      ))}

      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={tone(68)}
        fontSize="14"
        fontWeight="700"
        delay={2.8}
      >
        {en
          ? "Some LLMs already pass a three-way Turing test — the bar has moved"
          : "Algunos LLMs ya pasan un test de Turing a tres bandas: la vara ha subido"}
      </FadeText>
      <FadeText
        x="400"
        y="482"
        textAnchor="middle"
        fill={INK.dim}
        fontSize="11.5"
        delay={3}
      >
        {en
          ? "GPT-4.5 acting as a persona · Jones and Bergen, 2025 (preprint)"
          : "GPT-4.5 interpretando a un personaje · Jones y Bergen, 2025 (preprint)"}
      </FadeText>
    </g>
  );
}
