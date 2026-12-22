import { m } from "./kit/motion";
import {
  BookOpen,
  Bot,
  Brain,
  Dumbbell,
  FlaskConical,
  HelpCircle,
  Lock,
  MessagesSquare,
  Monitor,
  RefreshCw,
  Scale,
  Search,
  Swords,
  Target,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  ChatBubble,
  CompleteCTA,
  ConceptList,
  DrawLine,
  DrawPath,
  FadeText,
  FlowDots,
  FlowGlyphs,
  IconBadge,
  INK,
  LessonDeck,
  Person,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GOLD = "hsl(40,85%,58%)";
const GREEN = "hsl(150,55%,50%)";
const RED = "hsl(0,60%,58%)";
const BLUE = "hsl(205,70%,58%)";

export function LearnFilosofiaIA() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Philosophy of AI" : "Filosofía de la IA"}
      subtitle={
        en
          ? "Is it real intelligence or just simulation?"
          : "¿Es inteligencia real o solo simulación?"
      }
      hue={285}
      sat={65}
      slides={[
        BigQuestionSlide,
        ChineseRoomSlide,
        ArgumentSlide,
        StrongWeakSlide,
        ThinkersSlide,
        ModernDebateSlide,
        SummarySlide,
      ]}
    />
  );
}

/** Large round emblem with a lucide icon, a glow and a slow breathing animation. */
function Emblem({
  x,
  y,
  r,
  icon: Icon,
  color,
  delay,
}: {
  x: number;
  y: number;
  r: number;
  icon: typeof Brain;
  color: string;
  delay: number;
}) {
  const { ids } = useDeck();
  const size = r * 1.05;
  return (
    <Reveal from="scale" spring delay={delay}>
      <Pulse scale={1.04} duration={3} delay={delay}>
        <circle
          cx={x}
          cy={y}
          r={r}
          fill={INK.panel}
          stroke={color}
          strokeWidth="2.5"
          filter={`url(#${ids.glow})`}
        />
        <circle
          cx={x}
          cy={y}
          r={r * 0.78}
          fill="none"
          stroke={color}
          strokeOpacity="0.25"
          strokeDasharray="3 6"
        />
        <Icon
          x={x - size / 2}
          y={y - size / 2}
          width={size}
          height={size}
          color={color}
          strokeWidth={1.5}
        />
      </Pulse>
    </Reveal>
  );
}

/* ───────────── 0. Mind vs machine ───────────── */

function BigQuestionSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "A question that has haunted thinkers for decades"
            : "Una pregunta que ha perseguido a los pensadores por décadas"
        }
      >
        {en ? "The Big Question" : "La Gran Pregunta"}
      </SlideTitle>

      <Emblem
        x={260}
        y={196}
        r={70}
        icon={Brain}
        color={tone(65)}
        delay={0.2}
      />
      <Emblem x={540} y={196} r={70} icon={Monitor} color={BLUE} delay={0.4} />
      <FadeText
        x="260"
        y="292"
        textAnchor="middle"
        fill={tone(72)}
        fontSize="13"
        fontWeight="800"
        delay={0.6}
      >
        {en ? "MIND" : "MENTE"}
      </FadeText>
      <FadeText
        x="540"
        y="292"
        textAnchor="middle"
        fill={BLUE}
        fontSize="13"
        fontWeight="800"
        delay={0.7}
      >
        {en ? "MACHINE" : "MÁQUINA"}
      </FadeText>

      {/* Thoughts traveling both ways: are they the same thing? */}
      <DrawPath
        d="M330,170 Q400,120 470,170"
        stroke={tone(40)}
        strokeWidth="1.5"
        strokeDasharray="4 5"
        delay={0.9}
      />
      <DrawPath
        d="M470,222 Q400,272 330,222"
        stroke={tone(40)}
        strokeWidth="1.5"
        strokeDasharray="4 5"
        delay={1}
      />
      <FlowDots
        path="M330,170 Q400,120 470,170"
        count={2}
        dur={2}
        r={3.5}
        color={tone(75)}
        delay={1.3}
      />
      <FlowDots
        path="M470,222 Q400,272 330,222"
        count={2}
        dur={2}
        r={3.5}
        color={BLUE}
        delay={1.6}
      />
      <Reveal from="scale" spring delay={1.1}>
        <Pulse scale={1.15} duration={2}>
          <text
            x="400"
            y="195"
            textAnchor="middle"
            fill={tone(70)}
            fontSize="30"
            fontWeight="900"
          >
            vs
          </text>
        </Pulse>
      </Reveal>
      <FadeText
        x="400"
        y="217"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12"
        delay={1.3}
      >
        {en ? "or the same?" : "¿o lo mismo?"}
      </FadeText>

      <Card
        x={165}
        y={318}
        w={470}
        h={54}
        r={27}
        delay={1.5}
        stroke={tone(50)}
        fill={tone(8)}
      >
        <Typewriter
          x="400"
          y="351"
          textAnchor="middle"
          fill={tone(82)}
          fontSize="17"
          fontWeight="700"
          fontStyle="italic"
          delay={1.8}
          text={
            en
              ? '"Can a machine truly think?"'
              : '"¿Puede una máquina realmente pensar?"'
          }
        />
      </Card>
      <FadeText
        x="400"
        y="404"
        textAnchor="middle"
        fill={INK.body}
        fontSize="14"
        delay={2.8}
      >
        {en
          ? "Or does it only manipulate symbols without understanding?"
          : "¿O solo manipula símbolos sin comprender nada?"}
      </FadeText>
      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="13.5"
        fontWeight="600"
        delay={3.3}
      >
        {en
          ? "The oldest and deepest debate in Artificial Intelligence"
          : "El debate más antiguo y profundo de la Inteligencia Artificial"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The Chinese Room ───────────── */

function ChineseRoomSlide() {
  const { en, tone, ids } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "John Searle's famous thought experiment (1980)"
            : "El famoso experimento mental de John Searle (1980)"
        }
      >
        {en ? "The Chinese Room" : "La Habitación China"}
      </SlideTitle>

      {/* Sealed room */}
      <Card
        x={240}
        y={98}
        w={320}
        h={286}
        r={10}
        delay={0.2}
        stroke={GOLD}
        fill={INK.panel}
      />
      <Reveal delay={0.4}>
        <rect
          x="241"
          y="99"
          width="318"
          height="34"
          rx="9"
          fill="hsl(40,40%,12%)"
        />
        <Lock x={en ? 334 : 306} y={106} width={18} height={18} color={GOLD} />
        <text
          x="410"
          y="122"
          textAnchor="middle"
          fill={GOLD}
          fontSize="13"
          fontWeight="800"
        >
          {en ? "SEALED ROOM" : "HABITACIÓN SELLADA"}
        </text>
      </Reveal>
      <rect
        x="236"
        y="216"
        width="10"
        height="28"
        rx="3"
        fill={INK.bg}
        stroke={GOLD}
        strokeWidth="1"
      />
      <rect
        x="554"
        y="216"
        width="10"
        height="28"
        rx="3"
        fill={INK.bg}
        stroke={GOLD}
        strokeWidth="1"
      />

      <Person x={400} y={178} s={0.95} color="hsl(30,35%,35%)" delay={0.6} />
      <FadeText
        x="400"
        y="252"
        textAnchor="middle"
        fill={INK.body}
        fontSize="13"
        fontWeight="600"
        delay={0.8}
      >
        {en ? "English speaker only" : "Solo habla español"}
      </FadeText>

      {/* Rulebook with flipping page */}
      <Reveal from="scale" spring delay={1}>
        <rect
          x="318"
          y="270"
          width="164"
          height="62"
          rx="9"
          fill="hsl(40,45%,11%)"
          stroke="hsl(40,60%,35%)"
        />
        <BookOpen x={386} y={278} width={28} height={28} color={GOLD} />
        <m.rect
          x="400"
          y="282"
          width="12"
          height="18"
          rx="2"
          fill={GOLD}
          fillOpacity="0.5"
          animate={{ scaleX: [1, -1, 1] }}
          style={{ transformOrigin: "0% 50%" }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatDelay: 0.8,
            delay: 1.6,
          }}
        />
        <text
          x="400"
          y="322"
          textAnchor="middle"
          fill={GOLD}
          fontSize="12"
          fontWeight="600"
        >
          {en ? "Translation rulebook" : "Manual de reglas"}
        </text>
      </Reveal>

      {/* Input and output notes */}
      <Card
        x={70}
        y={204}
        w={140}
        h={52}
        r={9}
        delay={1.3}
        stroke={RED}
        fill="hsl(0,40%,9%)"
      >
        <text
          x="140"
          y="224"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "Question in" : "Pregunta en"}
        </text>
        <text
          x="140"
          y="245"
          textAnchor="middle"
          fill={INK.text}
          fontSize="16"
          fontWeight="800"
        >
          中文
        </text>
      </Card>
      <Card
        x={576}
        y={204}
        w={178}
        h={52}
        r={9}
        delay={1.6}
        stroke={GREEN}
        fill="hsl(150,35%,8%)"
      >
        <text
          x="665"
          y="224"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="12"
        >
          {en ? "Perfect answer in" : "Respuesta perfecta en"}
        </text>
        <text
          x="665"
          y="245"
          textAnchor="middle"
          fill="hsl(150,60%,70%)"
          fontSize="16"
          fontWeight="800"
        >
          中文 ✓
        </text>
      </Card>
      <FlowGlyphs
        path="M212,230 L250,230 L360,200"
        glyphs={["你", "好", "吗"]}
        dur={2.6}
        color={RED}
        delay={1.9}
      />
      <FlowGlyphs
        path="M440,200 L540,230 L574,230"
        glyphs={["我", "很", "好"]}
        dur={2.6}
        color={GREEN}
        delay={3}
      />

      <Card
        x={150}
        y={410}
        w={500}
        h={46}
        r={23}
        delay={2.4}
        stroke={tone(50)}
        fill={tone(9)}
        glow
      >
        <text
          x="400"
          y="438"
          textAnchor="middle"
          fill={tone(82)}
          fontSize="14"
          fontWeight="700"
          filter={`url(#${ids.glow})`}
        >
          {en
            ? "Perfect answers... without understanding a single word"
            : "Respuestas perfectas... sin entender una sola palabra"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 2. Searle's argument ───────────── */

function ArgumentSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What does this tell us about AI?"
            : "¿Qué nos dice esto sobre la IA?"
        }
      >
        {en ? "Searle's Argument" : "El Argumento de Searle"}
      </SlideTitle>

      <Card
        x={70}
        y={96}
        w={290}
        h={112}
        r={14}
        delay={0.2}
        stroke={GOLD}
        fill="hsl(40,30%,7%)"
      >
        <text
          x="215"
          y="156"
          textAnchor="middle"
          fill={GOLD}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "Person + Rulebook" : "Persona + Manual"}
        </text>
        <text
          x="215"
          y="176"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Follows rules → correct output"
            : "Sigue reglas → resultado correcto"}
        </text>
        <text
          x="215"
          y="196"
          textAnchor="middle"
          fill={RED}
          fontSize="12.5"
          fontWeight="700"
        >
          {en ? "✗ Does NOT understand Chinese" : "✗ NO entiende chino"}
        </text>
      </Card>
      <IconBadge
        icon={BookOpen}
        x={215}
        y={122}
        size={32}
        color={GOLD}
        delay={0.5}
        ripple={false}
      />

      <Reveal from="scale" spring delay={0.7}>
        <Pulse scale={1.2} duration={1.8}>
          <text
            x="400"
            y="166"
            textAnchor="middle"
            fill={tone(70)}
            fontSize="34"
            fontWeight="900"
          >
            =
          </text>
        </Pulse>
      </Reveal>

      <Card
        x={440}
        y={96}
        w={290}
        h={112}
        r={14}
        delay={0.6}
        stroke={BLUE}
        fill="hsl(205,30%,7%)"
      >
        <text
          x="585"
          y="156"
          textAnchor="middle"
          fill={BLUE}
          fontSize="14"
          fontWeight="800"
        >
          {en ? "AI + Algorithm" : "IA + Algoritmo"}
        </text>
        <text
          x="585"
          y="176"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Processes data → correct output"
            : "Procesa datos → resultado correcto"}
        </text>
        <text
          x="585"
          y="196"
          textAnchor="middle"
          fill={RED}
          fontSize="12.5"
          fontWeight="700"
        >
          {en ? "✗ Does NOT understand meaning" : "✗ NO entiende significado"}
        </text>
      </Card>
      <IconBadge
        icon={Bot}
        x={585}
        y={122}
        size={32}
        color={BLUE}
        delay={0.9}
        ripple={false}
      />

      <DrawLine
        x1={215}
        y1={212}
        x2={400}
        y2={252}
        stroke={tone(40)}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={1.2}
        duration={0.5}
      />
      <DrawLine
        x1={585}
        y1={212}
        x2={400}
        y2={252}
        stroke={tone(40)}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        delay={1.2}
        duration={0.5}
      />
      <Card
        x={130}
        y={254}
        w={540}
        h={78}
        r={16}
        delay={1.5}
        stroke={tone(55)}
        fill={tone(8)}
        glow
      >
        <text
          x="400"
          y="284"
          textAnchor="middle"
          fill={tone(80)}
          fontSize="16"
          fontWeight="800"
        >
          {en
            ? "Conclusion: Syntax ≠ Semantics"
            : "Conclusión: Sintaxis ≠ Semántica"}
        </text>
        <text x="400" y="310" textAnchor="middle" fill={INK.body} fontSize="13">
          {en
            ? "Manipulating symbols correctly doesn't mean understanding them"
            : "Manipular símbolos correctamente no significa comprenderlos"}
        </text>
      </Card>

      <FadeText
        x="400"
        y="370"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="13.5"
        delay={2.1}
      >
        {en
          ? "But not everyone agrees..."
          : "Pero no todos están de acuerdo..."}
      </FadeText>
      {(en
        ? [
            { x: 200, icon: RefreshCw, label: "Systems Reply" },
            { x: 400, icon: Bot, label: "Robot Reply" },
            { x: 600, icon: Brain, label: "Brain Simulator Reply" },
          ]
        : [
            { x: 200, icon: RefreshCw, label: "Réplica del Sistema" },
            { x: 400, icon: Bot, label: "Réplica del Robot" },
            { x: 600, icon: Brain, label: "Réplica del Simulador" },
          ]
      ).map((item, i) => (
        <g key={item.x}>
          <Card
            x={item.x - 94}
            y={388}
            w={188}
            h={70}
            r={12}
            delay={2.3 + i * 0.2}
            stroke={INK.stroke}
          >
            <text
              x={item.x}
              y="446"
              textAnchor="middle"
              fill={INK.body}
              fontSize="12.5"
              fontWeight="600"
            >
              {item.label}
            </text>
          </Card>
          <IconBadge
            icon={item.icon}
            x={item.x}
            y={414}
            size={30}
            delay={2.5 + i * 0.2}
            ripple={false}
          />
        </g>
      ))}
    </g>
  );
}

