import { m } from "motion/react";
import {
  BarChart3,
  Bot,
  Brain,
  Calendar,
  ClipboardList,
  CloudSun,
  Database,
  FolderOpen,
  Globe,
  Hammer,
  Layers,
  Lightbulb,
  Mail,
  MessageSquare,
  Plane,
  Plug,
  RefreshCw,
  Rocket,
  Ruler,
  Settings,
  User,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon,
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
  NumberedSteps,
  Pulse,
  Reveal,
  SlideTitle,
  Typewriter,
  useDeck,
} from "./kit";

const GREEN = "hsl(140,55%,55%)";
const BLUE = "hsl(220,75%,64%)";
const GOLD = "hsl(45,80%,58%)";
const PURPLE = "hsl(270,60%,66%)";

export function LearnToolCalling() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <LessonDeck
      title="Tool Calling"
      subtitle={en ? "AI generates commands to execute actions" : "La IA genera comandos para ejecutar acciones"}
      hue={25}
      sat={80}
      slides={[WhatSlide, HowSlide, ExamplesSlide, SchemaSlide, ParallelSlide, McpSlide, SummarySlide]}
    />
  );
}

/* ───────────── 0. A sentence becomes JSON, and the JSON turns on a light ───────────── */

function WhatSlide() {
  const { en, tone, reduced, ids } = useDeck();
  const c = tone(62);
  return (
    <g>
      <SlideTitle>{en ? "What is Tool Calling?" : "¿Qué es Tool Calling?"}</SlideTitle>
      <Card x={50} y={82} w={290} h={56} r={12} delay={0.2} stroke={tone(36)} fill={tone(8)}>
        <MessageSquare x={64} y={99} width={22} height={22} color={c} />
      </Card>
      <Typewriter x={96} y={115} fill={INK.text} fontSize="13" text={en ? '"Turn on living room light"' : '"Enciende la luz del salón"'} delay={0.6} />
      <FlowDots path="M344,110 L404,110" count={3} dur={0.9} r={3} color={c} delay={1.4} />
      <Card x={410} y={74} w={230} h={74} r={12} delay={1.2} stroke={tone(45)} fill={INK.bg}>
        <text x="426" y="104" fill={tone(70)} fontSize="12" fontFamily="monospace">
          {'{"action": "light_on",'}
        </text>
        <text x="426" y="126" fill={tone(70)} fontSize="12" fontFamily="monospace">
          {en ? '  "room": "living_room"}' : '  "room": "salon"}'}
        </text>
      </Card>
      <FlowDots path="M644,110 L686,110" count={2} dur={0.8} r={3} color={GOLD} delay={2} />
      {/* The light turns on once the command runs */}
      <m.circle
        cx={720}
        cy={110}
        r={30}
        fill="hsla(45,90%,60%,0.25)"
        filter={`url(#${ids.glowLg})`}
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { opacity: [0, 1, 0.6, 1] }}
        transition={{ delay: 2.2, duration: 2.4, repeat: reduced ? 0 : Infinity, repeatType: "reverse" }}
      />
      <Lightbulb x={704} y={94} width={32} height={32} color={INK.dim} />
      <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.3 }}>
        <Lightbulb x={704} y={94} width={32} height={32} color={GOLD} />
      </m.g>
      <ConceptList
        x={150}
        y={206}
        dy={58}
        delay={1.6}
        items={[
          { icon: Wrench, text: en ? "AI generates structured commands (JSON)" : "La IA genera comandos estructurados (JSON)", color: c },
          { icon: Zap, text: en ? "These commands execute real actions" : "Estos comandos ejecutan acciones reales", color: GOLD },
          { icon: Globe, text: en ? "Can search internet, send emails, buy tickets" : "Puede buscar internet, enviar emails, comprar boletos", color: BLUE },
          { icon: Bot, text: en ? "Transforms the chatbot into an acting agent" : "Transforma al chatbot en un agente que actúa", color: GREEN },
        ]}
      />
    </g>
  );
}

/* ───────────── 1. How it works: steps + the model ⇄ code ⇄ tool loop ───────────── */

function HowSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const loop = "M660,130 L740,290 L580,290 Z";
  const nodes: { x: number; y: number; icon: LucideIcon; label: string; color: string }[] = [
    { x: 660, y: 130, icon: Brain, label: en ? "Model" : "Modelo", color: c },
    { x: 740, y: 290, icon: Settings, label: en ? "Your code" : "Tu código", color: BLUE },
    { x: 580, y: 290, icon: Wrench, label: en ? "Tool" : "Herramienta", color: GREEN },
  ];
  return (
    <g>
      <SlideTitle>{en ? "How Does It Work?" : "¿Cómo funciona?"}</SlideTitle>
      <NumberedSteps
        x={30}
        y={86}
        w={500}
        dy={72}
        fontSize={12}
        items={[
          { icon: ClipboardList, text: en ? "Give the model a list of available tools" : "Se da al modelo una lista de herramientas disponibles" },
          { icon: User, text: en ? "User asks for something requiring a tool" : "El usuario pide algo que requiere una herramienta" },
          { icon: Brain, text: en ? "Model generates JSON with function to call" : "El modelo genera un JSON con la función a llamar" },
          { icon: Settings, text: en ? "Your code executes that function" : "Tu código ejecuta esa función" },
          { icon: MessageSquare, text: en ? "Result is returned to model for its response" : "El resultado se devuelve al modelo para su respuesta" },
        ]}
      />
      <DrawPath d={loop} stroke={tone(34)} strokeWidth="2" strokeDasharray="5 5" delay={1.4} duration={1.2} />
      <FlowDots path={loop} count={3} dur={3.6} r={4} color={tone(68)} delay={2.4} />
      {nodes.map((n, i) => (
        <g key={n.label}>
          <IconBadge icon={n.icon} x={n.x} y={n.y} size={46} color={n.color} delay={1.5 + i * 0.2} />
          {/* The top node's label sits beside it: below, the loop lines would cross it */}
          <FadeText x={i === 0 ? n.x + 38 : n.x} y={i === 0 ? n.y + 4 : n.y + 42} textAnchor={i === 0 ? "start" : "middle"} fill={INK.text} fontSize="12" fontWeight="700" delay={1.7 + i * 0.2}>
            {n.label}
          </FadeText>
        </g>
      ))}
      <FadeText x="716" y="200" fill={INK.muted} fontSize="10.5" fontFamily="monospace" delay={2.2}>
        JSON
      </FadeText>
      <FadeText x="608" y="214" textAnchor="end" fill={INK.muted} fontSize="10.5" delay={2.3}>
        {en ? "result" : "resultado"}
      </FadeText>
      <FadeText x="660" y="356" textAnchor="middle" fill={INK.muted} fontSize="10.5" delay={2.4}>
        {en ? "runs" : "ejecuta"}
      </FadeText>
    </g>
  );
}

/* ───────────── 2. Real examples: request → function ───────────── */

function ExamplesSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const rows: { icon: LucideIcon; text: string; tool: string }[] = [
    { icon: CloudSun, text: en ? "'What's the weather?' → calls weather API" : "'¿Qué clima hace?' → llama API del clima", tool: "get_weather()" },
    { icon: Mail, text: en ? "'Send email to Juan' → calls email API" : "'Envía un email a Juan' → llama API de email", tool: "send_email()" },
    { icon: Plane, text: en ? "'Book a flight to Madrid' → searches flights" : "'Compra un vuelo a Madrid' → busca vuelos", tool: "search_flights()" },
    { icon: BarChart3, text: en ? "'Analyze this Excel' → executes code" : "'Analiza este Excel' → ejecuta código", tool: "run_code()" },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Real Examples" : "Ejemplos Reales"}</SlideTitle>
      {rows.map((r, i) => {
        const y = 84 + i * 86;
        const d = 0.2 + i * 0.25;
        const cy = y + 29;
        return (
          <g key={r.tool}>
            <Card x={50} y={y} w={480} h={58} r={12} delay={d} stroke={tone(25)} />
            <IconBadge icon={r.icon} x={84} y={cy} size={34} color={c} delay={d + 0.1} ripple={false} />
            <FadeText x="114" y={cy + 5} fill={INK.text} fontSize="13.5" delay={d + 0.15}>
              {r.text}
            </FadeText>
            <FlowDots path={`M534,${cy} L580,${cy}`} count={2} dur={0.9} r={3} color={c} delay={d + 0.6} />
            <Reveal delay={d + 0.4} from="left">
              <Pulse scale={1.05} duration={1.8} delay={i * 0.45}>
                <rect x="584" y={cy - 17} width="170" height="34" rx="8" fill={tone(10)} stroke={tone(45)} />
                <text x="669" y={cy + 5} textAnchor="middle" fill={tone(70)} fontSize="12" fontFamily="monospace" fontWeight="700">
                  {r.tool}
                </text>
              </Pulse>
            </Reveal>
          </g>
        );
      })}
      <FadeText x="400" y="456" textAnchor="middle" fill={INK.muted} fontSize="12.5" delay={1.6}>
        OpenAI Function Calling, Claude Tool Use + MCP, Gemini Function Calling
      </FadeText>
    </g>
  );
}

