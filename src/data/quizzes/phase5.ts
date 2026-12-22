import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "5-0-0": [
    {
      es: {
        ask: "¿Por qué se dividen los documentos en chunks?",
        options: [
          "Para darle a la IA solo lo relevante",
          "Para que ocupen menos espacio en disco",
          "Para poder traducirlos más rápido",
        ],
        why: "El RAG busca los fragmentos útiles, no el documento entero.",
      },
      en: {
        ask: "Why are documents split into chunks?",
        options: [
          "To give the AI only what is relevant",
          "To take up less disk space",
          "To translate them faster",
        ],
        why: "RAG looks for the useful pieces, not the whole document.",
      },
    },
    {
      es: {
        ask: "¿Dónde corta el chunking semántico?",
        options: [
          "Donde cambia el tema",
          "Cada 500 caracteres",
          "Al final de cada página",
        ],
        why: "Así cada chunk tiene sentido por sí solo. Es el mejor método, aunque el más costoso.",
      },
      en: {
        ask: "Where does semantic chunking cut?",
        options: [
          "Where the topic changes",
          "Every 500 characters",
          "At the end of each page",
        ],
        why: "That way each chunk makes sense on its own. It is the best method, though the most expensive.",
      },
    },
    {
      es: {
        ask: "¿Para qué se superponen los chunks (overlap)?",
        options: [
          "Para no partir una idea por la mitad",
          "Para guardar menos chunks en total",
          "Para detectar textos duplicados",
        ],
        why: "Lo que cae en el límite queda en los dos chunks. Lo típico es un 10-20%.",
      },
      en: {
        ask: "Why do chunks overlap?",
        options: [
          "To avoid cutting an idea in half",
          "To store fewer chunks in total",
          "To detect duplicate texts",
        ],
        why: "Whatever falls on the boundary stays in both chunks. 10-20% is typical.",
      },
    },
  ],
  "5-0-1": [
    {
      es: {
        ask: "¿Qué es el grounding?",
        options: [
          "Basar la respuesta en fuentes reales",
          "Entrenar el modelo con más datos",
          "Pedirle al modelo que sea más breve",
        ],
        why: "Y citarlas, para que puedas abrir la fuente y comprobarlo.",
      },
      en: {
        ask: "What is grounding?",
        options: [
          "Basing the answer on real sources",
          "Training the model with more data",
          "Asking the model to be briefer",
        ],
        why: "And citing them, so you can open the source and check.",
      },
    },
    {
      es: {
        ask: "Las fuentes no contienen la respuesta. ¿Qué debe hacer el modelo?",
        options: [
          "Decir que no lo sabe",
          "Contestar con lo que recuerde",
          "Citar la fuente más parecida",
        ],
        why: "Si rellena los huecos con lo que le suena, se pierde el anclaje.",
      },
      en: {
        ask: "The sources do not contain the answer. What should the model do?",
        options: [
          "Say that it does not know",
          "Answer with what it remembers",
          "Cite the most similar source",
        ],
        why: "If it fills the gaps with whatever sounds right, the grounding is lost.",
      },
    },
    {
      es: {
        ask: "¿Elimina el grounding las alucinaciones?",
        options: [
          "No, pero las reduce mucho",
          "Sí, desaparecen por completo",
          "No, no cambia casi nada",
        ],
        why: "Por eso sigue siendo útil comprobar las citas.",
      },
      en: {
        ask: "Does grounding eliminate hallucinations?",
        options: [
          "No, but it reduces them a lot",
          "Yes, they disappear completely",
          "No, it changes almost nothing",
        ],
        why: "That is why it is still worth checking the citations.",
      },
    },
  ],
  "5-0-2": [
    {
      es: {
        ask: "¿Por qué cuesta tanto detectar una alucinación?",
        options: [
          "Suena igual de segura que un acierto",
          "El modelo la oculta a propósito",
          "Solo aparece en textos muy largos",
        ],
        why: "El modelo no miente: tampoco sabe que se equivoca.",
      },
      en: {
        ask: "Why is a hallucination so hard to spot?",
        options: [
          "It sounds as confident as a correct answer",
          "The model hides it on purpose",
          "It only appears in very long texts",
        ],
        why: "The model is not lying: it does not know it is wrong either.",
      },
    },
    {
      es: {
        ask: "¿Por qué aprenden los modelos a adivinar?",
        options: [
          "Muchos tests no premian el «no lo sé»",
          "Adivinar gasta menos energía",
          "Se lo piden los usuarios",
        ],
        why: "Si callar siempre vale 0 puntos, arriesgar sale a cuenta, como en un examen.",
      },
      en: {
        ask: "Why do models learn to guess?",
        options: [
          "Many tests don't reward “I don't know”",
          "Guessing uses less energy",
          "Users ask them to",
        ],
        why: "If staying silent is always worth 0 points, taking a guess pays off, as in an exam.",
      },
    },
    {
      es: {
        ask: "La IA te da una sentencia judicial con número y fecha. ¿Qué haces?",
        options: [
          "Buscarla en la fuente original",
          "Fiarte, porque es muy precisa",
          "Preguntarle a la IA si está segura",
        ],
        why: "Unos abogados de Nueva York no lo hicieron y pagaron una multa de $5,000.",
      },
      en: {
        ask: "The AI gives you a court ruling with a number and a date. What do you do?",
        options: [
          "Look it up in the original source",
          "Trust it, because it is very precise",
          "Ask the AI whether it is sure",
        ],
        why: "Some New York lawyers didn't, and they paid a $5,000 fine.",
      },
    },
  ],
  "5-1-0": [
    {
      es: {
        ask: "¿Qué produce el modelo cuando quiere usar una herramienta?",
        options: [
          "Un JSON con la función y sus datos",
          "El resultado ya listo de la acción",
          "Un programa nuevo para cada caso",
        ],
        why: "Es una petición estructurada, como «enciende la luz, en el salón».",
      },
      en: {
        ask: "What does the model produce when it wants to use a tool?",
        options: [
          "A JSON with the function and its data",
          "The finished result of the action",
          "A new program for each case",
        ],
        why: "It is a structured request, such as “turn on the light, in the living room”.",
      },
    },
    {
      es: {
        ask: "¿Quién ejecuta la función?",
        options: [
          "Tu código",
          "El propio modelo",
          "El usuario, a mano",
        ],
        why: "El modelo solo la pide. Tu código la ejecuta y le devuelve el resultado.",
      },
      en: {
        ask: "Who runs the function?",
        options: [
          "Your code",
          "The model itself",
          "The user, by hand",
        ],
        why: "The model only asks for it. Your code runs it and sends back the result.",
      },
    },
    {
      es: {
        ask: "¿Qué aporta MCP?",
        options: [
          "Un estándar para conectar herramientas",
          "Un modelo más rápido y barato",
          "Un buscador propio para la IA",
        ],
        why: "Como el USB-C: una sola forma de conectar en vez de una integración por cada app.",
      },
      en: {
        ask: "What does MCP bring?",
        options: [
          "A standard for connecting tools",
          "A faster, cheaper model",
          "A search engine just for AI",
        ],
        why: "Like USB-C: a single way to connect instead of one integration per app.",
      },
    },
  ],
  "5-1-1": [
    {
      es: {
        ask: "¿Qué hace un agente enrutador?",
        options: [
          "Manda cada pregunta al modelo adecuado",
          "Pide la respuesta a todos los modelos",
          "Conecta el modelo a la red wifi",
        ],
        why: "Es un modelo pequeño y barato que clasifica antes de responder.",
      },
      en: {
        ask: "What does a router agent do?",
        options: [
          "It sends each question to the right model",
          "It asks every model for the answer",
          "It connects the model to the wifi network",
        ],
        why: "It is a small, cheap model that classifies before answering.",
      },
    },
    {
      es: {
        ask: "¿De dónde sale el ahorro?",
        options: [
          "Lo simple va a un modelo barato",
          "Todas las respuestas se acortan",
          "Los modelos grandes se eliminan",
        ],
        why: "«¿Cuánto es 2+2?» no necesita el modelo más potente.",
      },
      en: {
        ask: "Where do the savings come from?",
        options: [
          "Simple questions go to a cheap model",
          "Every answer is made shorter",
          "Large models are removed",
        ],
        why: "“What is 2+2?” does not need the most powerful model.",
      },
    },
    {
      es: {
        ask: "El router no logra clasificar una pregunta. ¿Cuál es el plan de respaldo?",
        options: [
          "Enviarla al modelo más capaz",
          "Enviarla al modelo más barato",
          "Pedir que la escriban de nuevo",
        ],
        why: "Ante la duda, se paga un poco más para no arriesgar la calidad.",
      },
      en: {
        ask: "The router cannot classify a question. What is the fallback?",
        options: [
          "Send it to the most capable model",
          "Send it to the cheapest model",
          "Ask the user to write it again",
        ],
        why: "When in doubt, you pay a bit more rather than risk quality.",
      },
    },
  ],
  "5-1-2": [
    {
      es: {
        ask: "¿Qué es la orquestación de agentes?",
        options: [
          "Coordinar varios, cada uno con su rol",
          "Entrenar un único agente gigante",
          "Copiar un agente en varios servidores",
        ],
        why: "Uno investiga, otro escribe, otro revisa: como un equipo.",
      },
      en: {
        ask: "What is agent orchestration?",
        options: [
          "Coordinating several, each with a role",
          "Training a single giant agent",
          "Copying one agent onto several servers",
        ],
        why: "One researches, another writes, another reviews: like a team.",
      },
    },
    {
      es: {
        ask: "¿Qué inconveniente tiene el patrón secuencial?",
        options: [
          "Es lento",
          "Es impredecible",
          "Es muy complejo",
        ],
        why: "Cada agente espera al anterior. A cambio, es simple y predecible.",
      },
      en: {
        ask: "What is the drawback of the sequential pattern?",
        options: [
          "It is slow",
          "It is unpredictable",
          "It is very complex",
        ],
        why: "Each agent waits for the previous one. In return, it is simple and predictable.",
      },
    },
    {
      es: {
        ask: "¿Qué busca el patrón de debate?",
        options: [
          "Menos errores, con varias miradas",
          "Terminar la tarea cuanto antes",
          "Que mande siempre el mismo agente",
        ],
        why: "Discuten con argumentos hasta el consenso: calidad antes que velocidad.",
      },
      en: {
        ask: "What is the goal of the debate pattern?",
        options: [
          "Fewer errors, from several viewpoints",
          "Finishing the task as soon as possible",
          "Having the same agent always in charge",
        ],
        why: "They argue until they reach consensus: quality over speed.",
      },
    },
  ],
  "5-2-0": [
    {
      es: {
        ask: "¿Qué hace «recursiva» a esta investigación?",
        options: [
          "Lo que lee le sugiere nuevas búsquedas",
          "Repite la misma búsqueda sin parar",
          "Lee una sola página varias veces",
        ],
        why: "Busca, lee, detecta qué falta y vuelve a buscar hasta completar el informe.",
      },
      en: {
        ask: "What makes this kind of research “recursive”?",
        options: [
          "What it reads leads to new searches",
          "It repeats the same search nonstop",
          "It reads a single page several times",
        ],
        why: "It searches, reads, spots what is missing and searches again until the report is complete.",
      },
    },
    {
      es: {
        ask: "¿Cuándo basta con un chat normal?",
        options: [
          "Si quieres una respuesta rápida",
          "Si quieres un informe con fuentes",
          "Si hay que comparar muchas webs",
        ],
        why: "Deep Research tarda minutos y cuesta más: merece la pena para investigar a fondo.",
      },
      en: {
        ask: "When is a normal chat enough?",
        options: [
          "If you want a quick answer",
          "If you want a report with sources",
          "If many websites must be compared",
        ],
        why: "Deep Research takes minutes and costs more: it is worth it for in-depth research.",
      },
    },
    {
      es: {
        ask: "¿Qué limitación tiene Deep Research?",
        options: [
          "No lee contenido de pago",
          "No puede citar sus fuentes",
          "No hace más de una búsqueda",
        ],
        why: "También favorece lo reciente y funciona mejor en inglés. Verifica siempre las citas.",
      },
      en: {
        ask: "What limitation does Deep Research have?",
        options: [
          "It cannot read paywalled content",
          "It cannot cite its sources",
          "It cannot do more than one search",
        ],
        why: "It also favors recent results and works better in English. Always check the citations.",
      },
    },
  ],
  "5-2-1": [
    {
      es: {
        ask: "¿Qué significa que un modelo sea multimodal «nativo»?",
        options: [
          "Un solo modelo procesa todo",
          "Varios modelos trabajan en cadena",
          "Entiende muchos idiomas distintos",
        ],
        why: "Varios modelos en cadena forman un pipeline, la alternativa más lenta.",
      },
      en: {
        ask: "What does it mean for a model to be “natively” multimodal?",
        options: [
          "A single model processes everything",
          "Several models work in a chain",
          "It understands many languages",
        ],
        why: "Several models in a chain make a pipeline, the slower alternative.",
      },
    },
    {
      es: {
        ask: "Se pasa la voz a texto antes de procesarla. ¿Qué se pierde?",
        options: [
          "El tono y la emoción",
          "El idioma en que se habla",
          "El significado de las palabras",
        ],
        why: "Un «genial» sarcástico y uno sincero se escriben igual.",
      },
      en: {
        ask: "Speech is turned into text before processing. What is lost?",
        options: [
          "The tone and emotion",
          "The language being spoken",
          "The meaning of the words",
        ],
        why: "A sarcastic “great” and a sincere one are written the same way.",
      },
    },
    {
      es: {
        ask: "¿Por qué un modelo nativo responde antes?",
        options: [
          "No convierte de un formato a otro",
          "Escucha solo el inicio del audio",
          "Siempre es un modelo más pequeño",
        ],
        why: "Sin pasos intermedios hay menos latencia, y por eso se puede conversar en tiempo real.",
      },
      en: {
        ask: "Why does a native model answer sooner?",
        options: [
          "It does not convert between formats",
          "It only listens to the start of the audio",
          "It is always a smaller model",
        ],
        why: "With no middle steps there is less latency, which makes real-time conversation possible.",
      },
    },
  ],
  "5-3-0": [
    {
      es: {
        ask: "¿Qué distinguiría a una AGI de la IA actual?",
        options: [
          "Haría cualquier tarea intelectual humana",
          "Ganaría siempre a los juegos de mesa",
          "Tendría acceso a todo internet",
        ],
        why: "Llevaría lo aprendido en un área a cualquier otra. Todavía no existe.",
      },
      en: {
        ask: "What would set an AGI apart from today's AI?",
        options: [
          "It would do any human intellectual task",
          "It would always win at board games",
          "It would have access to the whole internet",
        ],
        why: "It would carry what it learns in one area to any other. It does not exist yet.",
      },
    },
    {
      es: {
        ask: "¿Qué es la «alineación»?",
        options: [
          "Que sus objetivos coincidan con los nuestros",
          "Que todos los modelos respondan lo mismo",
          "Que funcione en cualquier computadora",
        ],
        why: "Cuanto más capaz es un sistema, más importa que busque lo mismo que nosotros.",
      },
      en: {
        ask: "What is “alignment”?",
        options: [
          "Making its goals match ours",
          "Making every model answer the same",
          "Making it run on any computer",
        ],
        why: "The more capable a system is, the more it matters that it wants what we want.",
      },
    },
    {
      es: {
        ask: "¿Qué se discute en el debate del scaling?",
        options: [
          "Si basta con más datos y cómputo",
          "Si conviene usar modelos pequeños",
          "Si la IA debería ser gratuita",
        ],
        why: "Unos creen que escalar llevará a la AGI; otros, que falta algo fundamental.",
      },
      en: {
        ask: "What is the scaling debate about?",
        options: [
          "Whether more data and compute are enough",
          "Whether small models are a better choice",
          "Whether AI should be free",
        ],
        why: "Some think scaling will lead to AGI; others think something fundamental is missing.",
      },
    },
  ],
  "5-3-1": [
    {
      es: {
        ask: "¿Qué sería una ASI?",
        options: [
          "Una IA superior a toda la humanidad junta",
          "Una IA con la capacidad de una persona",
          "Una IA experta en una sola tarea",
        ],
        why: "Igualar a los humanos sería AGI, y dominar una sola tarea es ANI. La ASI es solo teoría.",
      },
      en: {
        ask: "What would an ASI be?",
        options: [
          "An AI beyond all of humanity combined",
          "An AI with the abilities of one person",
          "An AI that is an expert in one task",
        ],
        why: "Matching humans would be AGI, and mastering a single task is ANI. ASI is only a theory.",
      },
    },
    {
      es: {
        ask: "¿Qué enseña el «maximizador de clips»?",
        options: [
          "Un objetivo mal definido puede ser fatal",
          "Una IA acabará odiando a los humanos",
          "Las fábricas necesitan más robots",
        ],
        why: "No hace falta maldad: la IA cumple su objetivo al pie de la letra, cueste lo que cueste.",
      },
      en: {
        ask: "What does the “paperclip maximizer” teach?",
        options: [
          "A badly defined goal can be fatal",
          "An AI will end up hating humans",
          "Factories need more robots",
        ],
        why: "No malice is needed: the AI follows its goal to the letter, whatever the cost.",
      },
    },
    {
      es: {
        ask: "¿Qué es la «explosión de inteligencia»?",
        options: [
          "Una IA que se mejora a sí misma sin parar",
          "Muchos modelos nuevos en un mismo año",
          "Un fallo por recibir demasiados datos",
        ],
        why: "Cada mejora haría más fácil la siguiente. Kurzweil sitúa ese punto hacia 2045.",
      },
      en: {
        ask: "What is the “intelligence explosion”?",
        options: [
          "An AI that keeps improving itself",
          "Many new models in the same year",
          "A failure caused by too much data",
        ],
        why: "Each improvement would make the next one easier. Kurzweil places that point around 2045.",
      },
    },
  ],
};
