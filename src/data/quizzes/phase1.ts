import type { Quiz } from "./index";

// The first option is always the right one: the quiz shuffles them on screen.
export const quizzes: Record<string, Quiz> = {
  "1-0-0": [
    {
      es: {
        ask: "¿Qué define a la IA estrecha (ANI)?",
        options: [
          "Domina una tarea concreta",
          "Piensa como un humano en todo",
          "Funciona con muy poca memoria",
        ],
        why: "Face ID reconoce tu cara, pero no puede recomendarte una canción.",
      },
      en: {
        ask: "What defines narrow AI (ANI)?",
        options: [
          "It masters one specific task",
          "It thinks like a human in everything",
          "It runs on very little memory",
        ],
        why: "Face ID recognizes your face, but it cannot recommend a song.",
      },
    },
    {
      es: {
        ask: "¿Qué niveles de IA existen hoy?",
        options: [
          "Solo ANI",
          "ANI y AGI",
          "ANI, AGI y ASI",
        ],
        why: "La AGI y la ASI siguen siendo teóricas.",
      },
      en: {
        ask: "Which levels of AI exist today?",
        options: [
          "Only ANI",
          "ANI and AGI",
          "ANI, AGI and ASI",
        ],
        why: "AGI and ASI are still theoretical.",
      },
    },
    {
      es: {
        ask: "¿Por qué la lección dice que ChatGPT sigue siendo ANI?",
        options: [
          "Predice texto y no tiene metas propias",
          "Solo puede conversar sobre un tema",
          "No es capaz de escribir código",
        ],
        why: "Parece general porque el lenguaje sirve para muchas cosas, pero le falta comprensión y agencia.",
      },
      en: {
        ask: "Why does the lesson say ChatGPT is still ANI?",
        options: [
          "It predicts text and has no goals of its own",
          "It can only talk about one topic",
          "It is not able to write code",
        ],
        why: "It looks general because language is useful for many things, but it lacks understanding and agency.",
      },
    },
  ],
  "1-0-1": [
    {
      es: {
        ask: "¿Cómo «sabe» cosas una IA simbólica?",
        options: [
          "Por reglas IF/THEN escritas a mano",
          "Por ejemplos de los que aprende sola",
          "Por los premios que recibe al acertar",
        ],
        why: "No aprende de los datos: solo sigue instrucciones explícitas de expertos.",
      },
      en: {
        ask: "How does a symbolic AI “know” things?",
        options: [
          "Through IF/THEN rules written by hand",
          "Through examples it learns from on its own",
          "Through the rewards it gets when it is right",
        ],
        why: "It does not learn from data: it only follows explicit instructions from experts.",
      },
    },
    {
      es: {
        ask: "¿Por qué la IA simbólica no escaló?",
        options: [
          "El mundo tiene más casos que reglas caben",
          "Las computadoras no podían seguir la lógica",
          "Solo servía para problemas de matemáticas",
        ],
        why: "Con más de 10,000 reglas, actualizarlas o corregirlas se volvía casi imposible.",
      },
      en: {
        ask: "Why didn't symbolic AI scale?",
        options: [
          "The world has more cases than rules can cover",
          "Computers could not follow logic",
          "It only worked for math problems",
        ],
        why: "With more than 10,000 rules, updating or fixing them became nearly impossible.",
      },
    },
    {
      es: {
        ask: "MYCIN superó a la mayoría de los médicos en las pruebas. ¿Qué pasó después?",
        options: [
          "Nunca llegó a desplegarse",
          "Se usó en todos los hospitales",
          "Se convirtió en el primer chatbot",
        ],
        why: "Acertar en las pruebas no bastó para llevarlo a los hospitales.",
      },
      en: {
        ask: "MYCIN beat most doctors in the tests. What happened next?",
        options: [
          "It was never deployed",
          "It was used in every hospital",
          "It became the first chatbot",
        ],
        why: "Doing well in tests was not enough to bring it into hospitals.",
      },
    },
  ],
  "1-1-0": [
    {
      es: {
        ask: "¿Qué hace que un aprendizaje sea «supervisado»?",
        options: [
          "Cada ejemplo trae su respuesta correcta",
          "Una persona vigila al modelo mientras responde",
          "El modelo recibe premios al acertar",
        ],
        why: "El modelo predice, compara con la etiqueta y se ajusta, miles de veces.",
      },
      en: {
        ask: "What makes learning “supervised”?",
        options: [
          "Each example comes with its right answer",
          "A person watches the model while it answers",
          "The model gets rewards when it is right",
        ],
        why: "The model predicts, compares with the label and adjusts, thousands of times.",
      },
    },
    {
      es: {
        ask: "¿Qué tipo de tarea es predecir el precio de una casa?",
        options: [
          "Regresión",
          "Clasificación",
          "Agrupamiento",
        ],
        why: "La salida es un número continuo. Si fuera una categoría, como «spam», sería clasificación.",
      },
      en: {
        ask: "What kind of task is predicting the price of a house?",
        options: [
          "Regression",
          "Classification",
          "Clustering",
        ],
        why: "The output is a continuous number. If it were a category, like “spam”, it would be classification.",
      },
    },
    {
      es: {
        ask: "Un modelo acierta todo al entrenar y falla con datos nuevos. ¿Qué le pasa?",
        options: [
          "Memorizó los ejemplos",
          "Le faltaron etiquetas",
          "Entrenó demasiado poco",
        ],
        why: "Se llama sobreajuste (overfitting): se aprendió los datos en vez de los patrones.",
      },
      en: {
        ask: "A model gets everything right in training and fails with new data. What is wrong?",
        options: [
          "It memorized the examples",
          "It was missing labels",
          "It trained too little",
        ],
        why: "This is called overfitting: it learned the data instead of the patterns.",
      },
    },
  ],
  "1-1-1": [
    {
      es: {
        ask: "¿Qué recibe el modelo en el aprendizaje no supervisado?",
        options: [
          "Datos sin etiquetas",
          "Datos con su respuesta correcta",
          "Un premio por cada acierto",
        ],
        why: "Encuentra grupos por su cuenta, aunque no sabe qué significa cada uno.",
      },
      en: {
        ask: "What does the model get in unsupervised learning?",
        options: [
          "Data without labels",
          "Data with the right answers",
          "A reward for each right answer",
        ],
        why: "It finds groups on its own, although it does not know what each one means.",
      },
    },
    {
      es: {
        ask: "Una tienda quiere descubrir tipos de clientes que aún no conoce. ¿Qué técnica le sirve?",
        options: [
          "Agrupamiento",
          "Clasificación",
          "Regresión",
        ],
        why: "Para clasificar o predecir necesitaría ejemplos con la respuesta, y aquí nadie conoce los grupos.",
      },
      en: {
        ask: "A store wants to discover customer types it does not know yet. Which technique helps?",
        options: [
          "Clustering",
          "Classification",
          "Regression",
        ],
        why: "Classifying or predicting needs examples with answers, and here nobody knows the groups.",
      },
    },
    {
      es: {
        ask: "En el aprendizaje auto-supervisado, ¿de dónde salen las etiquetas?",
        options: [
          "De los propios datos",
          "De miles de voluntarios",
          "De otro modelo más grande",
        ],
        why: "Se tapa una palabra y el modelo la adivina. Así se entrenaron GPT y BERT.",
      },
      en: {
        ask: "In self-supervised learning, where do the labels come from?",
        options: [
          "From the data itself",
          "From thousands of volunteers",
          "From another, larger model",
        ],
        why: "A word is hidden and the model guesses it. That is how GPT and BERT were trained.",
      },
    },
  ],
  "1-1-2": [
    {
      es: {
        ask: "¿Cómo aprende un agente por refuerzo?",
        options: [
          "Prueba acciones y recibe recompensas",
          "Copia respuestas ya etiquetadas",
          "Agrupa los datos que se parecen",
        ],
        why: "La recompensa es su profesor: nadie le dice de antemano cuál era la acción correcta.",
      },
      en: {
        ask: "How does a reinforcement learning agent learn?",
        options: [
          "It tries actions and gets rewards",
          "It copies answers that are already labeled",
          "It groups data that looks alike",
        ],
        why: "The reward is its teacher: nobody tells it in advance which action was right.",
      },
    },
    {
      es: {
        ask: "¿Qué es la «política» de un agente?",
        options: [
          "Su estrategia: qué hacer en cada estado",
          "La suma de los premios que ya ganó",
          "El mundo con el que interactúa",
        ],
        why: "Por ejemplo: si hay un obstáculo, girar a la derecha.",
      },
      en: {
        ask: "What is an agent's “policy”?",
        options: [
          "Its strategy: what to do in each state",
          "The sum of the rewards it has earned",
          "The world it interacts with",
        ],
        why: "For example: if there is an obstacle, turn right.",
      },
    },
    {
      es: {
        ask: "Pides siempre en tu restaurante favorito y nunca pruebas otro. ¿Qué te falta?",
        options: [
          "Exploración",
          "Explotación",
          "Recompensa",
        ],
        why: "Explotar lo conocido es seguro, pero quizá te pierdas algo mejor. Los buenos agentes equilibran ambas.",
      },
      en: {
        ask: "You always order from your favorite restaurant and never try another. What are you missing?",
        options: [
          "Exploration",
          "Exploitation",
          "Reward",
        ],
        why: "Exploiting what you know is safe, but you may miss something better. Good agents balance both.",
      },
    },
  ],
  "1-2-0": [
    {
      es: {
        ask: "¿Qué es una imagen para una computadora?",
        options: [
          "Una cuadrícula de números",
          "Una lista de los objetos que contiene",
          "Una descripción escrita de la escena",
        ],
        why: "Cada píxel es un número, y la IA busca patrones entre ellos.",
      },
      en: {
        ask: "What is an image to a computer?",
        options: [
          "A grid of numbers",
          "A list of the objects in it",
          "A written description of the scene",
        ],
        why: "Each pixel is a number, and AI looks for patterns among them.",
      },
    },
    {
      es: {
        ask: "¿Qué detectan las primeras capas de una CNN?",
        options: [
          "Bordes y líneas",
          "Ojos y narices",
          "Objetos completos",
        ],
        why: "Va de lo simple a lo complejo: bordes, texturas, partes y, al final, el objeto.",
      },
      en: {
        ask: "What do the first layers of a CNN detect?",
        options: [
          "Edges and lines",
          "Eyes and noses",
          "Whole objects",
        ],
        why: "It goes from simple to complex: edges, textures, parts and, finally, the object.",
      },
    },
    {
      es: {
        ask: "¿Qué tarea decide a qué pertenece cada píxel?",
        options: [
          "Segmentación",
          "Clasificación",
          "Detección de objetos",
        ],
        why: "La clasificación da una etiqueta para toda la imagen; la detección, cajas alrededor de los objetos.",
      },
      en: {
        ask: "Which task decides what each pixel belongs to?",
        options: [
          "Segmentation",
          "Classification",
          "Object detection",
        ],
        why: "Classification gives one label for the whole image; detection draws boxes around objects.",
      },
    },
  ],
  "1-2-1": [
    {
      es: {
        ask: "¿Qué es lo primero que se hace con un texto antes de procesarlo?",
        options: [
          "Dividirlo en tokens",
          "Traducirlo al inglés",
          "Corregir su ortografía",
        ],
        why: "Texto, tokens, números (IDs) y vectores: en ese orden.",
      },
      en: {
        ask: "What is the first thing done to a text before processing it?",
        options: [
          "Split it into tokens",
          "Translate it into English",
          "Fix its spelling",
        ],
        why: "Text, tokens, numbers (IDs) and vectors: in that order.",
      },
    },
    {
      es: {
        ask: "¿Qué cambiaron los Transformers en 2017?",
        options: [
          "Procesar todas las palabras en paralelo",
          "Escribir a mano las reglas del idioma",
          "Contar con qué frecuencia sale cada palabra",
        ],
        why: "Las RNN iban palabra por palabra: eran lentas y olvidaban el contexto largo.",
      },
      en: {
        ask: "What did Transformers change in 2017?",
        options: [
          "Processing every word in parallel",
          "Writing the rules of language by hand",
          "Counting how often each word appears",
        ],
        why: "RNNs went word by word: they were slow and forgot long context.",
      },
    },
    {
      es: {
        ask: "¿Qué tarea dice si una reseña es positiva o negativa?",
        options: [
          "Análisis de sentimiento",
          "Reconocimiento de nombres (NER)",
          "Resumen de textos",
        ],
        why: "NER encuentra nombres y lugares, y el resumen condensa el texto.",
      },
      en: {
        ask: "Which task tells whether a review is positive or negative?",
        options: [
          "Sentiment analysis",
          "Named entity recognition (NER)",
          "Text summarization",
        ],
        why: "NER finds names and places, and summarization condenses the text.",
      },
    },
  ],
  "1-3-0": [
    {
      es: {
        ask: "¿Qué hace la IA predictiva?",
        options: [
          "Usa el pasado para anticipar qué vendrá",
          "Crea textos e imágenes que no existían",
          "Cumple al pie de la letra reglas escritas",
        ],
        why: "Encuentra patrones en datos históricos. Crear contenido es cosa de la IA generativa.",
      },
      en: {
        ask: "What does predictive AI do?",
        options: [
          "It uses the past to anticipate what comes next",
          "It creates text and images that did not exist",
          "It follows written rules to the letter",
        ],
        why: "It finds patterns in historical data. Creating content is what generative AI does.",
      },
    },
    {
      es: {
        ask: "«¿Este cliente se irá?» ¿Qué tipo de predicción es?",
        options: [
          "Clasificación",
          "Regresión",
          "Generación",
        ],
        why: "La respuesta es una categoría: se va o se queda. Una regresión daría un número.",
      },
      en: {
        ask: "“Will this customer leave?” What kind of prediction is it?",
        options: [
          "Classification",
          "Regression",
          "Generation",
        ],
        why: "The answer is a category: leaves or stays. A regression would give a number.",
      },
    },
    {
      es: {
        ask: "Un pago de $4,999 a las 3:47 AM desde otro país. ¿Por qué salta la alarma?",
        options: [
          "No encaja con los hábitos de esa persona",
          "Los pagos de madrugada están prohibidos",
          "Un empleado revisa cada compra a mano",
        ],
        why: "El modelo compara monto, hora y lugar con el patrón normal y calcula cuánto se aparta.",
      },
      en: {
        ask: "A $4,999 payment at 3:47 AM from another country. Why does the alarm go off?",
        options: [
          "It does not fit that person's habits",
          "Late-night payments are not allowed",
          "An employee checks each purchase by hand",
        ],
        why: "The model compares amount, time and place with the normal pattern and works out how far off it is.",
      },
    },
  ],
  "1-3-1": [
    {
      es: {
        ask: "¿Qué distingue a la IA generativa?",
        options: [
          "Crea contenido que antes no existía",
          "Clasifica datos en categorías conocidas",
          "Trabaja únicamente con imágenes",
        ],
        why: "Texto, imágenes, audio, video o código: crear es lo que la define.",
      },
      en: {
        ask: "What sets generative AI apart?",
        options: [
          "It creates content that did not exist before",
          "It sorts data into known categories",
          "It works only with images",
        ],
        why: "Text, images, audio, video or code: creating is what defines it.",
      },
    },
    {
      es: {
        ask: "¿De dónde parte un modelo de difusión para hacer una imagen?",
        options: [
          "De ruido puro",
          "De una foto parecida",
          "De un dibujo a mano",
        ],
        why: "Va quitando ruido paso a paso, guiado por tu texto, hasta que aparece la imagen.",
      },
      en: {
        ask: "Where does a diffusion model start when making an image?",
        options: [
          "From pure noise",
          "From a similar photo",
          "From a hand drawing",
        ],
        why: "It removes noise step by step, guided by your text, until the image appears.",
      },
    },
    {
      es: {
        ask: "¿Cómo escribe un texto un modelo de lenguaje?",
        options: [
          "Token a token, según probabilidades",
          "Copia párrafos que encuentra en internet",
          "Rellena una plantilla ya preparada",
        ],
        why: "Predice el siguiente token, lo añade y vuelve a empezar, miles de veces.",
      },
      en: {
        ask: "How does a language model write a text?",
        options: [
          "Token by token, based on probabilities",
          "It copies paragraphs it finds online",
          "It fills in a ready-made template",
        ],
        why: "It predicts the next token, adds it and starts again, thousands of times.",
      },
    },
  ],
};