/* ───────────── 3. Tool definition schema, annotated ───────────── */

function CodeLine({ text, x, y, delay }: { text: string; x: number; y: number; delay: number }) {
  const { tone } = useDeck();
  // Color keys and string values: "key": → accent, "value" → green, punctuation → muted
  const parts = text.split(/("[^"]*")/);
  return (
    <FadeText x={x} y={y} fontSize="13" fontFamily="monospace" delay={delay} xmlSpace="preserve">
      {parts.map((p, k) => {
        const isStr = p.startsWith('"');
        const isKey = isStr && (parts[k + 1] ?? "").trimStart().startsWith(":");
        return (
          <tspan key={k} fill={isKey ? tone(70) : isStr ? GREEN : INK.muted}>
            {p}
          </tspan>
        );
      })}
    </FadeText>
  );
}

function SchemaSlide() {
  const { en, tone, reduced } = useDeck();
  const lines = [
    "{",
    '  "name": "get_weather",',
    `  "description": "${en ? "Get weather for a city" : "Obtener clima de una ciudad"}",`,
    '  "parameters": {',
    '    "city": { "type": "string" },',
    '    "units": { "type": "string",',
    '              "enum": ["celsius", "fahrenheit"] }',
    "  }",
    "}",
  ];
  const notes: { line: number; text: string; color: string }[] = [
    { line: 1, text: en ? "Function name" : "Nombre de la función", color: tone(66) },
    { line: 2, text: en ? "When to use it" : "Cuándo usarla", color: GOLD },
    { line: 3, text: en ? "Expected arguments" : "Argumentos que espera", color: BLUE },
    { line: 6, text: en ? "Allowed values" : "Valores permitidos", color: GREEN },
  ];
  const ly = (i: number) => 116 + i * 32;
  return (
    <g>
      <SlideTitle>{en ? "Tool Definition Schema" : "Esquema de Definición de Tools"}</SlideTitle>
      <Card x={50} y={82} w={490} h={316} r={12} delay={0.1} stroke={tone(36)} fill="hsl(0,0%,4%)" />
      {lines.map((ln, i) => (
        <CodeLine key={i} text={ln} x={72} y={ly(i)} delay={0.3 + i * 0.12} />
      ))}
      {!reduced && (
        <m.rect
          x={72}
          y={ly(8) + 10}
          width="9"
          height="3"
          fill={tone(70)}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: 1.5 }}
        />
      )}
      {notes.map((n, k) => {
        const d = 1.6 + k * 0.25;
        const y = ly(n.line) - 4;
        return (
          <g key={n.line}>
            <DrawLine x1={545} y1={y} x2={588} y2={y} stroke={n.color} strokeWidth="1.5" strokeDasharray="3 3" delay={d} duration={0.4} />
            <Reveal delay={d + 0.2} from="left">
              <circle cx="594" cy={y} r="4" fill={n.color} />
              <text x="604" y={y + 4.5} fill={n.color} fontSize="13" fontWeight="700">
                {n.text}
              </text>
            </Reveal>
          </g>
        );
      })}
      <FadeText x="400" y="440" textAnchor="middle" fill={tone(66)} fontSize="14" fontWeight="700" delay={2.6}>
        {en ? "Models understand JSON Schema natively" : "Los modelos entienden JSON Schema nativamente"}
      </FadeText>
    </g>
  );
}

/* ───────────── 4. Parallel tool calls: one prompt, two tools at once ───────────── */