/* ───────────── 3. Strong AI vs weak AI ───────────── */

function StrongWeakSlide() {
  const { en, tone } = useDeck();
  const sides = [
    {
      x: 55,
      color: GREEN,
      fill: "hsl(150,25%,6%)",
      icon: Dumbbell,
      title: en ? "Strong AI" : "IA Fuerte",
      quote: en
        ? '"Machines CAN truly think"'
        : '"Las máquinas SÍ pueden pensar"',
      bullets: en
        ? [
            "• Consciousness can emerge",
            "  from computation",
            "• Mind = software pattern",
            "• Advocates: Kurzweil, Hofstadter",
          ]
        : [
            "• La conciencia puede emerger",
            "  de la computación",
            "• Mente = patrón de software",
            "• Defensores: Kurzweil, Hofstadter",
          ],
      goal: en
        ? "Goal: AGI / Superintelligence"
        : "Meta: AGI / Superinteligencia",
      motto: en
        ? '"Sufficient complexity → consciousness"'
        : '"Suficiente complejidad → conciencia"',
    },
    {
      x: 425,
      color: RED,
      fill: "hsl(0,25%,6%)",
      icon: Wrench,
      title: en ? "Weak AI" : "IA Débil",
      quote: en
        ? '"It only simulates intelligence"'
        : '"Solo simula inteligencia"',
      bullets: en
        ? [
            "• Processes symbols without",
            "  understanding meaning",
            "• Useful tool, not a mind",
            "• Advocates: Searle, Dreyfus",
          ]
        : [
            "• Procesa símbolos sin",
            "  comprender su significado",
            "• Herramienta útil, no una mente",
            "• Defensores: Searle, Dreyfus",
          ],
      goal: en ? "Goal: Practical tools" : "Meta: Herramientas prácticas",
      motto: en
        ? '"Behavior ≠ understanding"'
        : '"Comportamiento ≠ comprensión"',
    },
  ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "Two fundamentally different philosophical positions"
            : "Dos posturas filosóficas fundamentalmente diferentes"
        }
      >
        {en ? "Strong AI vs. Weak AI" : "IA Fuerte vs. IA Débil"}
      </SlideTitle>
      {sides.map((s, si) => {
        const d = 0.2 + si * 0.4;
        const cx = s.x + 160;
        return (
          <g key={s.title}>
            <Card
              x={s.x}
              y={94}
              w={320}
              h={308}
              r={16}
              delay={d}
              stroke={s.color}
              fill={s.fill}
            >
              <text
                x={s.x + 64}
                y="128"
                fill={s.color}
                fontSize="17"
                fontWeight="800"
              >
                {s.title}
              </text>
              <text
                x={cx}
                y="164"
                textAnchor="middle"
                fill={INK.text}
                fontSize="13.5"
                fontStyle="italic"
              >
                {s.quote}
              </text>
              {s.bullets.map((b, i) => (
                <text
                  key={i}
                  x={s.x + 30}
                  y={196 + i * 24}
                  fill={INK.body}
                  fontSize="13"
                  style={{ whiteSpace: "pre" }}
                >
                  {b}
                </text>
              ))}
              <text
                x={cx}
                y="388"
                textAnchor="middle"
                fill={s.color}
                fontSize="12.5"
                fontStyle="italic"
              >
                {s.motto}
              </text>
            </Card>
            <IconBadge
              icon={s.icon}
              x={s.x + 38}
              y={123}
              size={34}
              color={s.color}
              delay={d + 0.3}
              ripple={false}
            />
            <Reveal from="up" delay={d + 0.8}>
              <rect
                x={s.x + 30}
                y="312"
                width="260"
                height="40"
                rx="10"
                fill={INK.panelHi}
                stroke={s.color}
                strokeOpacity="0.6"
              />
              <Target
                x={s.x + 39}
                y={323}
                width={18}
                height={18}
                color={s.color}
              />
              <text
                x={s.x + 63}
                y="337"
                fill={s.color}
                fontSize="12.5"
                fontWeight="700"
              >
                {s.goal}
              </text>
            </Reveal>
          </g>
        );
      })}
      <Reveal from="scale" spring delay={0.9}>
        <circle
          cx="400"
          cy="248"
          r="20"
          fill={INK.bg}
          stroke={tone(55)}
          strokeWidth="2"
        />
        <Swords x={389} y={237} width={22} height={22} color={tone(70)} />
      </Reveal>
      <Card
        x={70}
        y={420}
        w={660}
        h={38}
        r={19}
        delay={1.6}
        stroke={tone(40)}
        fill={tone(8)}
      >
        <text
          x="400"
          y="444"
          textAnchor="middle"
          fill={INK.body}
          fontSize="12.5"
        >
          {en
            ? "Most current AI research operates under the Weak AI paradigm"
            : "La mayoría de la investigación actual en IA opera bajo el paradigma de IA Débil"}
        </text>
      </Card>
    </g>
  );
}

