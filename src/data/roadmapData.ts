export interface ConceptItem {
  title: string;
  description?: string;
}

export interface SubPhase {
  title: string;
  definition: string;
  concepts: ConceptItem[];
}

export interface Phase {
  phaseNumber: number;
  title: string;
  subtitle: string;
  icon: string;
  accentClass: string;
  subPhases: SubPhase[];
}

export const roadmapPhases: Phase[] = [
  {
    phaseNumber: 0,
    title: "El Origen",
    subtitle: "Historia de la IA",
    icon: "📜",
    accentClass: "bg-chart-1/20",
    subPhases: [
      {
        title: "El Test de Turing (1950)",
        definition: "Alan Turing propone una prueba para medir si una máquina puede exhibir un comportamiento inteligente indistinguible del humano.",
        concepts: [
          { title: "Juego de la imitación", description: "El origen de la pregunta \"¿pueden las máquinas pensar?\"." },
          { title: "Filosofía de la IA", description: "¿Es inteligencia real o solo simulación?" },
        ],
      },
      {
        title: "La Conferencia de Dartmouth (1956)",
        definition: "El evento donde se acuñó oficialmente el término \"Inteligencia Artificial\" y se establecieron sus bases como campo de estudio.",
        concepts: [
          { title: "Padres fundadores", description: "John McCarthy, Marvin Minsky, Claude Shannon." },
          { title: "Optimismo ingenuo", description: "Creían que en un verano resolverían gran parte del problema." },
        ],
      },
      {
        title: "Los Inviernos de la IA (AI Winters)",
        definition: "Periodos (años 70 y 80) donde el interés y la financiación desaparecieron porque las expectativas superaron a la tecnología de la época.",
        concepts: [
          { title: "Sobrepromesa", description: "La decepción de no lograr robots inteligentes rápido." },
          { title: "Cortes de fondos", description: "Gobiernos y empresas dejaron de invertir." },
        ],
      },
      {
        title: "Sistemas Expertos y Deep Blue (Años 80-90)",
        definition: "La transición de la IA basada en reglas lógicas (\"si pasa esto, haz aquello\") a hitos mediáticos.",
        concepts: [
          { title: "Sistemas Expertos", description: "IAs que imitaban el conocimiento de un profesional en un área muy específica." },
          { title: "Deep Blue vs. Kasparov (1997)", description: "La primera vez que una máquina venció al campeón mundial de ajedrez." },
        ],
      },
      {
        title: "La Revolución del Deep Learning e ImageNet (2012)",
        definition: "El momento en que el hardware (GPUs) y los datos masivos permitieron que las redes neuronales por fin funcionaran mejor que cualquier otro método.",
        concepts: [
          { title: "Big Data", description: "El combustible de la IA moderna." },
          { title: "AlexNet", description: "El modelo que demostró que el Deep Learning era el camino a seguir." },
        ],
      },
    ],
  },
  {
    phaseNumber: 1,
    title: "El Ecosistema",
    subtitle: "Jerarquía y Ramas",
    icon: "🗺️",
    accentClass: "bg-primary/20",
    subPhases: [
      {
        title: "Inteligencia Artificial (IA)",
        definition: "El campo teórico completo de crear máquinas que piensen o actúen racionalmente.",
        concepts: [
          { title: "IA Estrecha (ANI)", description: "Sistemas que solo saben hacer una tarea específica (jugar ajedrez, recomendar películas). Es la única que existe hoy." },
          { title: "IA Simbólica (GOFAI)", description: "\"La IA clásica\". Basada en reglas lógicas estrictas de \"Si pasa X, entonces Y\". Fue reemplazada casi totalmente por el aprendizaje de datos." },
        ],
      },
      {
        title: "Machine Learning (Aprendizaje Automático)",
        definition: "El paradigma donde la máquina extrae sus propias reglas leyendo ejemplos históricos.",
        concepts: [
          { title: "Aprendizaje Supervisado", description: "Enseñar con ejemplos etiquetados (ej. mostrar 1000 fotos que dicen \"gato\")." },
          { title: "Aprendizaje No Supervisado", description: "Darle datos crudos a la máquina y pedirle que encuentre grupos o anomalías por sí sola." },
          { title: "Aprendizaje por Refuerzo (RL)", description: "Entrenar a base de premios y castigos virtuales, como entrenar a un perro. Muy usado en robótica y videojuegos." },
        ],
      },
      {
        title: "Deep Learning (Aprendizaje Profundo)",
        definition: "La rama del Machine Learning que usa múltiples capas de \"neuronas\" para procesar datos complejos.",
        concepts: [
          { title: "Visión por Computadora (CV)", description: "Extraer significado de píxeles (reconocimiento facial, autos autónomos)." },
          { title: "Procesamiento de Lenguaje Natural (NLP)", description: "La capacidad de leer, comprender gramática y clasificar texto humano." },
        ],
      },
      {
        title: "IA Generativa y Predictiva",
        definition: "La división actual de las herramientas empresariales.",
        concepts: [
          { title: "IA Predictiva", description: "Analiza el pasado para adivinar el futuro (ej. predecir ventas, detectar fraudes de tarjetas)." },
          { title: "IA Generativa (GenAI)", description: "Analiza el pasado para crear algo completamente nuevo e inédito (texto, código, imágenes)." },
        ],
      },
    ],
  },
  {
    phaseNumber: 2,
    title: "La Arquitectura Interna",
    subtitle: "El Cerebro",
    icon: "🧠",
    accentClass: "bg-chart-2/30",
    subPhases: [
      {
        title: "Redes Neuronales y Parámetros",
        definition: "La estructura inspirada en la biología y sus \"conexiones\" medibles.",
        concepts: [
          { title: "Nodos / Pesos / Sesgos", description: "Las tres piezas fundamentales. El \"nodo\" recibe datos, el \"peso\" decide qué tan importante es ese dato, y el \"sesgo\" ajusta el resultado final." },
          { title: "Espacio Latente (Latent Space)", description: "El \"mundo mental\" incomprensible donde la IA comprime y guarda los conceptos. Es una dimensión matemática donde habitan las ideas antes de volverse palabras o imágenes." },
        ],
      },
      {
        title: "Embeddings y Vectores",
        definition: "La traducción de conceptos abstractos a coordenadas en un mapa multidimensional.",
        concepts: [
          { title: "Base de Datos Vectorial", description: "Un tipo especial de base de datos diseñada exclusivamente para almacenar y buscar rápidamente estas coordenadas." },
          { title: "Similitud del Coseno", description: "La técnica (conceptual) con la que la IA mide qué tan cerca está una coordenada de otra para saber si dos cosas significan lo mismo." },
        ],
      },
      {
        title: "Tipos de Modelos (Arquitecturas)",
        definition: "Las diferentes formas de empaquetar una IA.",
        concepts: [
          { title: "Modelos Fundacionales (LLMs)", description: "Modelos gigantes de propósito general (GPT-4, Claude, Gemini)." },
          { title: "SLMs (Small Language Models)", description: "Modelos pequeños y eficientes diseñados para funcionar sin internet directamente en tu celular o computadora." },
          { title: "Mixture of Experts (MoE)", description: "En lugar de un solo cerebro gigante, el modelo es un equipo de \"mini-expertos\". Cuando haces una pregunta de código, solo se activa el experto en código, ahorrando energía y tiempo." },
          { title: "Pesos Abiertos vs. Código Abierto", description: "La mayoría de IAs \"libres\" no comparten su código de entrenamiento, solo el cerebro final (los pesos), por lo que no son 100% \"Open Source\" tradicional." },
        ],
      },
    ],
  },
  {
    phaseNumber: 3,
    title: "El Procesamiento",
    subtitle: "Cómo Piensa",
    icon: "💭",
    accentClass: "bg-chart-3/40",
    subPhases: [
      {
        title: "Tokens y Memoria Técnica",
        definition: "La gestión de la entrada de datos.",
        concepts: [
          { title: "Tokenización", description: "Romper palabras en sílabas o letras según su rareza." },
          { title: "K-V Cache (Key-Value Cache)", description: "La memoria RAM de la IA durante tu chat; guarda cálculos anteriores para no tener que volver a leer todo el historial de la conversación en cada nuevo mensaje." },
        ],
      },
      {
        title: "Transformers y Atención",
        definition: "El corazón de la comprensión del texto.",
        concepts: [
          { title: "Mecanismo de Auto-Atención (Self-Attention)", description: "La IA revisa la frase entera y le asigna una \"puntuación de importancia\" a cada palabra respecto a las demás." },
          { title: "Ventana de Contexto", description: "El límite estricto de cuántos tokens puede sostener en su K-V Cache antes de sufrir \"Olvido Catastrófico\"." },
        ],
      },
      {
        title: "Razonamiento: System 1 vs. System 2",
        definition: "El salto evolutivo más reciente en cómo responden los modelos.",
        concepts: [
          { title: "System 1 (Pensamiento Rápido)", description: "Modelos tradicionales. Responden instantáneamente usando su intuición estadística (predicción del siguiente token)." },
          { title: "System 2 (Pensamiento Lento / Reasoning Models)", description: "Modelos como o1 o R1. Pausan para pensar." },
          { title: "Chain of Thought (CoT)", description: "Cadena de pensamiento visible u oculta. El modelo redacta sus pasos lógicos y se corrige a sí mismo antes de mostrarte la respuesta final." },
        ],
      },
    ],
  },
  {
    phaseNumber: 4,
    title: "Control, Entrenamiento y Seguridad",
    subtitle: "Educación y Seguridad",
    icon: "🎛️",
    accentClass: "bg-chart-4/30",
    subPhases: [
      {
        title: "El Ciclo de Entrenamiento",
        definition: "Las tres fases de vida de un modelo.",
        concepts: [
          { title: "Pre-entrenamiento", description: "Tragar terabytes de internet crudo para aprender gramática y hechos. El resultado es un \"Base Model\" (difícil de usar, solo autocompleta)." },
          { title: "Fine-Tuning (SFT)", description: "Enseñar al modelo a comportarse como un asistente de chat dándole ejemplos de formato \"Pregunta -> Respuesta\"." },
          { title: "RLHF", description: "Humanos califican las respuestas de la IA (\"esto fue útil\", \"esto fue ofensivo\") para moldear sus valores." },
          { title: "RLAIF (Constitutional AI)", description: "Usar otra IA (en lugar de humanos) para calificar y alinear al modelo basándose en una \"constitución\" o lista de reglas éticas." },
        ],
      },
      {
        title: "Prompting y Parámetros de Inferencia",
        definition: "Los controles manuales del usuario.",
        concepts: [
          { title: "System Prompt", description: "Las reglas invisibles preconfiguradas (ej. \"No des consejos médicos\")." },
          { title: "Temperatura", description: "Controla la aleatoriedad. 0.0 es la respuesta más conservadora; 1.0 es altamente creativa y riesgosa." },
          { title: "Top-P y Top-K", description: "Filtros que cortan las palabras raras antes de aplicar la temperatura, evitando que la IA diga cosas sin sentido lógico." },
        ],
      },
      {
        title: "Seguridad y Filtros",
        definition: "Las barreras corporativas.",
        concepts: [
          { title: "Guardrails (Barandillas)", description: "Sistemas paralelos que revisan tu prompt y la respuesta de la IA. Si detectan violaciones (violencia, odio), bloquean el mensaje." },
          { title: "Jailbreak", description: "Técnicas usadas por humanos para engañar a los Guardrails y forzar a la IA a romper sus reglas." },
        ],
      },
    ],
  },
  {
    phaseNumber: 5,
    title: "Sistemas Complejos",
    subtitle: "El Presente y Futuro",
    icon: "🚀",
    accentClass: "bg-destructive/20",
    subPhases: [
      {
        title: "RAG (Retrieval-Augmented Generation)",
        definition: "Eliminar las alucinaciones dándole una biblioteca privada a la IA.",
        concepts: [
          { title: "Semantic Chunking", description: "Romper tus PDFs en párrafos lógicos (chunks) para que la IA los lea fácilmente." },
          { title: "Grounding (Anclaje)", description: "Forzar algorítmicamente a la IA a citar explícitamente el párrafo exacto de tus documentos de donde sacó la respuesta." },
        ],
      },
      {
        title: "Agentes y Flujos de Trabajo (Agentic AI)",
        definition: "Programas donde la IA toma decisiones activas.",
        concepts: [
          { title: "Tool Calling (Llamada de Funciones)", description: "La capacidad de la IA de generar un comando estructurado para ejecutar una acción (ej. encender una luz inteligente)." },
          { title: "Agente Enrutador (Router)", description: "Una IA rápida que lee tu petición y decide a qué otra IA especialista enviarle el trabajo." },
          { title: "Orquestación", description: "Sistemas donde múltiples Agentes debaten entre sí para resolver un problema complejo." },
        ],
      },
      {
        title: "Deep Research y Multimodalidad",
        definition: "Habilidades cognitivas de alto nivel.",
        concepts: [
          { title: "Navegación Web Recursiva", description: "El núcleo del Deep Research. La IA busca en Google, lee un artículo, se da cuenta que falta contexto, genera una nueva búsqueda por su cuenta, y repite hasta agotar el tema." },
          { title: "Multimodalidad Nativa", description: "El modelo comprende las ondas de sonido o los píxeles directamente, permitiendo captar tonos de voz, sarcasmo o detalles visuales sutiles con cero latencia." },
        ],
      },
      {
        title: "El Horizonte Teórico",
        definition: "Hacia dónde se dirige la industria a largo plazo.",
        concepts: [
          { title: "AGI (Inteligencia Artificial General)", description: "Sistemas que pueden aprender y ejecutar cualquier tarea cognitiva humana." },
          { title: "ASI (Súper Inteligencia Artificial)", description: "El punto donde la IA supera la capacidad combinada de todas las mentes humanas, capaz de inventar nueva física o curas genéticas por sí sola." },
        ],
      },
    ],
  },
];