function ParallelSlide() {
  const { en, tone, reduced } = useDeck();
  const c = tone(62);
  const forks = ["M254,125 C292,125 292,100 330,100", "M254,125 C292,125 292,170 330,170"];
  const joins = ["M504,100 C542,100 542,125 580,125", "M504,170 C542,170 542,125 580,125"];
  const tools: { icon: LucideIcon; name: string; y: number }[] = [
    { icon: CloudSun, name: "get_weather()", y: 78 },
    { icon: Utensils, name: "book_table()", y: 148 },
  ];
  return (
    <g>
      <SlideTitle>{en ? "Parallel Tool Calls" : "Llamadas Paralelas"}</SlideTitle>
      <Card x={40} y={92} w={210} h={66} r={12} delay={0.2} stroke={tone(36)} fill={tone(8)}>
        <MessageSquare x={54} y={113} width={22} height={22} color={c} />
        <text x="86" y="120" fill={INK.text} fontSize="12">
          {en ? "“Weather in Madrid" : "“Clima en Madrid Y"}
        </text>
        <text x="86" y="138" fill={INK.text} fontSize="12">
          {en ? "AND book a table”" : "reserva restaurante”"}
        </text>
      </Card>
      {[...forks, ...joins].map((p, k) => (
        <g key={p}>
          <DrawPath d={p} stroke={tone(34)} strokeWidth="2" delay={0.6 + (k >= 2 ? 0.6 : 0)} duration={0.5} />
          <FlowDots path={p} count={2} dur={1.2} r={3} color={k >= 2 ? GREEN : c} delay={1.4 + (k >= 2 ? 1.2 : 0)} />
        </g>
      ))}
      {tools.map((t, i) => (
        <g key={t.name}>
          <Card x={330} y={t.y} w={174} h={44} r={10} delay={0.8 + i * 0.1} stroke={tone(45)} fill={INK.panel}>
            <t.icon x={342} y={t.y + 8} width={18} height={18} color={c} />
            <text x="368" y={t.y + 22} fill={tone(72)} fontSize="11.5" fontFamily="monospace" fontWeight="700">
              {t.name}
            </text>
          </Card>
          {/* Both progress bars fill at the same time */}
          <rect x={342} y={t.y + 33} width={150} height={4} rx={2} fill={INK.panelHi} />
          <m.rect
            x={342}
            y={t.y + 33}
            height={4}
            rx={2}
            fill={GREEN}
            initial={{ width: 0 }}
            animate={reduced ? { width: 150 } : { width: [0, 150, 150] }}
            transition={reduced ? { delay: 1.4 } : { duration: 2.6, times: [0, 0.6, 1], repeat: Infinity, delay: 1.4 }}
          />
        </g>
      ))}
      <Card x={580} y={92} w={180} h={66} r={12} delay={1.6} stroke={GREEN} fill={INK.panel}>
        <Bot x={594} y={113} width={22} height={22} color={GREEN} />
        <text x="626" y="121" fill={INK.text} fontSize="12" fontWeight="700">
          {en ? "Combined" : "Respuesta"}
        </text>
        <text x="626" y="139" fill={INK.text} fontSize="12" fontWeight="700">
          {en ? "answer" : "combinada"}
        </text>
      </Card>
      <ConceptList
        x={110}
        y={232}
        dy={40}
        delay={1.8}
        fontSize={13.5}
        badge={28}
        stagger={0.12}
        items={[
          { icon: Layers, text: en ? "A single prompt can require multiple tools" : "Un solo prompt puede requerir múltiples herramientas", color: c },
          { icon: Zap, text: en ? "'Weather in Madrid AND book restaurant' → 2 calls" : "'Clima en Madrid Y reserva restaurante' → 2 calls", color: GOLD },
          { icon: RefreshCw, text: en ? "Execute in parallel for speed" : "Se ejecutan en paralelo para mayor velocidad", color: GREEN },
          { icon: ClipboardList, text: en ? "Results combine in the final response" : "Resultados se combinan en la respuesta final", color: BLUE },
          { icon: Brain, text: en ? "Model decides how many tools it needs" : "El modelo decide cuántas herramientas necesita", color: PURPLE },
          { icon: Lightbulb, text: en ? "OpenAI, Anthropic and Google APIs support it" : "Las APIs de OpenAI, Anthropic y Google lo soportan", color: c },
        ]}
      />
    </g>
  );
}

/* ───────────── 5. MCP: one standard plug between AI and tools ───────────── */

