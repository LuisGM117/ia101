export interface ConceptItem {
  /** Stable id used for progress and lesson routing. Never change or reuse an existing id. */
  id: string;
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
          { id: "0-0-0", title: "Juego de la imitación", description: "El origen de la pregunta \"¿pueden las máquinas pensar?\"." },
          { id: "0-0-1", title: "Filosofía de la IA", description: "¿Es inteligencia real o solo simulación?" },
        ],
      },
      {
        title: "La Conferencia de Dartmouth (1956)",
        definition: "El evento donde se acuñó oficialmente el término \"Inteligencia Artificial\" y se establecieron sus bases como campo de estudio.",
        concepts: [
          { id: "0-1-0", title: "Padres fundadores", description: "John McCarthy, Marvin Minsky, Claude Shannon y Nathaniel Rochester, los organizadores." },
          { id: "0-1-1", title: "Optimismo ingenuo", description: "Propusieron lograr en un solo verano un avance significativo hacia máquinas que usaran lenguaje y resolvieran problemas." },
        ],
      },
      {
        title: "Los Inviernos de la IA (AI Winters)",
        definition: "Periodos (años 70 y 80) donde el interés y la financiación cayeron drásticamente porque las expectativas superaron a la tecnología de la época.",
        concepts: [
          { id: "0-2-0", title: "Sobrepromesa", description: "La decepción de no lograr robots inteligentes rápido." },
          { id: "0-2-1", title: "Cortes de fondos", description: "Gobiernos y empresas recortaron drásticamente la inversión." },
        ],
      },
      {
        title: "Sistemas Expertos y Deep Blue (Años 80-90)",
        definition: "La transición de la IA basada en reglas lógicas (\"si pasa esto, haz aquello\") a hitos mediáticos.",
        concepts: [
          { id: "0-3-0", title: "Sistemas Expertos", description: "IAs que imitaban el conocimiento de un profesional en un área muy específica." },
          { id: "0-3-1", title: "Deep Blue vs. Kasparov (1997)", description: "La primera vez que una máquina venció al campeón mundial de ajedrez en un match completo." },
        ],
      },
      {
        title: "La Revolución del Deep Learning e ImageNet (2012)",
        definition: "El momento en que el hardware (GPUs) y los datos masivos permitieron que las redes neuronales por fin superaran claramente a los métodos anteriores en visión por computadora.",
        concepts: [
          { id: "0-4-0", title: "Big Data", description: "El combustible de la IA moderna." },
          { id: "0-4-1", title: "AlexNet", description: "El modelo que demostró que el Deep Learning era el camino a seguir." },
        ],
      },
      {
        title: "De AlphaGo a ChatGPT (2016-2022)",
        definition: "Seis años en los que el Deep Learning venció al mejor en Go, encontró su arquitectura definitiva y llegó a millones de personas.",
        concepts: [
          { id: "0-5-0", title: "AlphaGo (2016)", description: "La máquina que aprendió a jugar al Go y venció a Lee Sedol con jugadas que nadie esperaba." },
          { id: "0-5-1", title: "Attention Is All You Need (2017)", description: "El artículo que presentó el Transformer, la arquitectura detrás de GPT, Claude y Gemini." },
          { id: "0-5-2", title: "El momento ChatGPT (2022)", description: "Cómo un chat gratuito llevó la IA a 100 millones de personas en unos dos meses." },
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
          { id: "1-0-0", title: "IA Estrecha (ANI)", description: "Sistemas que solo saben hacer una tarea específica (jugar ajedrez, recomendar películas). Es la única que existe hoy." },
          { id: "1-0-1", title: "IA Simbólica (GOFAI)", description: "\"La IA clásica\". Basada en reglas lógicas estrictas de \"Si pasa X, entonces Y\". Hoy domina el aprendizaje a partir de datos, aunque las reglas siguen usándose en sistemas críticos." },
        ],
      },
      {
        title: "Machine Learning (Aprendizaje Automático)",
        definition: "El paradigma donde la máquina extrae sus propias reglas leyendo ejemplos históricos.",
        concepts: [
          { id: "1-1-0", title: "Aprendizaje Supervisado", description: "Enseñar con ejemplos etiquetados (ej. mostrar 1000 fotos que dicen \"gato\")." },
          { id: "1-1-1", title: "Aprendizaje No Supervisado", description: "Darle datos crudos a la máquina y pedirle que encuentre grupos o anomalías por sí sola." },
          { id: "1-1-2", title: "Aprendizaje por Refuerzo (RL)", description: "Entrenar a base de premios y castigos virtuales, como entrenar a un perro. Muy usado en robótica y videojuegos." },
        ],
      },
      {
        title: "Deep Learning (Aprendizaje Profundo)",
        definition: "La rama del Machine Learning que usa múltiples capas de \"neuronas\" para procesar datos complejos.",
        concepts: [
          { id: "1-2-0", title: "Visión por Computadora (CV)", description: "Extraer significado de píxeles (reconocimiento facial, autos autónomos)." },
          { id: "1-2-1", title: "Procesamiento de Lenguaje Natural (NLP)", description: "La capacidad de leer, comprender gramática y clasificar texto humano." },
        ],
      },
      {
        title: "IA Generativa y Predictiva",
        definition: "La división actual de las herramientas empresariales.",
        concepts: [
          { id: "1-3-0", title: "IA Predictiva", description: "Analiza el pasado para adivinar el futuro (ej. predecir ventas, detectar fraudes de tarjetas)." },
          { id: "1-3-1", title: "IA Generativa (GenAI)", description: "Analiza el pasado para crear algo completamente nuevo e inédito (texto, código, imágenes)." },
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
          { id: "2-0-0", title: "Nodos / Pesos / Sesgos", description: "Las tres piezas fundamentales. El \"nodo\" recibe datos, el \"peso\" decide qué tan importante es ese dato, y el \"sesgo\" ajusta el resultado final." },
          { id: "2-0-1", title: "Espacio Latente (Latent Space)", description: "El \"mundo mental\" incomprensible donde la IA comprime y guarda los conceptos. Es una dimensión matemática donde habitan las ideas antes de volverse palabras o imágenes." },
        ],
      },
      {
        title: "Embeddings y Vectores",
        definition: "La traducción de conceptos abstractos a coordenadas en un mapa multidimensional.",
        concepts: [
          { id: "2-1-2", title: "Embeddings", description: "Convertir palabras, frases o imágenes en listas de números, de modo que lo parecido quede cerca." },
          { id: "2-1-0", title: "Base de Datos Vectorial", description: "Un tipo especial de base de datos diseñada exclusivamente para almacenar y buscar rápidamente estas coordenadas." },
          { id: "2-1-1", title: "Similitud del Coseno", description: "La técnica (conceptual) con la que la IA mide qué tan cerca está una coordenada de otra para saber si dos cosas significan lo mismo." },
        ],
      },
      {
        title: "Tipos de Modelos (Arquitecturas)",
        definition: "Las diferentes formas de empaquetar una IA.",
        concepts: [
          { id: "2-2-0", title: "Modelos Fundacionales (LLMs)", description: "Modelos gigantes de propósito general (familias GPT, Claude, Gemini)." },
          { id: "2-2-1", title: "SLMs (Small Language Models)", description: "Modelos pequeños y eficientes diseñados para funcionar sin internet directamente en tu celular o computadora." },
          { id: "2-2-2", title: "Mixture of Experts (MoE)", description: "En lugar de activar todo el modelo, un \"router\" elige para cada token unos pocos \"expertos\" (sub-redes) entre muchos. El modelo tiene muchísimos parámetros, pero usa solo una fracción en cada paso, ahorrando cómputo." },
          { id: "2-2-3", title: "Pesos Abiertos vs. Código Abierto", description: "La mayoría de IAs \"libres\" no comparten sus datos ni su código de entrenamiento, solo el cerebro final (los pesos), por lo que no son 100% \"Open Source\" tradicional." },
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
          { id: "3-0-0", title: "Tokenización", description: "Dividir el texto en fragmentos (tokens): las palabras comunes quedan enteras y las raras se parten en pedazos, según su frecuencia." },
          { id: "3-0-1", title: "K-V Cache (Key-Value Cache)", description: "La memoria de trabajo del modelo mientras genera texto: guarda las claves y valores (K y V) de los tokens ya procesados para no recalcularlos con cada nuevo token." },
        ],
      },
      {
        title: "Transformers y Atención",
        definition: "El corazón de la comprensión del texto.",
        concepts: [
          { id: "3-1-0", title: "Mecanismo de Auto-Atención (Self-Attention)", description: "La IA revisa la frase entera y le asigna una \"puntuación de importancia\" a cada palabra respecto a las demás." },
          { id: "3-1-1", title: "Ventana de Contexto", description: "El límite de tokens que el modelo puede procesar a la vez (instrucciones + historial + respuesta). Lo que queda fuera de la ventana, simplemente no lo ve." },
        ],
      },
      {
        title: "Razonamiento: System 1 vs. System 2",
        definition: "El salto evolutivo más reciente en cómo responden los modelos.",
        concepts: [
          { id: "3-2-0", title: "System 1 (Pensamiento Rápido)", description: "Modelos tradicionales. Responden instantáneamente usando su intuición estadística (predicción del siguiente token)." },
          { id: "3-2-1", title: "System 2 (Pensamiento Lento / Reasoning Models)", description: "Modelos de razonamiento (como o1 o DeepSeek-R1) que generan una cadena de razonamiento antes de responder." },
          { id: "3-2-2", title: "Chain of Thought (CoT)", description: "Cadena de pensamiento visible u oculta. El modelo redacta sus pasos lógicos y se corrige a sí mismo antes de mostrarte la respuesta final." },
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
          { id: "4-0-0", title: "Pre-entrenamiento", description: "Tragar terabytes de internet crudo para aprender gramática y hechos. El resultado es un \"Base Model\" (difícil de usar, solo autocompleta)." },
          { id: "4-0-1", title: "Fine-Tuning (SFT)", description: "Enseñar al modelo a comportarse como un asistente de chat dándole ejemplos de formato \"Pregunta -> Respuesta\"." },
          { id: "4-0-2", title: "RLHF", description: "Humanos califican las respuestas de la IA (\"esto fue útil\", \"esto fue ofensivo\") para moldear sus valores." },
          { id: "4-0-3", title: "RLAIF (Constitutional AI)", description: "Usar otra IA (en lugar de humanos) para calificar y alinear al modelo basándose en una \"constitución\" o lista de reglas éticas." },
        ],
      },
      {
        title: "Prompting y Parámetros de Inferencia",
        definition: "Los controles manuales del usuario.",
        concepts: [
          { id: "4-1-3", title: "Prompt Engineering", description: "Cómo pedir las cosas para obtener buenas respuestas: contexto, formato, ejemplos y prueba y error." },
          { id: "4-1-0", title: "System Prompt", description: "Las reglas invisibles preconfiguradas (ej. \"No des consejos médicos\")." },
          { id: "4-1-1", title: "Temperatura", description: "Controla la aleatoriedad. Cerca de 0 casi siempre elige la palabra más probable; valores altos (1 o más) dan respuestas más variadas y arriesgadas." },
          { id: "4-1-2", title: "Top-P y Top-K", description: "Filtros que descartan las opciones menos probables al elegir la siguiente palabra, evitando que la IA diga cosas sin sentido." },
        ],
      },
      {
        title: "Seguridad y Filtros",
        definition: "Las barreras corporativas.",
        concepts: [
          { id: "4-2-0", title: "Guardrails (Barandillas)", description: "Sistemas paralelos que revisan tu prompt y la respuesta de la IA. Si detectan violaciones (violencia, odio), bloquean el mensaje." },
          { id: "4-2-1", title: "Jailbreak", description: "Técnicas usadas por humanos para engañar a los Guardrails y forzar a la IA a romper sus reglas." },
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
        definition: "Reducir las alucinaciones dándole a la IA una biblioteca de documentos para consultar.",
        concepts: [
          { id: "5-0-2", title: "Alucinaciones", description: "Cuando la IA inventa datos con total seguridad: por qué ocurre, casos reales y cómo reducirlo." },
          { id: "5-0-0", title: "Semantic Chunking", description: "Romper tus PDFs en párrafos lógicos (chunks) para que la IA los lea fácilmente." },
          { id: "5-0-1", title: "Grounding (Anclaje)", description: "Obligar a la IA a basar su respuesta en las fuentes recuperadas (y citarlas), en lugar de en su memoria." },
        ],
      },
      {
        title: "Agentes y Flujos de Trabajo (Agentic AI)",
        definition: "Programas donde la IA toma decisiones activas.",
        concepts: [
          { id: "5-1-0", title: "Tool Calling (Llamada de Funciones)", description: "La capacidad de la IA de generar un comando estructurado para ejecutar una acción (ej. encender una luz inteligente)." },
          { id: "5-1-1", title: "Agente Enrutador (Router)", description: "Una IA rápida que lee tu petición y decide a qué otra IA especialista enviarle el trabajo." },
          { id: "5-1-2", title: "Orquestación", description: "Coordinar a varios agentes especializados (en secuencia, en jerarquía o debatiendo) para resolver un problema complejo." },
        ],
      },
      {
        title: "Deep Research y Multimodalidad",
        definition: "Habilidades cognitivas de alto nivel.",
        concepts: [
          { id: "5-2-0", title: "Navegación Web Recursiva", description: "El núcleo del Deep Research. La IA busca en Google, lee un artículo, se da cuenta que falta contexto, genera una nueva búsqueda por su cuenta, y repite hasta agotar el tema." },
          { id: "5-2-1", title: "Multimodalidad Nativa", description: "El modelo comprende las ondas de sonido o los píxeles directamente, permitiendo captar tonos de voz, sarcasmo o detalles visuales sutiles con menor latencia." },
        ],
      },
      {
        title: "El Horizonte Teórico",
        definition: "Hacia dónde se dirige la industria a largo plazo.",
        concepts: [
          { id: "5-3-0", title: "AGI (Inteligencia Artificial General)", description: "Sistemas que pueden aprender y ejecutar cualquier tarea cognitiva humana." },
          { id: "5-3-1", title: "ASI (Súper Inteligencia Artificial)", description: "El punto donde la IA supera la capacidad combinada de todas las mentes humanas, capaz de inventar nueva física o curas genéticas por sí sola." },
        ],
      },
    ],
  },
];