/* ───────────── 4. Key thinkers ───────────── */

function ThinkersSlide() {
  const { en } = useDeck();
  const people = en
    ? [
        {
          name: "Alan Turing (1950)",
          idea: '"Behavior defines intelligence" → Turing Test',
          color: BLUE,
          hair: "hsl(25,30%,22%)",
        },
        {
          name: "John Searle (1980)",
          idea: '"Syntax without semantics" → Chinese Room',
          color: GOLD,
          hair: "hsl(0,0%,70%)",
        },
        {
          name: "Hubert Dreyfus (1972)",
          idea: '"Embodied cognition is essential" → AI can\'t replicate it',
          color: RED,
          hair: "hsl(30,20%,35%)",
        },
        {
          name: "Daniel Dennett (1991)",
          idea: '"Consciousness is functional" → machines could have it',
          color: GREEN,
          hair: "hsl(0,0%,88%)",
        },
        {
          name: "David Chalmers (1996)",
          idea: '"Hard problem of consciousness" → subjective experience',
          color: "hsl(270,55%,64%)",
          hair: "hsl(20,40%,15%)",
        },
      ]
    : [
        {
          name: "Alan Turing (1950)",
          idea: '"Comportamiento define inteligencia" → Test de Turing',
          color: BLUE,
          hair: "hsl(25,30%,22%)",
        },
        {
          name: "John Searle (1980)",
          idea: '"Sintaxis sin semántica" → Habitación China',
          color: GOLD,
          hair: "hsl(0,0%,70%)",
        },
        {
          name: "Hubert Dreyfus (1972)",
          idea: '"Cognición corporeizada esencial" → IA no puede replicarla',
          color: RED,
          hair: "hsl(30,20%,35%)",
        },
        {
          name: "Daniel Dennett (1991)",
          idea: '"La conciencia es funcional" → máquinas podrían tenerla',
          color: GREEN,
          hair: "hsl(0,0%,88%)",
        },
        {
          name: "David Chalmers (1996)",
          idea: '"Problema difícil de la conciencia" → experiencia subjetiva',
          color: "hsl(270,55%,64%)",
          hair: "hsl(20,40%,15%)",
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The minds behind the AI philosophy debate"
            : "Las mentes detrás del debate filosófico de la IA"
        }
      >
        {en ? "Key Thinkers" : "Pensadores Clave"}
      </SlideTitle>
      {people.map((p, i) => {
        const y = 94 + i * 76;
        const d = 0.2 + i * 0.25;
        return (
          <g key={p.name}>
            <Card x={70} y={y} w={660} h={64} r={14} delay={d} stroke={p.color}>
              <text
                x="170"
                y={y + 27}
                fill={INK.text}
                fontSize="15"
                fontWeight="800"
              >
                {p.name}
              </text>
              <text x="170" y={y + 48} fill={INK.body} fontSize="12.5">
                {p.idea}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <circle
                cx="118"
                cy={y + 32}
                r="24"
                fill={INK.panelHi}
                stroke={p.color}
                strokeWidth="1.5"
              />
            </Reveal>
            <Person
              x={118}
              y={y + 26}
              s={0.5}
              color={p.color}
              hair={p.hair}
              delay={d + 0.25}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 5. The modern debate ───────────── */

function ModernDebateSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const opinions = en
    ? [
        {
          x: 130,
          label: '"Stochastic Parrot"',
          desc: ["Just patterns,", "no understanding"],
          color: RED,
        },
        {
          x: 310,
          label: '"Useful Tool"',
          desc: ["Impressive but", "not thinking"],
          color: GOLD,
        },
        {
          x: 490,
          label: '"Emergent Abilities"',
          desc: ["Something new", "is happening"],
          color: BLUE,
        },
        {
          x: 670,
          label: '"Proto-consciousness"',
          desc: ["Early signs of", "understanding"],
          color: GREEN,
        },
      ]
    : [
        {
          x: 130,
          label: '"Loro Estocástico"',
          desc: ["Solo patrones,", "sin comprensión"],
          color: RED,
        },
        {
          x: 310,
          label: '"Herramienta Útil"',
          desc: ["Impresionante", "pero no piensa"],
          color: GOLD,
        },
        {
          x: 490,
          label: '"Capacidades Emergentes"',
          desc: ["Algo nuevo", "está pasando"],
          color: BLUE,
        },
        {
          x: 670,
          label: '"Proto-conciencia"',
          desc: ["Indicios de", "comprensión"],
          color: GREEN,
        },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "LLMs have reignited the philosophical question"
            : "Los LLMs han reavivado la pregunta filosófica"
        }
      >
        {en ? "The Modern Debate" : "El Debate Moderno"}
      </SlideTitle>

      <Card
        x={150}
        y={94}
        w={500}
        h={84}
        r={14}
        delay={0.2}
        stroke={BLUE}
        fill="hsl(205,30%,7%)"
      >
        <text x="226" y="126" fill={BLUE} fontSize="15" fontWeight="800">
          {en ? "Modern LLMs" : "LLMs Modernos"}
        </text>
        <text x="226" y="150" fill={INK.body} fontSize="13">
          {en
            ? "Generate text indistinguishable from human writing"
            : "Generan texto indistinguible de escritura humana"}
        </text>
      </Card>
      <IconBadge
        icon={MessagesSquare}
        x={190}
        y={136}
        size={42}
        color={BLUE}
        delay={0.5}
      />

      <FadeText
        x="400"
        y="203"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        fontWeight="800"
        delay={0.8}
      >
        {en ? "THE SPECTRUM OF OPINIONS" : "EL ESPECTRO DE OPINIONES"}
      </FadeText>
      <defs>
        <linearGradient id={`${ids.grad}-spectrum`} x1="0" x2="1">
          <stop offset="0%" stopColor={RED} />
          <stop offset="35%" stopColor={GOLD} />
          <stop offset="65%" stopColor={BLUE} />
          <stop offset="100%" stopColor={GREEN} />
        </linearGradient>
      </defs>
      <m.rect
        x="100"
        y="230"
        height="8"
        rx="4"
        fill={`url(#${ids.grad}-spectrum)`}
        initial={{ width: 0 }}
        animate={{ width: 600 }}
        transition={{ duration: 1, delay: 0.9 }}
      />
      {/* The needle never settles: the debate is unresolved */}
      <m.g
        initial={{ x: 400, opacity: 0 }}
        animate={
          reduced
            ? { x: 400, opacity: 1 }
            : { x: [400, 160, 640, 300, 520, 400], opacity: 1 }
        }
        transition={{
          duration: 10,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
          opacity: { delay: 2, duration: 0.4 },
        }}
      >
        <path d="M0,222 L-7,212 L7,212 Z" fill={INK.text} />
        <circle
          cx="0"
          cy="234"
          r="7"
          fill={INK.text}
          stroke={tone(60)}
          strokeWidth="2"
        />
      </m.g>
      {opinions.map((o, i) => (
        <Reveal key={o.x} from="up" delay={1.3 + i * 0.25}>
          <line
            x1={o.x}
            y1="242"
            x2={o.x}
            y2="258"
            stroke={o.color}
            strokeWidth="2"
          />
          <text
            x={o.x}
            y="276"
            textAnchor="middle"
            fill={o.color}
            fontSize="12.5"
            fontWeight="800"
          >
            {o.label}
          </text>
          <text
            x={o.x}
            y="294"
            textAnchor="middle"
            fill={INK.muted}
            fontSize="12"
          >
            {o.desc.map((line, k) => (
              <tspan key={k} x={o.x} dy={k === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>
        </Reveal>
      ))}

      <FadeText
        x="400"
        y="342"
        textAnchor="middle"
        fill={tone(72)}
        fontSize="15"
        fontWeight="700"
        delay={2.4}
      >
        {en ? "Open questions today:" : "Preguntas abiertas hoy:"}
      </FadeText>
      <ConceptList
        x={180}
        y={372}
        dy={36}
        fontSize={13.5}
        badge={28}
        delay={2.6}
        items={
          en
            ? [
                {
                  icon: Search,
                  text: 'Do LLMs "understand" or just predict the next token?',
                },
                {
                  icon: FlaskConical,
                  text: "Can we even test for machine consciousness?",
                },
                {
                  icon: Scale,
                  text: "Does it matter if the results are the same?",
                },
              ]
            : [
                {
                  icon: Search,
                  text: '¿Los LLMs "comprenden" o solo predicen el siguiente token?',
                },
                {
                  icon: FlaskConical,
                  text: "¿Podemos siquiera evaluar la conciencia en máquinas?",
                },
                {
                  icon: Scale,
                  text: "¿Importa si los resultados son iguales?",
                },
              ]
        }
      />
      <ChatBubble
        x={720}
        y={398}
        w={70}
        side="right"
        color={tone(30)}
        delay={3.4}
        text="…?"
      />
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
        x={90}
        y={76}
        w={620}
        h={354}
        r={20}
        delay={0.1}
        fill={tone(8, 0.85)}
      />
      <ConceptList
        x={150}
        y={112}
        dy={47}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: HelpCircle,
                  text: "Think or simulate? The central debate of AI",
                  color: tone(68),
                },
                {
                  icon: Lock,
                  text: "Chinese Room: following rules ≠ understanding",
                  color: GOLD,
                },
                {
                  icon: Swords,
                  text: "Syntax ≠ Semantics (Searle's core argument)",
                  color: RED,
                },
                {
                  icon: Dumbbell,
                  text: "Strong AI: consciousness can emerge from machines",
                  color: GREEN,
                },
                {
                  icon: Wrench,
                  text: "Weak AI: useful tools without real understanding",
                  color: BLUE,
                },
                {
                  icon: Brain,
                  text: "5 key thinkers shaped this debate over 70 years",
                  color: "hsl(270,55%,64%)",
                },
                {
                  icon: MessagesSquare,
                  text: "LLMs have reignited the question — still unresolved",
                  color: tone(68),
                },
              ]
            : [
                {
                  icon: HelpCircle,
                  text: "¿Pensar o simular? El debate central de la IA",
                  color: tone(68),
                },
                {
                  icon: Lock,
                  text: "Habitación China: seguir reglas ≠ comprender",
                  color: GOLD,
                },
                {
                  icon: Swords,
                  text: "Sintaxis ≠ Semántica (el argumento central de Searle)",
                  color: RED,
                },
                {
                  icon: Dumbbell,
                  text: "IA Fuerte: la conciencia puede emerger de máquinas",
                  color: GREEN,
                },
                {
                  icon: Wrench,
                  text: "IA Débil: herramientas útiles sin comprensión real",
                  color: BLUE,
                },
                {
                  icon: Brain,
                  text: "5 pensadores clave moldearon este debate en 70 años",
                  color: "hsl(270,55%,64%)",
                },
                {
                  icon: MessagesSquare,
                  text: "Los LLMs reavivaron la pregunta — aún sin resolver",
                  color: tone(68),
                },
              ]
        }
      />
      <CompleteCTA />
    </g>
  );
}
