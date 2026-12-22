import { m } from "./kit/motion";
import {
  AlertTriangle,
  Angry,
  Bot,
  Brain,
  Car,
  Castle,
  Coins,
  Landmark,
  Languages,
  Laptop,
  Megaphone,
  Mic,
  RefreshCw,
  Snowflake,
  TrendingDown,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  CompleteCTA,
  ConceptList,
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
  useDeck,
} from "./kit";

const GOLD = "hsl(45,85%,60%)";
const RED = "hsl(0,65%,58%)";
const BLUE = "hsl(205,70%,58%)";
const GREEN = "hsl(130,45%,55%)";
const ORANGE = "hsl(28,80%,58%)";
const PURPLE = "hsl(280,55%,64%)";

export function LearnSobrepromesa() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Overpromising" : "Sobrepromesa"}
      subtitle={
        en
          ? "When expectations far exceeded reality"
          : "Cuando las expectativas superaron con creces la realidad"
      }
      hue={4}
      sat={72}
      slides={[
        PromiseMachineSlide,
        HypeCycleSlide,
        PromiseRealitySlide,
        WhoSlide,
        DominoSlide,
        RepeatSlide,
        TakeawaysSlide,
      ]}
    />
  );
}

/* ───────────── 0. The promise machine ───────────── */

