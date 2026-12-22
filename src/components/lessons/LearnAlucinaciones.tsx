import { m } from "./kit/motion";
import { CalendarX, CircleHelp, Dices, FileX, Gavel, Library, Plane, Quote, Scale, ShieldCheck, Telescope, TriangleAlert, UserCheck, VolumeX, Wrench } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Card,
  ChatBubble,
  CompleteCTA,
  ConceptList,
  CountUp,
  FadeText,
  GrowBar,
  IconBadge,
  IconCardGrid,
  INK,
  LessonDeck,
  NumberedSteps,
  Person,
  Reveal,
  Robot,
  SlideTitle,
  SPRING,
  useDeck,
  wrapWords,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(215,75%,66%)";
const GOLD = "hsl(45,80%,58%)";
const PURPLE = "hsl(270,60%,70%)";
const ORANGE = "hsl(25,85%,60%)";

export function LearnAlucinaciones() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title={en ? "Hallucinations" : "Alucinaciones"}
      subtitle={en ? "When the AI makes things up with total confidence" : "Cuando la IA inventa con total seguridad"}
      hue={0}
      sat={70}
      slides={[WhatSlide, WhySlide, ExamSlide, TypesSlide, CasesSlide, ReduceSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. A confident answer about a book that does not exist ───────────── */

function WhatSlide() {
  const { en, tone } = useDeck();
  const c = tone(64);
  return (
    <g>
      <SlideTitle>{en ? "What Is a Hallucination?" : "¿Qué Es una Alucinación?"}</SlideTitle>
      <Person x={84} y={134} s={0.95} color="hsl(205,45%,40%)" delay={0.2} />
      <ChatBubble x={140} y={96} w={450} text={en ? "Who wrote the novel “The Tides of Lirondel”?" : "¿Quién escribió la novela «Las mareas de Lirondel»?"} color="hsl(215,40%,30%)" delay={0.5} fontSize={13.5} />
      <Robot x={716} y={220} s={0.95} color={c} delay={0.9} />
      <ChatBubble x={660} y={178} w={450} side="right" text={en ? "A writer from Lisbon, in 1987. It won two awards." : "Una escritora de Lisboa, en 1987. Ganó dos premios."} color="hsl(0,40%,28%)" delay={1.6} fontSize={13.5} />
      <m.g initial={{ opacity: 0, scale: 2.2, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: -6 }} transition={{ ...SPRING, delay: 3 }}>
        <rect x="236" y="238" width="268" height="44" rx="8" fill="hsl(0,60%,12%)" stroke={c} strokeWidth="2.5" />
        <text x="370" y="266" textAnchor="middle" fill={tone(74)} fontSize="16" fontWeight="900">
          {en ? "THAT NOVEL ISN'T REAL" : "ESA NOVELA NO EXISTE"}
        </text>
      </m.g>
      <ConceptList
        x={150}
        y={324}
        dy={46}
        delay={3.3}
        stagger={0.35}
        fontSize={14.5}
        badge={32}
        items={[
          { icon: TriangleAlert, text: en ? "It sounds right, but it's false or has nothing behind it" : "Suena bien, pero es falso o no tiene respaldo", color: c },
          { icon: VolumeX, text: en ? "It doesn't warn you: it uses the same confident tone" : "No avisa: usa el mismo tono seguro de siempre", color: GOLD },
          { icon: CircleHelp, text: en ? "It isn't lying: it doesn't know it is wrong" : "No miente a propósito: no sabe que se equivoca", color: BLUE },
        ]}
      />
      <FadeText x="400" y="464" textAnchor="middle" fill={INK.dim} fontSize="12" delay={4.2}>
        {en ? "Book invented for this example" : "Libro inventado para este ejemplo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 1. Why: it looks for the plausible word ───────────── */

function WhySlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const opts = [
    { t: en ? "March" : "marzo", p: 22 },
    { t: en ? "May" : "mayo", p: 19 },
    { t: en ? "October" : "octubre", p: 17 },
    { t: en ? "“I don't know”" : "«no lo sé»", p: 2 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Why Does It Happen?" : "¿Por Qué Ocurre?"}</SlideTitle>
      <Card x={50} y={78} w={700} h={56} r={14} delay={0.2} stroke={tone(40)} />
      <FadeText x="400" y="112" textAnchor="middle" fill={INK.text} fontSize="15" fontWeight="700" delay={0.4}>
        {en ? "“That little-known poet was born in the month of ____”" : "«Esa poeta poco conocida nació en el mes de ____»"}
      </FadeText>
      {opts.map((o, i) => {
        const y = 156 + i * 46;
        const d = 0.7 + i * 0.25;
        const w = o.p * 14;
        const last = i === opts.length - 1;
        const color = last ? GREEN : i === 0 ? c : INK.dim;
        return (
          <g key={o.t}>
            <FadeText x="236" y={y + 22} textAnchor="end" fill={last ? GREEN : INK.text} fontSize="14" fontWeight="700" delay={d}>
              {o.t}
            </FadeText>
            <GrowBar x={250} y={y} w={w} h={32} r={7} fill={color} delay={d + 0.1} duration={1} />
            <CountUp x={262 + w} y={y + 22} fill={INK.text} fontSize="14.5" fontWeight="800" to={o.p} suffix="%" delay={d + 0.1} duration={1} />
          </g>
        );
      })}
      {!reduced && (
        <m.rect x="244" y="150" width="380" height="44" rx="11" fill="none" stroke={c} strokeWidth="2" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1] }} transition={{ duration: 2.4, delay: 2.2, repeat: Infinity, repeatType: "reverse" }} />
      )}
      <FadeText x="640" y="177" fill={c} fontSize="13" fontWeight="800" delay={2.2}>
        {en ? "← it picks" : "← elige"}
      </FadeText>
      <FadeText x="400" y="356" textAnchor="middle" fill={INK.dim} fontSize="12" delay={2}>
        {en ? "Illustrative figures" : "Cifras ilustrativas"}
      </FadeText>
      <ConceptList
        x={130}
        y={390}
        dy={44}
        delay={2.6}
        stagger={0.4}
        fontSize={14.5}
        badge={32}
        items={[
          { icon: Dices, text: en ? "It looks for the most plausible word, not for the truth" : "Busca la palabra más probable, no la verdad", color: GOLD },
          { icon: CalendarX, text: en ? "It fails most on rare facts it barely saw in training" : "Falla más en datos raros que apenas vio al entrenar", color: PURPLE },
        ]}
      />
    </g>
  );
}

/* ───────────── 2. The exam that rewards guessing ───────────── */

function ExamSlide() {
  const { en, tone } = useDeck();
  const c = tone(60);
  const models = [
    { name: "o4-mini", parts: [24, 75, 1] },
    { name: "gpt-5-thinking-mini", parts: [22, 26, 52] },
  ];
  const colors = [GREEN, c, "hsl(215,20%,50%)"];
  const legend = en ? ["Right", "Wrong", "“I don't know”"] : ["Acierta", "Falla", "«No lo sé»"];
  return (
    <g>
      <SlideTitle sub={en ? "“When's my birthday?” asks someone it doesn't know" : "«¿Cuándo es mi cumpleaños?», pregunta alguien a quien no conoce"}>{en ? "The Exam That Rewards Guessing" : "El Examen Que Premia Adivinar"}</SlideTitle>
      {[
        { x: 50, icon: Dices, t: en ? "Says any date" : "Dice una fecha cualquiera", r: en ? "1 in 365 chance of a point" : "1 entre 365 de ganar un punto", color: GOLD },
        { x: 410, icon: CircleHelp, t: en ? "Says “I don't know”" : "Dice «no lo sé»", r: en ? "0 points, always" : "0 puntos, siempre", color: "hsl(215,45%,70%)" },
      ].map((o, i) => (
        <g key={o.t}>
          <Card x={o.x} y={98} w={340} h={74} r={14} delay={0.2 + i * 0.4} stroke={o.color} />
          <IconBadge icon={o.icon} x={o.x + 40} y={135} size={40} color={o.color} delay={0.3 + i * 0.4} />
          <FadeText x={o.x + 74} y="130" fill={INK.text} fontSize="14" fontWeight="700" delay={0.4 + i * 0.4}>
            {o.t}
          </FadeText>
          <FadeText x={o.x + 74} y="152" fill={o.color} fontSize="13" delay={0.5 + i * 0.4}>
            {o.r}
          </FadeText>
        </g>
      ))}
      <FadeText x="400" y="204" textAnchor="middle" fill={INK.body} fontSize="14" delay={1.2}>
        {en ? "If tests only count right answers, models learn to guess" : "Si los tests solo cuentan aciertos, los modelos aprenden a adivinar"}
      </FadeText>
      {legend.map((l, i) => (
        <Reveal key={l} delay={1.5 + i * 0.1}>
          <rect x={232 + i * 130} y="228" width="14" height="14" rx="4" fill={colors[i]} />
          <text x={254 + i * 130} y="240" fill={INK.body} fontSize="13">
            {l}
          </text>
        </Reveal>
      ))}
      {models.map((md, i) => {
        const y = 258 + i * 60;
        const d = 1.7 + i * 0.6;
        const k = 5.2;
        const xs = [0, md.parts[0], md.parts[0] + md.parts[1]];
        return (
          <g key={md.name}>
            <FadeText x="204" y={y + 28} textAnchor="end" fill={INK.text} fontSize="13" fontWeight="700" delay={d}>
              {md.name}
            </FadeText>
            {md.parts.map((p, j) => (
              <g key={j}>
                <GrowBar x={218 + xs[j] * k} y={y} w={p * k} h={44} r={4} fill={colors[j]} delay={d + 0.1 + j * 0.35} duration={0.7} />
                {p > 5 && (
                  <FadeText x={218 + (xs[j] + p / 2) * k} y={y + 28} textAnchor="middle" fill="hsl(0,0%,8%)" fontSize="15" fontWeight="900" delay={d + 0.5 + j * 0.35}>
                    {`${p}%`}
                  </FadeText>
                )}
              </g>
            ))}
            {md.parts[2] <= 5 && (
              <FadeText x="744" y={y + 28} fill={INK.body} fontSize="13" fontWeight="700" delay={d + 1.2}>
                {`${md.parts[2]}%`}
              </FadeText>
            )}
          </g>
        );
      })}
      <FadeText x="400" y="392" textAnchor="middle" fill={INK.muted} fontSize="12" delay={3}>
        {en ? "SimpleQA test, difficult factual questions · OpenAI, September 2025" : "Prueba SimpleQA, preguntas difíciles sobre datos · OpenAI, septiembre de 2025"}
      </FadeText>
      <FadeText x="400" y="436" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={3.4}>
        {en ? "Almost as many right answers, but nearly three times the mistakes" : "Aciertan casi lo mismo, pero uno se equivoca casi el triple"}
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Types ───────────── */

function TypesSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "What They Look Like" : "Qué Forma Tienen"}</SlideTitle>
      <IconCardGrid
        x={45}
        y={84}
        w={347}
        h={150}
        gapX={16}
        gapY={16}
        delay={0.2}
        stagger={0.45}
        fontSize={13.5}
        items={[
          { icon: CalendarX, title: en ? "Made-up facts" : "Datos inventados", text: en ? "Dates, figures or biographies that sound right and aren't" : "Fechas, cifras o biografías que suenan bien y no son ciertas", color: tone(66) },
          { icon: Quote, title: en ? "Fake citations" : "Citas falsas", text: en ? "Studies, court rulings or links that never existed" : "Estudios, sentencias o enlaces que nunca existieron", color: GOLD },
          { icon: FileX, title: en ? "Betrays the source" : "Traiciona la fuente", text: en ? "You give it a document and it says something else" : "Le das un documento y dice algo que ahí no está", color: PURPLE },
          { icon: TriangleAlert, title: en ? "Goes along with you" : "Te sigue la corriente", text: en ? "Your question has a mistake and it answers as if it didn't" : "Tu pregunta trae un error y responde como si nada", color: ORANGE },
        ]}
      />
      <FadeText x="400" y="444" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={2.4}>
        {en ? "The more precise the detail, the more it deserves a check" : "Cuanto más preciso es el detalle, más conviene comprobarlo"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Real cases ───────────── */

function CasesSlide() {
  const { en, tone } = useDeck();
  const cases = [
    {
      icon: Telescope,
      date: en ? "February 2023" : "Febrero de 2023",
      name: "Google Bard",
      text: en ? "Its launch ad got a fact about the James Webb telescope wrong" : "En su anuncio falló un dato sobre el telescopio James Webb",
      big: en ? "−$100 billion" : "−$100,000M",
      small: en ? "in market value, in one day" : "en bolsa, en un solo día",
      color: BLUE,
    },
    {
      icon: Gavel,
      date: en ? "June 2023" : "Junio de 2023",
      name: "Mata v. Avianca",
      text: en ? "Lawyers in New York filed court rulings made up by ChatGPT" : "Abogados de Nueva York citaron sentencias inventadas por ChatGPT",
      big: "$5,000",
      small: en ? "fine from the judge" : "de multa del juez",
      color: GOLD,
    },
    {
      icon: Plane,
      date: en ? "February 2024" : "Febrero de 2024",
      name: "Air Canada",
      text: en ? "Its chatbot promised a refund that the rules did not allow" : "Su chatbot prometió un reembolso que las normas no permitían",
      big: "C$812",
      small: en ? "the airline had to pay" : "tuvo que pagar la aerolínea",
      color: ORANGE,
    },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Real Cases" : "Casos Reales"}</SlideTitle>
      {cases.map((k, i) => {
        const x = 34 + i * 249;
        const cx = x + 117;
        const d = 0.2 + i * 0.6;
        return (
          <g key={k.name}>
            <Card x={x} y={80} w={234} h={328} r={16} delay={d} stroke={k.color} />
            <IconBadge icon={k.icon} x={cx} y={122} size={54} color={k.color} delay={d + 0.1} />
            <FadeText x={cx} y="172" textAnchor="middle" fill={INK.muted} fontSize="12" delay={d + 0.2}>
              {k.date}
            </FadeText>
            <FadeText x={cx} y="195" textAnchor="middle" fill={k.color} fontSize="16" fontWeight="800" delay={d + 0.25}>
              {k.name}
            </FadeText>
            {wrapWords(k.text, 25).map((l, n) => (
              <FadeText key={l} x={cx} y={224 + n * 20} textAnchor="middle" fill={INK.body} fontSize="13" delay={d + 0.35 + n * 0.08}>
                {l}
              </FadeText>
            ))}
            <Reveal delay={d + 0.9} from="scale" spring>
              <text x={cx} y="352" textAnchor="middle" fill={INK.text} fontSize="24" fontWeight="900">
                {k.big}
              </text>
            </Reveal>
            <FadeText x={cx} y="378" textAnchor="middle" fill={INK.muted} fontSize="11" delay={d + 1.1}>
              {k.small}
            </FadeText>
          </g>
        );
      })}
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(70)} fontSize="14" fontWeight="700" delay={2.6}>
        {en ? "Whoever uses the answer is responsible for it, not the AI" : "Quien usa la respuesta responde por ella, no la IA"}
      </FadeText>
    </g>
  );
}

/* ───────────── 5. How to reduce them ───────────── */

function ReduceSlide() {
  const { en, tone } = useDeck();
  return (
    <g>
      <SlideTitle>{en ? "How to Reduce Them" : "Cómo Reducirlas"}</SlideTitle>
      <NumberedSteps
        x={90}
        y={80}
        w={620}
        h={52}
        dy={65}
        delay={0.2}
        stagger={0.35}
        fontSize={14}
        items={[
          { icon: Library, text: en ? "Give it the sources: that is RAG, up next" : "Dale las fuentes: eso es RAG, lo que viene ahora" },
          { icon: CircleHelp, text: en ? "Allow it to say “I don't know”, and ask it to" : "Permítele decir «no lo sé», y pídeselo" },
          { icon: Quote, text: en ? "Ask for quotes and links, and open them" : "Pide citas y enlaces, y ábrelos" },
          { icon: Wrench, text: en ? "Let it use tools for math and recent facts" : "Que use herramientas para cálculos y datos recientes" },
          { icon: UserCheck, text: en ? "Have a person review what matters: health, law, money" : "Que una persona revise lo delicado: salud, leyes, dinero" },
        ]}
      />
      <FadeText x="400" y="446" textAnchor="middle" fill={tone(70)} fontSize="14.5" fontWeight="700" delay={2.6}>
        {en ? "They can be reduced a lot, but not eliminated" : "Se pueden reducir mucho, pero no eliminar"}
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
          { icon: TriangleAlert, text: en ? "A false answer said with total confidence" : "Una respuesta falsa dicha con total seguridad", color: tone(64) },
          { icon: Dices, text: en ? "The model looks for what's plausible, not what's true" : "El modelo busca lo probable, no lo verdadero", color: GOLD },
          { icon: Scale, text: en ? "Tests that reward guessing make it worse" : "Los tests que premian adivinar lo empeoran", color: PURPLE },
          { icon: Quote, text: en ? "Be wary of exact figures, quotes and links" : "Desconfía de cifras, citas y enlaces exactos", color: ORANGE },
          { icon: Library, text: en ? "Sources, tools and “I don't know” reduce them" : "Fuentes, herramientas y «no lo sé» las reducen", color: BLUE },
          { icon: ShieldCheck, text: en ? "What matters is always checked by a person" : "Lo importante lo revisa siempre una persona", color: GREEN },
        ]}
      />
      <CompleteCTA y={466} />
    </g>
  );
}
