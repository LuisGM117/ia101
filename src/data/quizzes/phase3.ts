import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "3-0-0": [
    {
      es: {
        ask: "¿Qué es un token?",
        options: [
          "Un fragmento de texto con su número",
          "Siempre una palabra completa",
          "La contraseña para usar la API",
        ],
        why: "Puede ser una palabra, parte de ella o un signo. El modelo solo ve los números.",
      },
      en: {
        ask: "What is a token?",
        options: [
          "A piece of text with its own number",
          "Always a whole word",
          "The password for using the API",
        ],
        why: "It can be a word, part of one or a symbol. The model only sees the numbers.",
      },
    },
    {
      es: {
        ask: "¿Cómo construye BPE su vocabulario?",
        options: [
          "Une los pares que más se repiten",
          "Copia las palabras de un diccionario",
          "Separa cada palabra en sus sílabas",
        ],
        why: "Por eso las palabras comunes son un token y las raras se parten en varios.",
      },
      en: {
        ask: "How does BPE build its vocabulary?",
        options: [
          "It merges the most frequent pairs",
          "It copies the words from a dictionary",
          "It splits each word into syllables",
        ],
        why: "That is why common words are one token and rare ones break into several.",
      },
    },
    {
      es: {
        ask: "¿Por qué un texto en español suele costar más que en inglés?",
        options: [
          "Se divide en más tokens",
          "Antes hay que traducirlo",
          "Hay un recargo por idioma",
        ],
        why: "Las APIs cobran por token: más tokens para decir lo mismo, más costo.",
      },
      en: {
        ask: "Why does a text in Spanish usually cost more than in English?",
        options: [
          "It splits into more tokens",
          "It has to be translated first",
          "There is a language surcharge",
        ],
        why: "APIs charge per token: more tokens to say the same thing means a higher cost.",
      },
    },
  ],
  "3-0-1": [
    {
      es: {
        ask: "¿Para qué sirve el K-V Cache?",
        options: [
          "Para no recalcular los tokens anteriores",
          "Para guardar tus conversaciones antiguas",
          "Para que el modelo aprenda de tus mensajes",
        ],
        why: "Guarda las Keys y Values ya calculadas y solo procesa el token nuevo.",
      },
      en: {
        ask: "What is the K-V Cache for?",
        options: [
          "To avoid recalculating previous tokens",
          "To store your old conversations",
          "To let the model learn from your messages",
        ],
        why: "It keeps the Keys and Values already computed and only processes the new token.",
      },
    },
    {
      es: {
        ask: "¿Qué se paga a cambio de esa velocidad?",
        options: [
          "Memoria de GPU",
          "Calidad en la respuesta",
          "Tokens del usuario",
        ],
        why: "El cache crece con cada token, y en textos largos puede ocupar decenas de GB.",
      },
      en: {
        ask: "What is the price of that speed?",
        options: [
          "GPU memory",
          "Answer quality",
          "The user's tokens",
        ],
        why: "The cache grows with every token, and in long texts it can take up tens of GB.",
      },
    },
    {
      es: {
        ask: "¿Qué técnica reutiliza el cache entre peticiones parecidas?",
        options: [
          "Prompt Caching",
          "Ventana deslizante",
          "KV Cuantizado",
        ],
        why: "La ventana deslizante guarda solo los últimos tokens; el KV cuantizado los comprime.",
      },
      en: {
        ask: "Which technique reuses the cache across similar requests?",
        options: [
          "Prompt Caching",
          "Sliding Window",
          "Quantized KV",
        ],
        why: "Sliding Window keeps only the latest tokens; Quantized KV compresses them.",
      },
    },
  ],
  "3-1-0": [
    {
      es: {
        ask: "En «el banco del río», ¿cómo sabe el modelo de qué banco se habla?",
        options: [
          "Por las demás palabras de la frase",
          "Por el significado más común",
          "Porque se lo pregunta al usuario",
        ],
        why: "La auto-atención conecta «banco» con «río». Con «dinero», el significado sería otro.",
      },
      en: {
        ask: "In “the river bank”, how does the model know which bank it is?",
        options: [
          "From the other words in the sentence",
          "From the most common meaning",
          "Because it asks the user",
        ],
        why: "Self-attention links “bank” to “river”. With “money”, the meaning would be different.",
      },
    },
    {
      es: {
        ask: "¿Qué representa la Query (Q) de una palabra?",
        options: [
          "Lo que esa palabra busca",
          "Lo que ofrecen las demás",
          "El contenido que se recupera",
        ],
        why: "La Key es lo que ofrece cada palabra, y el Value es su contenido.",
      },
      en: {
        ask: "What does a word's Query (Q) represent?",
        options: [
          "What that word is looking for",
          "What the other words offer",
          "The content that is retrieved",
        ],
        why: "The Key is what each word offers, and the Value is its content.",
      },
    },
    {
      es: {
        ask: "Duplicas la longitud del texto. ¿Qué pasa con el cómputo de la atención?",
        options: [
          "Se multiplica por 4",
          "Se multiplica por 2",
          "Se queda igual",
        ],
        why: "Cada palabra mira a todas las demás, así que crece con el cuadrado: O(n²).",
      },
      en: {
        ask: "You double the length of the text. What happens to the attention compute?",
        options: [
          "It is multiplied by 4",
          "It is multiplied by 2",
          "It stays the same",
        ],
        why: "Every word looks at all the others, so it grows with the square: O(n²).",
      },
    },
  ],
  "3-1-1": [
    {
      es: {
        ask: "¿Qué ocupa espacio en la ventana de contexto?",
        options: [
          "El prompt, el historial y la respuesta",
          "Solo el último mensaje que escribes",
          "Todo lo que el modelo leyó al entrenarse",
        ],
        why: "Es la memoria de trabajo del modelo. Lo que queda fuera, no lo ve.",
      },
      en: {
        ask: "What takes up space in the context window?",
        options: [
          "The prompt, the history and the answer",
          "Only the last message you write",
          "Everything the model read in training",
        ],
        why: "It is the model's working memory. Whatever is left out, it does not see.",
      },
    },
    {
      es: {
        ask: "En un prompt muy largo, ¿dónde conviene poner lo importante?",
        options: [
          "Al inicio o al final",
          "Justo en el centro",
          "En cualquier parte",
        ],
        why: "Los modelos atienden peor a lo que queda en medio: es el «Lost in the Middle».",
      },
      en: {
        ask: "In a very long prompt, where should the important part go?",
        options: [
          "At the start or the end",
          "Right in the middle",
          "Anywhere",
        ],
        why: "Models pay less attention to what is in the middle: that is “Lost in the Middle”.",
      },
    },
    {
      es: {
        ask: "¿Por qué no llenar siempre una ventana enorme?",
        options: [
          "Es más lento, más caro y puede empeorar",
          "El modelo olvida lo que aprendió al entrenarse",
          "Las respuestas dejan de ser privadas",
        ],
        why: "Muchas veces va mejor enviar solo los fragmentos relevantes, con RAG.",
      },
      en: {
        ask: "Why not always fill a huge window?",
        options: [
          "It is slower, pricier and can get worse",
          "The model forgets what it learned in training",
          "The answers are no longer private",
        ],
        why: "It is often better to send only the relevant pieces, with RAG.",
      },
    },
  ],
  "3-2-0": [
    {
      es: {
        ask: "¿Cómo responde un modelo de tipo System 1?",
        options: [
          "Al instante, con lo más probable",
          "Después de verificar cada paso",
          "Tras consultar varias páginas web",
        ],
        why: "Es como la intuición: rápida y barata, pero sin comprobaciones.",
      },
      en: {
        ask: "How does a System 1 model answer?",
        options: [
          "Instantly, with what is most likely",
          "After checking each step",
          "After looking up several web pages",
        ],
        why: "It is like intuition: fast and cheap, but with no checks.",
      },
    },
    {
      es: {
        ask: "¿Cuál de estas tareas le va mejor?",
        options: [
          "Resumir un documento",
          "Resolver una ecuación compleja",
          "Planear algo con muchos pasos",
        ],
        why: "Lo suyo es el lenguaje. Para matemáticas o muchos pasos, mejor System 2.",
      },
      en: {
        ask: "Which of these tasks suits it best?",
        options: [
          "Summarizing a document",
          "Solving a complex equation",
          "Planning something with many steps",
        ],
        why: "Language is its strength. For math or many steps, System 2 is better.",
      },
    },
    {
      es: {
        ask: "¿Por qué puede inventar al ganador de un «Mundial de Ajedrez Lunar»?",
        options: [
          "Predice lo que suena plausible",
          "Quiere engañar a quien pregunta",
          "Encontró la noticia en internet",
        ],
        why: "No sabe que no lo sabe. Por eso las alucinaciones suenan tan seguras.",
      },
      en: {
        ask: "Why might it make up the winner of a “Lunar Chess World Cup”?",
        options: [
          "It predicts what sounds plausible",
          "It wants to fool whoever is asking",
          "It found the news online",
        ],
        why: "It does not know that it does not know. That is why hallucinations sound so confident.",
      },
    },
  ],
  "3-2-1": [
    {
      es: {
        ask: "¿Qué hace un modelo de razonamiento antes de responder?",
        options: [
          "Genera una cadena de pensamiento",
          "Vuelve a entrenarse con tu pregunta",
          "Pide ayuda a una persona experta",
        ],
        why: "Explora caminos, se corrige y te muestra la respuesta final.",
      },
      en: {
        ask: "What does a reasoning model do before answering?",
        options: [
          "It generates a chain of thought",
          "It retrains itself on your question",
          "It asks a human expert for help",
        ],
        why: "It explores paths, corrects itself and shows you the final answer.",
      },
    },
    {
      es: {
        ask: "¿Qué cuesta que un modelo piense más?",
        options: [
          "Tokens, tiempo y dinero",
          "Precisión en matemáticas",
          "Parte de lo que ya sabía",
        ],
        why: "Los tokens de pensamiento también se cobran, aunque no los veas.",
      },
      en: {
        ask: "What does it cost when a model thinks more?",
        options: [
          "Tokens, time and money",
          "Accuracy in math",
          "Part of what it already knew",
        ],
        why: "Thinking tokens are charged too, even if you do not see them.",
      },
    },
    {
      es: {
        ask: "¿Cuál es la idea del cómputo en tiempo de inferencia?",
        options: [
          "Gastar más cómputo al responder",
          "Entrenar siempre con más datos",
          "Hacer modelos cada vez más grandes",
        ],
        why: "Así se puede invertir más solo en las preguntas difíciles, sin agrandar el modelo.",
      },
      en: {
        ask: "What is the idea behind test-time compute?",
        options: [
          "Spend more compute when answering",
          "Always train with more data",
          "Make bigger and bigger models",
        ],
        why: "That way you can spend more only on hard questions, without a bigger model.",
      },
    },
  ],
  "3-2-2": [
    {
      es: {
        ask: "¿Cómo se activa el Chain of Thought sin dar ejemplos?",
        options: [
          "Pidiendo «piensa paso a paso»",
          "Pidiendo «responde muy rápido»",
          "Repitiendo la pregunta dos veces",
        ],
        why: "Es el zero-shot CoT. Si además das ejemplos de razonamiento, es few-shot.",
      },
      en: {
        ask: "How do you trigger Chain of Thought without giving examples?",
        options: [
          "By asking it to “think step by step”",
          "By asking it to “answer very quickly”",
          "By repeating the question twice",
        ],
        why: "That is zero-shot CoT. If you also give reasoning examples, it is few-shot.",
      },
    },
    {
      es: {
        ask: "¿Por qué ayuda escribir los pasos?",
        options: [
          "Cada paso sirve de apoyo al siguiente",
          "El modelo abre una calculadora",
          "La respuesta sale más corta",
        ],
        why: "Cada token escrito condiciona los siguientes, y un problema grande se vuelve varios pequeños.",
      },
      en: {
        ask: "Why does writing out the steps help?",
        options: [
          "Each step supports the next one",
          "The model opens a calculator",
          "The answer comes out shorter",
        ],
        why: "Each written token shapes the next ones, and a big problem becomes several small ones.",
      },
    },
    {
      es: {
        ask: "¿Qué hace Tree of Thought?",
        options: [
          "Explora varios caminos y descarta los malos",
          "Muestra ejemplos de razonamiento antes de preguntar",
          "Esconde los pasos intermedios al usuario",
        ],
        why: "En vez de una sola línea de pasos, abre un árbol y sigue la rama más prometedora.",
      },
      en: {
        ask: "What does Tree of Thought do?",
        options: [
          "It explores several paths and drops the bad ones",
          "It shows examples of reasoning before asking",
          "It hides the intermediate steps from the user",
        ],
        why: "Instead of a single line of steps, it opens a tree and follows the most promising branch.",
      },
    },
  ],
};