function PromiseMachineSlide() {
  const { en, tone, ids, reduced } = useDeck();
  const promises = en
    ? [
        { x: 340, y: 132, text: '"Intelligent robots by 1970"' },
        { x: 360, y: 182, text: '"Machines will think like humans"' },
        { x: 350, y: 232, text: '"Perfect translation in 5 years"' },
        { x: 365, y: 282, text: '"AI will solve everything"' },
      ]
    : [
        { x: 340, y: 132, text: '"Robots inteligentes para 1970"' },
        { x: 360, y: 182, text: '"Máquinas pensarán como humanos"' },
        { x: 350, y: 232, text: '"Traducción perfecta en 5 años"' },
        { x: 365, y: 282, text: '"La IA resolverá todo"' },
      ];
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "What AI pioneers predicted vs. what happened"
            : "Lo que los pioneros de IA predijeron vs. lo que pasó"
        }
      >
        {en ? "The Promise Machine" : "La Máquina de Promesas"}
      </SlideTitle>

      {/* Megaphone blasting sound waves */}
      <Reveal from="left" spring delay={0.1}>
        <m.g
          animate={reduced ? undefined : { rotate: [-3, 3, -3] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        >
          <circle
            cx="170"
            cy="210"
            r="62"
            fill={INK.panel}
            stroke={tone(55)}
            strokeWidth="2.5"
            filter={`url(#${ids.glow})`}
          />
          <Megaphone
            x={136}
            y={176}
            width={68}
            height={68}
            color={tone(65)}
            strokeWidth={1.6}
          />
        </m.g>
      </Reveal>
      {!reduced &&
        [0, 1, 2].map((i) => (
          <m.path
            key={i}
            d="M248,170 Q272,210 248,250"
            fill="none"
            stroke={tone(60)}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 0.9, 0], x: [0, 46] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: 0.6 + i * 0.5,
              ease: "easeOut",
            }}
          />
        ))}

      {/* Promises fly out and keep floating */}
      {promises.map((p, i) => (
        <m.g
          key={p.text}
          initial={{ opacity: 0, x: -160, scale: 0.4 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 16,
            delay: 0.6 + i * 0.3,
          }}
        >
          <m.g
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={{
              duration: 2.4 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            <rect
              x={p.x - 12}
              y={p.y - 18}
              width={p.text.length * 7.8 + 32}
              height="30"
              rx="15"
              fill="hsl(45,70%,11%)"
              stroke={GOLD}
              strokeOpacity="0.7"
            />
            <text
              x={p.x + 4}
              y={p.y + 2}
              fill={GOLD}
              fontSize="13"
              fontWeight="600"
            >
              {p.text}
            </text>
          </m.g>
        </m.g>
      ))}

      <Card x={110} y={346} w={580} h={88} r={16} delay={2} stroke={tone(45)}>
        <text x="400" y="382" textAnchor="middle" fill={INK.text} fontSize="14">
          {en
            ? "After Dartmouth (1956), optimism was at its peak."
            : "Tras Dartmouth (1956), el optimismo estaba en su máximo."}
        </text>
      </Card>
      <FadeText
        x="400"
        y="412"
        textAnchor="middle"
        fill={RED}
        fontSize="14"
        fontWeight="700"
        delay={2.6}
      >
        {en
          ? "But reality had other plans..."
          : "Pero la realidad tenía otros planes..."}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. The hype cycle ───────────── */

function HypeCycleSlide() {
  const { en, tone, ids } = useDeck();
  const curve =
    "M110,370 C180,365 200,340 240,180 C260,100 270,90 280,95 C310,120 340,240 380,300 C420,340 460,355 500,340 C540,325 580,315 640,310 C680,305 710,300 720,298";
  const labels = en
    ? [
        {
          x: 230,
          y: 362,
          dot: [128, 368],
          l: ["Innovation", "Trigger"],
          color: BLUE,
        },
        {
          x: 370,
          y: 90,
          dot: [272, 92],
          l: ["Peak of Inflated", "Expectations"],
          color: GOLD,
        },
        {
          x: 334,
          y: 330,
          dot: [380, 300],
          l: ["Trough of", "Disillusionment"],
          color: RED,
        },
        {
          x: 530,
          y: 365,
          dot: [500, 340],
          l: ["Slope of", "Enlightenment"],
          color: ORANGE,
        },
        {
          x: 676,
          y: 270,
          dot: [680, 305],
          l: ["Plateau of", "Productivity"],
          color: GREEN,
        },
      ]
    : [
        {
          x: 230,
          y: 362,
          dot: [128, 368],
          l: ["Detonante", "Tecnológico"],
          color: BLUE,
        },
        {
          x: 356,
          y: 90,
          dot: [272, 92],
          l: ["Pico de", "Expectativas"],
          color: GOLD,
        },
        {
          x: 334,
          y: 330,
          dot: [380, 300],
          l: ["Valle de", "Decepción"],
          color: RED,
        },
        {
          x: 530,
          y: 365,
          dot: [500, 340],
          l: ["Rampa de", "Consolidación"],
          color: ORANGE,
        },
        {
          x: 676,
          y: 270,
          dot: [680, 305],
          l: ["Meseta de", "Productividad"],
          color: GREEN,
        },
      ];
  return (
    <g>
      <SlideTitle>{en ? "The Hype Cycle" : "El Ciclo del Hype"}</SlideTitle>
      <DrawLine
        x1={100}
        y1={392}
        x2={730}
        y2={392}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      <DrawLine
        x1={100}
        y1={392}
        x2={100}
        y2={76}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.6}
      />
      {/* The rotation sits on a wrapper: motion overrides `transform` on animated text */}
      <g transform="rotate(-90,78,234)">
      <FadeText
        x="78"
        y="234"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.3}
      >
        {en ? "Expectations" : "Expectativas"}
      </FadeText>
      </g>
      <FadeText
        x="415"
        y="420"
        textAnchor="middle"
        fill={INK.muted}
        fontSize="12.5"
        delay={0.3}
      >
        {en ? "Time →" : "Tiempo →"}
      </FadeText>

      <DrawPath
        d={curve}
        stroke={tone(58)}
        strokeWidth="3.5"
        delay={0.5}
        duration={2.2}
        filter={`url(#${ids.glow})`}
      />
      <FlowDots
        path={curve}
        count={1}
        dur={5}
        r={6}
        color={INK.text}
        delay={2.8}
      />

      {labels.map((lb, i) => (
        <g key={lb.l.join()}>
          <Reveal from="scale" spring delay={0.9 + i * 0.4}>
            <circle
              cx={lb.dot[0]}
              cy={lb.dot[1]}
              r="6"
              fill={lb.color}
              stroke={INK.bg}
              strokeWidth="2"
            />
          </Reveal>
          {lb.l.map((line, li) => (
            <FadeText
              key={line}
              x={lb.x}
              y={lb.y + li * 15}
              textAnchor="middle"
              fill={lb.color}
              fontSize="12.5"
              fontWeight="700"
              delay={1 + i * 0.4}
            >
              {line}
            </FadeText>
          ))}
        </g>
      ))}

      <FadeText
        x="400"
        y="462"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="600"
        delay={3}
      >
        {en
          ? "AI has gone through this cycle at least twice"
          : "La IA ha pasado por este ciclo al menos dos veces"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Promise vs reality ───────────── */

function PromiseRealitySlide() {
  const { en } = useDeck();
  const rows = en
    ? [
        {
          promise: "Smart domestic robots (70s)",
          reality: "Roomba (2002): only vacuums",
          icon: Bot,
        },
        {
          promise: "Perfect machine translation",
          reality: "60 yrs later, still imperfect",
          icon: Languages,
        },
        {
          promise: "Common sense in machines",
          reality: "GPT-4 still hallucinates",
          icon: Brain,
        },
        {
          promise: "Self-driving cars (2020)",
          reality: "2026: not fully autonomous",
          icon: Car,
        },
        {
          promise: "Solve chess = solve intelligence",
          reality: "Deep Blue won, didn't think",
          icon: Castle,
        },
      ]
    : [
        {
          promise: "Robots domésticos inteligentes",
          reality: "Roomba (2002): solo aspira",
          icon: Bot,
        },
        {
          promise: "Traducción perfecta automática",
          reality: "60 años después, imperfecta",
          icon: Languages,
        },
        {
          promise: "Sentido común en máquinas",
          reality: "GPT-4 aún alucina",
          icon: Brain,
        },
        {
          promise: "Autos autónomos para 2020",
          reality: "2026: no son 100% autónomos",
          icon: Car,
        },
        {
          promise: "Ajedrez = resolver inteligencia",
          reality: "Deep Blue ganó, no pensaba",
          icon: Castle,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "Promise vs. Reality" : "Promesa vs. Realidad"}
      </SlideTitle>
      <Reveal from="down" delay={0.1}>
        <rect
          x="50"
          y="72"
          width="320"
          height="34"
          rx="9"
          fill="hsl(45,70%,11%)"
        />
        <Mic x={118} y={80} width={18} height={18} color={GOLD} />
        <text
          x="222"
          y="95"
          textAnchor="middle"
          fill={GOLD}
          fontSize="14.5"
          fontWeight="800"
        >
          {en ? "The Promise" : "La Promesa"}
        </text>
        <rect
          x="430"
          y="72"
          width="300"
          height="34"
          rx="9"
          fill="hsl(0,55%,12%)"
        />
        <AlertTriangle x={490} y={80} width={18} height={18} color={RED} />
        <text
          x="592"
          y="95"
          textAnchor="middle"
          fill={RED}
          fontSize="14.5"
          fontWeight="800"
        >
          {en ? "The Reality" : "La Realidad"}
        </text>
      </Reveal>
      {rows.map((r, i) => {
        const y = 118 + i * 68;
        const d = 0.3 + i * 0.35;
        return (
          <g key={r.promise}>
            <Reveal from="left" delay={d}>
              <rect
                x="50"
                y={y}
                width="320"
                height="54"
                rx="11"
                fill="hsl(45,60%,6%)"
                stroke={GOLD}
                strokeOpacity="0.45"
              />
              <r.icon x={64} y={y + 16} width={22} height={22} color={GOLD} />
              <text x="96" y={y + 32} fill={GOLD} fontSize="13">
                {r.promise}
              </text>
            </Reveal>
            <DrawLine
              x1={376}
              y1={y + 27}
              x2={424}
              y2={y + 27}
              stroke={INK.dim}
              strokeWidth="2"
              delay={d + 0.3}
              duration={0.3}
            />
            <FlowDots
              path={`M376,${y + 27} L424,${y + 27}`}
              count={1}
              dur={1.2}
              r={3}
              color={GOLD}
              delay={d + 0.6}
            />
            <Reveal from="right" delay={d + 0.45}>
              <rect
                x="430"
                y={y}
                width="300"
                height="54"
                rx="11"
                fill="hsl(0,45%,6%)"
                stroke={RED}
                strokeOpacity="0.45"
              />
              <text x="476" y={y + 32} fill={RED} fontSize="13">
                {r.reality}
              </text>
            </Reveal>
            {/* The reality stamp */}
            <m.g
              initial={{ opacity: 0, scale: 2.2, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 14,
                delay: d + 0.75,
              }}
            >
              <XCircle x={443} y={y + 16} width={22} height={22} color={RED} />
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────── 3. Who made the promises? ───────────── */

function WhoSlide() {
  const { en, tone } = useDeck();
  const people = en
    ? [
        {
          x: 60,
          y: 94,
          name: "Herbert Simon",
          year: "1957",
          lines: ['"In 10 years a computer will', 'be world chess champion"'],
          color: BLUE,
          icon: null,
        },
        {
          x: 420,
          y: 94,
          name: "Marvin Minsky",
          year: "1967",
          lines: ['"In one generation,', 'AI will be solved"'],
          color: PURPLE,
          icon: null,
        },
        {
          x: 60,
          y: 266,
          name: "Simon & Newell",
          year: "1958",
          lines: [
            '"Within 10 years a computer will',
            'be the world chess champion"',
          ],
          color: GOLD,
          icon: Laptop,
        },
        {
          x: 420,
          y: 266,
          name: "Georgetown-IBM",
          year: "1954",
          lines: ['"Machine translation solved', 'in three to five years"'],
          color: RED,
          icon: Landmark,
        },
      ]
    : [
        {
          x: 60,
          y: 94,
          name: "Herbert Simon",
          year: "1957",
          lines: ['"En 10 años una computadora', 'será campeona de ajedrez"'],
          color: BLUE,
          icon: null,
        },
        {
          x: 420,
          y: 94,
          name: "Marvin Minsky",
          year: "1967",
          lines: ['"En una generación,', 'la IA estará resuelta"'],
          color: PURPLE,
          icon: null,
        },
        {
          x: 60,
          y: 266,
          name: "Simon & Newell",
          year: "1958",
          lines: [
            '"En 10 años una computadora será',
            'campeona mundial de ajedrez"',
          ],
          color: GOLD,
          icon: Laptop,
        },
        {
          x: 420,
          y: 266,
          name: "Georgetown-IBM",
          year: "1954",
          lines: ['"Traducción automática resuelta', 'en tres a cinco años"'],
          color: RED,
          icon: Landmark,
        },
      ];
  return (
    <g>
      <SlideTitle>
        {en ? "Who Made the Promises?" : "¿Quién Hizo las Promesas?"}
      </SlideTitle>
      {people.map((p, i) => {
        const d = 0.2 + i * 0.3;
        return (
          <g key={p.name}>
            <Card
              x={p.x}
              y={p.y}
              w={320}
              h={154}
              r={16}
              delay={d}
              stroke={p.color}
            >
              <text
                x={p.x + 110}
                y={p.y + 40}
                fill={p.color}
                fontSize="15"
                fontWeight="800"
              >
                {p.name}
              </text>
              <text x={p.x + 110} y={p.y + 60} fill={INK.muted} fontSize="12.5">
                {p.year}
              </text>
            </Card>
            <Reveal from="scale" spring delay={d + 0.15}>
              <circle
                cx={p.x + 56}
                cy={p.y + 46}
                r="30"
                fill={INK.panelHi}
                stroke={p.color}
                strokeWidth="1.5"
              />
            </Reveal>
            {p.icon ? (
              <IconBadge
                icon={p.icon}
                x={p.x + 56}
                y={p.y + 46}
                size={40}
                color={p.color}
                delay={d + 0.25}
                ripple={false}
              />
            ) : (
              <Person
                x={p.x + 56}
                y={p.y + 40}
                s={0.62}
                color={p.color}
                hair={i === 0 ? "hsl(0,0%,80%)" : "hsl(25,20%,25%)"}
                delay={d + 0.25}
              />
            )}
            {/* Speech bubble with the prediction */}
            <Reveal from="up" delay={d + 0.5}>
              <rect
                x={p.x + 20}
                y={p.y + 86}
                width="280"
                height="54"
                rx="12"
                fill={INK.panelHi}
                stroke={p.color}
                strokeOpacity="0.4"
              />
              <path
                d={`M${p.x + 48},${p.y + 86} L${p.x + 56},${p.y + 76} L${p.x + 64},${p.y + 86}`}
                fill={INK.panelHi}
                stroke={p.color}
                strokeOpacity="0.4"
              />
              {p.lines.map((line, li) => (
                <text
                  key={line}
                  x={p.x + 34}
                  y={p.y + 108 + li * 19}
                  fill={INK.body}
                  fontSize="13"
                  fontStyle="italic"
                >
                  {line}
                </text>
              ))}
            </Reveal>
          </g>
        );
      })}
      <FadeText
        x="400"
        y="458"
        textAnchor="middle"
        fill={tone(66)}
        fontSize="14"
        fontWeight="600"
        delay={2}
      >
        {en
          ? "All brilliant scientists — but terrible forecasters"
          : "Todos científicos brillantes — pero terribles pronosticadores"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. The domino effect ───────────── */

function DominoSlide() {
  const { en, tone, reduced } = useDeck();
  const tiles = en
    ? [
        { icon: Megaphone, l: ["Exaggerated", "promises"], color: GOLD },
        { icon: Coins, l: ["Massive", "funding"], color: GREEN },
        { icon: Angry, l: ["No real", "results"], color: ORANGE },
        { icon: TrendingDown, l: ["Disappointment", "& anger"], color: RED },
        { icon: Snowflake, l: ["Funding", "cut = Winter"], color: BLUE },
      ]
    : [
        { icon: Megaphone, l: ["Promesas", "exageradas"], color: GOLD },
        { icon: Coins, l: ["Inversión", "masiva"], color: GREEN },
        { icon: Angry, l: ["Sin resultados", "reales"], color: ORANGE },
        { icon: TrendingDown, l: ["Decepción", "e ira"], color: RED },
        {
          icon: Snowflake,
          l: ["Corte de", "fondos =", "Invierno"],
          color: BLUE,
        },
      ];
  const wave = 1.8;
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "How overpromising destroyed the field"
            : "Cómo la sobrepromesa destruyó el campo"
        }
      >
        {en ? "The Domino Effect" : "El Efecto Dominó"}
      </SlideTitle>
      <DrawLine
        x1={60}
        y1={262}
        x2={740}
        y2={262}
        stroke={INK.stroke}
        strokeWidth="2"
        delay={0.1}
        duration={0.8}
      />
      {tiles.map((t, i) => {
        const x = 140 + i * 130;
        const d = 0.3 + i * 0.2;
        return (
          <g key={t.l.join()}>
            <Reveal from="down" spring delay={d}>
              {/* Each tile is knocked by the previous one, in a repeating chain */}
              <m.g
                animate={reduced ? undefined : { rotate: [0, 0, 14, -3, 0, 0] }}
                transition={{
                  duration: 5,
                  times: [0, 0.02, 0.08, 0.14, 0.2, 1],
                  repeat: Infinity,
                  delay: wave + i * 0.25,
                }}
                style={{ transformOrigin: "100% 100%" }}
              >
                <rect
                  x={x - 56}
                  y="118"
                  width="112"
                  height="144"
                  rx="14"
                  fill={INK.panel}
                  stroke={t.color}
                  strokeWidth="2"
                />
                <circle
                  cx={x}
                  cy="166"
                  r="26"
                  fill={t.color}
                  fillOpacity="0.12"
                />
                <t.icon
                  x={x - 16}
                  y={150}
                  width={32}
                  height={32}
                  color={t.color}
                />
                {t.l.map((line, li) => (
                  <text
                    key={line}
                    x={x}
                    y={(t.l.length > 2 ? 212 : 218) + li * 16}
                    textAnchor="middle"
                    fill={t.color}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {line}
                  </text>
                ))}
              </m.g>
            </Reveal>
            {i < tiles.length - 1 && (
              <Reveal from="fade" delay={d + 0.3}>
                <text
                  x={x + 65}
                  y="196"
                  textAnchor="middle"
                  fill={INK.dim}
                  fontSize="18"
                  fontWeight="800"
                >
                  →
                </text>
              </Reveal>
            )}
          </g>
        );
      })}
      <Card x={110} y={300} w={580} h={96} r={16} delay={1.8} stroke={tone(45)}>
        <text
          x="400"
          y="338"
          textAnchor="middle"
          fill={INK.text}
          fontSize="14.5"
        >
          {en
            ? "This cycle repeated in the 1970s and again in the late 1980s."
            : "Este ciclo se repitió en los 70s y de nuevo a fines de los 80s."}
        </text>
      </Card>
      <FadeText
        x="400"
        y="368"
        textAnchor="middle"
        fill={RED}
        fontSize="14"
        fontWeight="700"
        delay={2.3}
      >
        {en
          ? "Each time, progress was delayed by ~10 years"
          : "Cada vez, el progreso se retrasó ~10 años"}
      </FadeText>
      <Reveal from="scale" delay={2.6}>
        <RefreshCw x={388} y={414} width={24} height={24} color={tone(55)} />
      </Reveal>
    </g>
  );
}

/* ───────────── 5. Are we repeating it? ───────────── */

function RepeatSlide() {
  const { en, tone } = useDeck();
  const panels = [
    {
      x: 60,
      color: RED,
      fill: "hsl(0,40%,6%)",
      title: en ? "Then (1960s-80s)" : "Antes (1960s-80s)",
      lines: en
        ? [
            '"AI will think like us"',
            "Millions invested on hype",
            "No tangible results",
            "Governments pulled out",
          ]
        : [
            '"La IA pensará como nosotros"',
            "Millones invertidos por hype",
            "Sin resultados tangibles",
            "Gobiernos se retiraron",
          ],
    },
    {
      x: 420,
      color: GOLD,
      fill: "hsl(45,40%,6%)",
      title: en ? "Now (2023+)" : "Ahora (2023+)",
      lines: en
        ? [
            '"AGI is right around the corner"',
            "Billions invested on hype",
            "Impressive but limited",
            "Will investors pull out?",
          ]
        : [
            '"AGI a la vuelta de la esquina"',
            "Billones invertidos por hype",
            "Resultados impresionantes",
            "¿Inversores se retirarán?",
          ],
    },
  ];
  const rhyme =
    "M60,400 C150,370 240,430 330,400 C420,370 510,430 600,400 C650,384 700,392 740,400";
  return (
    <g>
      <SlideTitle
        sub={
          en
            ? "The GenAI era: lessons from the past"
            : "La era de GenAI: lecciones del pasado"
        }
      >
        {en ? "Are We Repeating It?" : "¿Lo Estamos Repitiendo?"}
      </SlideTitle>
      {panels.map((p, pi) => {
        const d = 0.2 + pi * 0.4;
        return (
          <g key={p.title}>
            <Card
              x={p.x}
              y={96}
              w={320}
              h={270}
              r={16}
              delay={d}
              stroke={p.color}
              fill={p.fill}
            >
              <circle cx={p.x + 34} cy="126" r="7" fill={p.color} />
              <text
                x={p.x + 172}
                y="132"
                textAnchor="middle"
                fill={p.color}
                fontSize="16"
                fontWeight="800"
              >
                {p.title}
              </text>
            </Card>
            {p.lines.map((t, i) => (
              <g key={t}>
                <Reveal from="scale" spring delay={d + 0.4 + i * 0.2}>
                  <circle
                    cx={p.x + 34}
                    cy={180 + i * 48}
                    r="5"
                    fill={p.color}
                  />
                </Reveal>
                <FadeText
                  x={p.x + 50}
                  y={185 + i * 48}
                  fill={INK.body}
                  fontSize="13"
                  delay={d + 0.45 + i * 0.2}
                >
                  {t}
                </FadeText>
              </g>
            ))}
          </g>
        );
      })}
      {/* Rows rhyme across eras */}
      {[0, 1, 2, 3].map((i) => (
        <DrawLine
          key={i}
          x1={384}
          y1={180 + i * 48}
          x2={416}
          y2={180 + i * 48}
          stroke={tone(45)}
          strokeWidth="1.5"
          strokeDasharray="3 5"
          delay={1.6 + i * 0.15}
          duration={0.4}
        />
      ))}
      <DrawPath
        d={rhyme}
        stroke={tone(55)}
        strokeWidth="2"
        delay={2}
        duration={1.4}
      />
      <FlowDots path={rhyme} count={2} dur={4} r={4} color={GOLD} delay={3} />
      <Reveal from="up" delay={2.6}>
        <Pulse scale={1.12} duration={1.6}>
          <AlertTriangle x={196} y={420} width={22} height={22} color={GOLD} />
        </Pulse>
        <text
          x="420"
          y="438"
          textAnchor="middle"
          fill={GOLD}
          fontSize="15"
          fontWeight="700"
        >
          {en
            ? "History doesn't repeat, but it rhymes"
            : "La historia no se repite, pero rima"}
        </text>
      </Reveal>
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
        x={150}
        y={124}
        dy={50}
        delay={0.4}
        fontSize={14.5}
        items={
          en
            ? [
                {
                  icon: Megaphone,
                  text: "Exaggerated promises create unsustainable expectations",
                  color: GOLD,
                },
                {
                  icon: TrendingDown,
                  text: "When reality doesn't match, backlash is severe",
                  color: RED,
                },
                {
                  icon: Snowflake,
                  text: "Funding cuts can freeze a field for a decade",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "This pattern repeated at least twice in AI history",
                  color: ORANGE,
                },
                {
                  icon: Brain,
                  text: "Critical thinking about AI claims is essential",
                  color: PURPLE,
                },
                {
                  icon: AlertTriangle,
                  text: "Today with GenAI: be excited, but skeptical",
                  color: tone(62),
                },
              ]
            : [
                {
                  icon: Megaphone,
                  text: "Promesas exageradas crean expectativas insostenibles",
                  color: GOLD,
                },
                {
                  icon: TrendingDown,
                  text: "Cuando la realidad no cumple, la reacción es severa",
                  color: RED,
                },
                {
                  icon: Snowflake,
                  text: "Cortes de fondos congelan un campo por una década",
                  color: BLUE,
                },
                {
                  icon: RefreshCw,
                  text: "Este patrón se repitió al menos dos veces en IA",
                  color: ORANGE,
                },
                {
                  icon: Brain,
                  text: "Pensamiento crítico sobre IA es esencial",
                  color: PURPLE,
                },
                {
                  icon: AlertTriangle,
                  text: "Hoy con GenAI: entusiasmo sí, con escepticismo",
                  color: tone(62),
                },
              ]
        }
      />
      <CompleteCTA y={452} />
    </g>
  );
}