function McpSlide() {
  const { en, tone } = useDeck();
  const c = tone(62);
  const tools: { icon: LucideIcon; x: number }[] = [
    { icon: Database, x: 585 },
    { icon: Mail, x: 640 },
    { icon: Calendar, x: 695 },
    { icon: FolderOpen, x: 750 },
  ];
  return (
    <g>
      <SlideTitle>MCP (Model Context Protocol)</SlideTitle>
      <ConceptList
        x={66}
        y={112}
        dy={58}
        delay={0.3}
        fontSize={13}
        items={[
          { icon: Plug, text: en ? "Standard protocol to connect AI with tools" : "Protocolo estándar para conectar IA con herramientas", color: c },
          { icon: Hammer, text: en ? "Created by Anthropic, adopted by the industry" : "Creado por Anthropic, adoptado por la industria", color: GOLD },
          { icon: RefreshCw, text: en ? "One MCP server = many tools available" : "Un servidor MCP = muchas herramientas disponibles", color: GREEN },
          { icon: Globe, text: en ? "Any app can expose tools via MCP" : "Cualquier app puede exponer herramientas via MCP", color: BLUE },
          { icon: Ruler, text: en ? "Standardizes: don't reinvent the wheel per integration" : "Estandariza: no reinventar la rueda por cada integración", color: PURPLE },
          { icon: Rocket, text: en ? "The USB-C of AI tools" : "El USB-C de las herramientas de IA", color: c },
        ]}
      />
      <IconBadge icon={Bot} x={670} y={118} size={50} color={BLUE} delay={0.6} />
      <FadeText x="670" y="164" textAnchor="middle" fill={INK.muted} fontSize="11" delay={0.8}>
        {en ? "AI app" : "App de IA"}
      </FadeText>
      <DrawLine x1={670} y1={172} x2={670} y2={220} stroke={tone(40)} strokeWidth="2" delay={1} duration={0.4} />
      <FlowDots path="M670,172 L670,220" count={2} dur={0.9} r={3} color={BLUE} delay={1.4} />
      <Card x={616} y={222} w={108} h={54} r={14} delay={1.1} stroke={c} fill={tone(10)} glow>
        <Plug x={630} y={237} width={24} height={24} color={c} />
        <text x="662" y="255" fill={INK.text} fontSize="15" fontWeight="900">
          MCP
        </text>
      </Card>
      {tools.map((t, i) => {
        const path = `M670,278 L${t.x},352`;
        return (
          <g key={t.x}>
            <DrawLine x1={670} y1={278} x2={t.x} y2={352} stroke={tone(32)} strokeWidth="1.5" delay={1.5 + i * 0.1} duration={0.4} />
            <FlowDots path={path} count={1} dur={1.1} r={2.6} color={c} delay={2 + i * 0.2} />
            <IconBadge icon={t.icon} x={t.x} y={372} size={38} color={GREEN} delay={1.7 + i * 0.12} ripple={false} />
          </g>
        );
      })}
      <FadeText x="670" y="420" textAnchor="middle" fill={INK.muted} fontSize="11" delay={2.2}>
        {en ? "MCP servers:" : "Servidores MCP:"}
      </FadeText>
      <FadeText x="670" y="437" textAnchor="middle" fill={INK.muted} fontSize="11" delay={2.3}>
        {en ? "files, email, calendar…" : "archivos, email, agenda…"}
      </FadeText>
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
      <Card x={60} y={74} w={680} h={350} r={20} delay={0.1} fill={tone(6, 0.85)} />
      <ConceptList
        x={108}
        y={124}
        dy={60}
        delay={0.4}
        fontSize={15}
        items={[
          { icon: Wrench, text: en ? "AI generates commands to execute actions" : "La IA genera comandos para ejecutar acciones", color: c },
          { icon: ClipboardList, text: en ? "Structured output in JSON Schema" : "Output estructurado en JSON Schema", color: GOLD },
          { icon: Globe, text: en ? "Connects AI with the real world" : "Conecta la IA con el mundo real", color: BLUE },
          { icon: Plug, text: en ? "MCP standardizes integrations" : "MCP estandariza las integraciones", color: PURPLE },
          { icon: Bot, text: en ? "Foundation of AI agents" : "Base de los agentes de IA", color: GREEN },
        ]}
      />
      <CompleteCTA y={462} />
    </g>
  );
}
